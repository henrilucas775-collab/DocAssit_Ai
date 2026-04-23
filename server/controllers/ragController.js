const documentService = require("../services/documentService");
const chatService = require("../services/chatService");
const vectorStore = require("../models/vectorStore");

/**
 * Handles document indexing.
 */
exports.indexDocuments = async (req, res) => {
    try {
        await documentService.indexFiles(req.files);
        res.json({ message: "Documents indexed successfully", count: req.files?.length || 0 });
    } catch (error) {
        console.error("Indexing error:", error);
        res.status(500).json({ error: error.message });
    }
};

/**
 * Handles chat queries using RAG.
 */
exports.chat = async (req, res) => {
    try {
        const { question } = req.body;
        if (!question) return res.status(400).json({ error: "Question is required" });
        const result = await chatService.generateAnswer(question);
        res.json(result);
    } catch (error) {
        console.error("Chat error:", error);
        res.status(500).json({ error: `Erreur de chat: ${error.message}` });
    }
};

/**
 * Resets the vector store.
 */
exports.reset = async (req, res) => {
    await vectorStore.clear();
    res.json({ message: "Index cleared" });
};

/**
 * Remove all indexed chunks for a given file name.
 */
exports.deleteFile = async (req, res) => {
    try {
        const { fileName } = req.body;
        if (!fileName) {
            return res.status(400).json({ error: "fileName is required" });
        }
        await vectorStore.removeByFileName(fileName);
        res.json({ message: "File embeddings removed", fileName });
    } catch (error) {
        console.error("Delete file error:", error);
        res.status(500).json({ error: "Erreur lors de la suppression du document" });
    }
};
