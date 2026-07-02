import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";
import { MistralAIEmbeddings } from "@langchain/mistralai";

// Initialize Pinecone
const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

const index = pc.index("rag-practice");

// Initialize Embedding Model
const embedding = new MistralAIEmbeddings({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-embed",
});

// User QuestionBasak has
const question = "basak's scholl name .";

// Convert question into embedding
const queryEmbedding = await embedding.embedQuery(question);

// Search Pinecone
const queryResult = await index.query({
  vector: queryEmbedding,
  topK: 3,
  includeMetadata: true,
});

console.log("Retrieved Chunks:\n");

queryResult.matches.forEach((match, index) => {
  console.log(`Result ${index + 1}`);
  console.log("Score:", match.score);
  console.log("Text:", match.metadata.text);
  console.log("-------------------------------------");
});