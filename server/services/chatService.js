const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config");
const vectorStore = require("../models/vectorStore");
const embeddingService = require("./embeddingService");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function buildSystemPrompt(question, contextResults) {
  const contextText = contextResults
    .map((r) => `[Source: ${r.metadata.fileName}]\n${r.metadata.text}`)
    .join("\n\n");

  return `Tu es un assistant documentaire. 
Règles :
1. Réponds UNIQUEMENT à partir des documents fournis par l'utilisateur
2. Si l'info n'existe pas : "Information non trouvée dans vos documents"
3. Sois précis et factuel
4. Cite les sources quand c'est possible
5. Pas d'invention, pas d'opinion, pas de connaissances externes

Contexte extrait :
${contextText}

Question : ${question}`;
}

async function generateAnswer(question) {
  const queryEmbedding = await embeddingService.embedQuery(question);
  const contextResults = vectorStore.search(queryEmbedding, config.rag.topK);

  if (contextResults.length === 0) {
    return {
      answer: "Information non trouvée dans vos documents.",
      sources: [],
      contexts: [],
    };
  }

  const prompt = buildSystemPrompt(question, contextResults);

  const sources = contextResults.map((r) => r.metadata.fileName);
  const contexts = contextResults.map((r) => ({
    fileName: r.metadata.fileName,
    text: r.metadata.text,
  }));

  const primaryModel = genAI.getGenerativeModel({ model: config.models.chatPrimary });
  const fallbackModel = genAI.getGenerativeModel({ model: config.models.chatFallback });

  try {
    const chatResult = await primaryModel.generateContent(prompt);
    return {
      answer: chatResult.response.text(),
      sources,
      contexts,
    };
  } catch (primaryErr) {
    const fallbackResult = await fallbackModel.generateContent(prompt);
    return {
      answer: fallbackResult.response.text(),
      sources,
      contexts,
    };
  }
}

module.exports = {
  generateAnswer,
};


