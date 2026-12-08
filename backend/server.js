require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const axios = require("axios");

const { ChromaClient } = require("chromadb");

const { RecursiveCharacterTextSplitter } = require("langchain/text_splitter");
const { pipeline } = require("@xenova/transformers");

const app = express();

// ================= CHROMADB =================
const chroma = new ChromaClient({
  path: "http://localhost:8000"
});

// ================= FILE UPLOAD =================
const upload = multer({
  storage: multer.memoryStorage(),
});

app.use(cors());
app.use(express.json());

// ================= GLOBAL STORAGE =================
let documentChunks = [];
let chunkEmbeddings = [];
let embedder;
let collection;

// ================= LOAD EMBEDDING MODEL =================
(async () => {

  try {

    console.log("Loading embedding model...");

    embedder = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );

    console.log("Embedding model loaded ✅");

    // CREATE CHROMA COLLECTION
    collection = await chroma.getOrCreateCollection({
      name: "rag_collection",
      embeddingFunction: null,
    });

    console.log("Chroma collection ready ✅");

  } catch (err) {

    console.log("Embedding model error:", err);
  }

})();

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// ================= UPLOAD ROUTE =================
app.post("/upload", upload.single("file"), async (req, res) => {

  try {

    console.log("🚀 UPLOAD HIT");

    if (!req.file) {

      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    let text = "";

    // ================= PDF =================
    if (req.file.mimetype === "application/pdf") {

      const data = await pdfParse(req.file.buffer);

      if (!data.text || !data.text.trim()) {

        return res.status(400).json({
          error: "PDF has no readable text",
        });
      }

      text = data.text;

    } else {

      text = req.file.buffer.toString();
    }

    // ================= CHUNKING =================
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 100,
    });

    const docs = await splitter.createDocuments([text]);

    documentChunks = docs.map((doc) => doc.pageContent);

    console.log("Chunks created:", documentChunks.length);

    // ================= CLEAR OLD COLLECTION =================
    try {

      await chroma.deleteCollection({
        name: "rag_collection",
      });

    } catch (err) {}

    collection = await chroma.getOrCreateCollection({
      name: "rag_collection",
      embeddingFunction: null,
    });

    // ================= CREATE EMBEDDINGS =================
    chunkEmbeddings = [];

    for (let i = 0; i < documentChunks.length; i++) {

      const chunk = documentChunks[i];

      const output = await embedder(chunk);

      const embedding = output[0][0];

      chunkEmbeddings.push(embedding);

      // STORE IN CHROMADB
      await collection.add({

        ids: [`chunk-${i}`],

        embeddings: [Array.from(embedding)],

        documents: [chunk],
      });
    }

    console.log("Embeddings stored in ChromaDB ✅");

    res.json({
      message: "File processed successfully",
      chunks: documentChunks.length,
    });

  } catch (err) {

    console.error("UPLOAD ERROR:", err);

    res.status(500).json({
      error: "Upload failed",
    });
  }
});

// ================= QUERY ROUTE =================
app.post("/query", async (req, res) => {

  try {

    console.log("🔥 QUERY HIT");

    const { question } = req.body;

    if (!question) {

      return res.json({
        answer: "Enter a question",
      });
    }

    if (!documentChunks.length) {

      return res.json({
        answer: "Upload a document first",
      });
    }

    // ================= QUESTION EMBEDDING =================
    const qOutput = await embedder(question);

    const qEmbedding = qOutput[0][0];
    // CREATE COLLECTION IF MISSING
if (!collection) {

  collection = await chroma.getOrCreateCollection({
    name: "rag_collection",
    embeddingFunction: null,
  });

  console.log("Collection recreated ✅");
}

    // ================= CHROMADB SEARCH =================
    const results = await collection.query({

      queryEmbeddings: [Array.from(qEmbedding)],

      nResults: 3,
    });

    const bestChunks = results.documents[0];

    const context = bestChunks.join("\n\n");

    console.log("Best chunks retrieved ✅");

    // ================= OPENROUTER =================
    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",

            content: `
Answer ONLY using the context below.

Context:
${context}

Question:
${question}
            `
          }
        ]
      },

      {
        headers: {

          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "Content-Type": "application/json",
        }
      }
    );

    const answer =
      response.data.choices[0].message.content;

    console.log("Answer generated ✅");

    res.json({
      answer,
    });

  } catch (err) {

    console.error("QUERY ERROR:", err);

    res.status(500).json({
      error: "Query failed",
    });
  }
});

// ================= CLEAR ROUTE =================
app.post("/clear", async (req, res) => {

  try {

    documentChunks = [];
    chunkEmbeddings = [];

    try {

      await chroma.deleteCollection({
        name: "rag_collection",
      });

    } catch (err) {}

    collection = await chroma.getOrCreateCollection({
      name: "rag_collection",
      embeddingFunction: null,
    });

    console.log("Memory cleared ✅");

    res.json({
      message: "Memory cleared",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      error: "Clear failed",
    });
  }
});

// ================= START SERVER =================
app.listen(5000, () => {

  console.log("Server running on port 5000 🚀");

}) 
