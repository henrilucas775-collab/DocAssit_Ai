const fs = require('fs');
const path = require('path');
const config = require('../config');

/**
 * Simple Vector Store implementation with L2 distance + persistance JSON.
 */
class VectorStore {
    constructor(filePathOverride) {
        this.index = []; // Array of { id, embedding, metadata }
        this.filePath = path.resolve(filePathOverride || config.storage.vectorStorePath);
        this._loadFromDisk();
    }

    _loadFromDisk() {
        try {
            if (fs.existsSync(this.filePath)) {
                const raw = fs.readFileSync(this.filePath, 'utf-8');
                this.index = JSON.parse(raw);
            }
        } catch (e) {
            console.warn('Impossible de charger le vectorStore depuis le disque :', e.message);
            this.index = [];
        }
    }

    async persist() {
        try {
            const dir = path.dirname(this.filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            await fs.promises.writeFile(this.filePath, JSON.stringify(this.index), 'utf-8');
        } catch (e) {
            console.warn('Impossible de persister le vectorStore sur le disque :', e.message);
        }
    }

    size() {
        return this.index.length;
    }

    /**
     * Remove all items matching a given fileName in metadata.
     */
    async removeByFileName(fileName) {
        if (!fileName) return;
        this.index = this.index.filter(
            (item) => item.metadata?.fileName !== fileName
        );
        await this.persist();
    }

    /**
     * Adds an item to the store.
     */
    add(embedding, metadata) {
        this.index.push({
            id: Date.now() + Math.random().toString(36).substr(2, 9),
            embedding,
            metadata
        });
    }

    /**
     * Clears the store.
     */
    async clear() {
        this.index = [];
        await this.persist();
    }

    /**
     * Calculates L2 distance between two vectors.
     */
    l2Distance(v1, v2) {
        if (v1.length !== v2.length) return Infinity;
        let sum = 0;
        for (let i = 0; i < v1.length; i++) {
            sum += Math.pow(v1[i] - v2[i], 2);
        }
        return Math.sqrt(sum);
    }

    /**
     * Searches for top K nearest neighbors.
     */
    search(queryEmbedding, k = 3) {
        if (this.index.length === 0) return [];

        const results = this.index.map(item => ({
            ...item,
            distance: this.l2Distance(queryEmbedding, item.embedding)
        }));

        // Sort by distance (smaller is closer)
        results.sort((a, b) => a.distance - b.distance);

        return results.slice(0, k);
    }
}

module.exports = new VectorStore();
module.exports.VectorStore = VectorStore;
