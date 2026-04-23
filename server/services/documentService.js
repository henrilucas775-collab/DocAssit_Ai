const { extractText, chunkText } = require("../utils/textProcessor");
const vectorStore = require("../models/vectorStore");
const embeddingService = require("./embeddingService");
const config = require("../config");

/**
 * Indexe une liste de fichiers (multer) dans le vector store.
 */
async function indexFiles(files) {
  if (!files || files.length === 0) {
    throw new Error("No files uploaded");
  }

  const { chunkSize, batchSize, maxIndexSize } = config.rag;

  for (const file of files) {
    const text = await extractText(file.buffer, file.mimetype);
    const chunks = chunkText(text, chunkSize);

    for (let i = 0; i < chunks.length; i += batchSize) {
      const batch = chunks.slice(i, i + batchSize);

      // Limitation de la taille de l'index
      if (vectorStore.size() >= maxIndexSize) {
        break;
      }

      let embeddings;
      try {
        embeddings = await embeddingService.embedTexts(batch);
      } catch (err) {
        if (err.status === 429) {
          throw new Error("Limite de quota atteinte (429). Veuillez patienter une minute avant de réessayer.");
        }
        throw err;
      }

      embeddings.forEach((emb, index) => {
        vectorStore.add(emb, {
          text: batch[index],
          fileName: file.originalname,
          type: file.mimetype,
        });
      });
    }
  }

  await vectorStore.persist();
}

module.exports = {
  indexFiles,
};


