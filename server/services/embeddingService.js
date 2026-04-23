const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function ensureApiKey() {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes('your_')) {
    throw new Error("Clé API Gemini non configurée");
  }
}

async function embedTexts(texts) {
  ensureApiKey();
  const model = genAI.getGenerativeModel({ model: config.models.embedding });
  const result = await model.batchEmbedContents({
    requests: texts.map((t) => ({ content: { parts: [{ text: t }] } })),
  });
  return result.embeddings.map((e) => e.values);
}

async function embedQuery(question) {
  ensureApiKey();
  const model = genAI.getGenerativeModel({ model: config.models.embedding });
  const result = await model.embedContent(question);
  return result.embedding.values;
}

module.exports = {
  embedTexts,
  embedQuery,
};


