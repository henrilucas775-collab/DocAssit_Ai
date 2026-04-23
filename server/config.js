// Configuration centralisée pour le backend RAG

require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3001,

  // Modèles Gemini
  models: {
    embedding: process.env.GEMINI_EMBED_MODEL || 'text-embedding-004',
    chatPrimary: process.env.GEMINI_CHAT_MODEL_PRIMARY || 'gemini-flash-latest',
    chatFallback: process.env.GEMINI_CHAT_MODEL_FALLBACK || 'gemini-pro-latest',
  },

  // RAG
  rag: {
    chunkSize: Number(process.env.RAG_CHUNK_SIZE || 500),
    topK: Number(process.env.RAG_TOP_K || 3),
    batchSize: Number(process.env.RAG_BATCH_SIZE || 10),
    maxIndexSize: Number(process.env.RAG_MAX_INDEX_SIZE || 5000), // nombre max de chunks
  },

  // Fichiers / persistance
  storage: {
    vectorStorePath: process.env.VECTOR_STORE_PATH || 'server/uploads/vectorStore.json',
  },
};


