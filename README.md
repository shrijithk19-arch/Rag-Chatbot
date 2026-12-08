# 🤖 AI-Powered RAG Chatbot

An intelligent **Retrieval-Augmented Generation (RAG)** application that allows users to upload documents and interact with their content through natural language queries. The system retrieves relevant information from uploaded documents and generates context-aware responses using Large Language Models (LLMs).

## 🚀 Overview

Traditional LLMs generate responses based on their pre-trained knowledge, which may not include information from private or user-specific documents.

This project implements a Retrieval-Augmented Generation pipeline that connects document retrieval with LLM-based response generation, enabling users to ask questions and receive answers grounded in their uploaded documents.

## ✨ Key Features

- **Document Upload:** Upload PDF and DOCX documents.
- **Text Extraction:** Extract textual content from uploaded documents.
- **Document Chunking:** Split large documents into smaller, manageable text chunks.
- **Semantic Embeddings:** Generate vector representations using Sentence Transformers.
- **Context Retrieval:** Identify the most relevant document chunks using cosine similarity.
- **AI-Powered Responses:** Generate context-aware answers using Google Gemini.
- **REST API Integration:** Connect the React frontend with the Node.js backend.
- **Document-Based Q&A:** Interact with uploaded documents through natural language.

## 🏗️ System Architecture

```text
          USER
            |
            v
      React Frontend
            |
            v
      Node.js / Express
            |
            v
      Document Upload
            |
            v
       Text Extraction
            |
            v
      Document Chunking
            |
            v
    Embedding Generation
            |
            v
       Vector Storage
            |
            v
       User Query
            |
            v
    Query Embedding
            |
            v
   Cosine Similarity Search
            |
            v
    Relevant Context
            |
            v
       Google Gemini
            |
            v
    Contextual Response
            |
            v
      React Frontend
```

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Document Processing | pdf-parse |
| Text Chunking | LangChain |
| Embeddings | Xenova Transformers |
| Embedding Model | all-MiniLM-L6-v2 |
| Similarity Search | Cosine Similarity |
| LLM | Google Gemini |
| API Testing | Postman |

## ⚙️ RAG Pipeline

### 1. Document Ingestion
Users upload documents through the frontend. The backend processes the uploaded files and extracts their textual content.

### 2. Text Chunking
Extracted content is divided into smaller chunks using LangChain's Recursive Character Text Splitter.

- Chunk Size: 500
- Chunk Overlap: 100

### 3. Embedding Generation
Each chunk is converted into a numerical vector using the `Xenova/all-MiniLM-L6-v2` embedding model.

### 4. Similarity-Based Retrieval
When a user submits a query, the system identifies relevant document chunks using cosine similarity.

### 5. Response Generation
The retrieved context is passed to Google Gemini, which generates a response grounded in the available document information.

## 📂 Project Structure

```text
RAG-Chatbot/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

*Note: Adjust the folder structure above to match your actual repository.*

## 🔧 Installation & Setup

### Prerequisites
- Node.js
- npm
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the server directory:

```env
GEMINI_API_KEY=your_api_key_here
PORT=5000
```

### 4. Start the Backend

```bash
node server.js
```

### 5. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 6. Start the Frontend

```bash
npm start
```

## 🎯 Learning Outcomes

Through this project, I explored and implemented:

- Retrieval-Augmented Generation architecture.
- Document ingestion and preprocessing.
- Text chunking and overlapping strategies.
- Semantic embeddings and vector representations.
- Cosine similarity for information retrieval.
- Integration of LLMs with external knowledge sources.
- REST API development and frontend-backend communication.

## 🔮 Future Enhancements

- Persistent vector database integration.
- Support for multiple document formats.
- Conversation history and contextual memory.
- Advanced semantic retrieval and reranking.
- Multi-document question answering.
- Source citations for generated answers.
- User authentication and document management.

## 👨‍💻 Author

**Shrijith K.**

B.Tech – Computer Science and Engineering (AI & ML)

[GitHub](https://github.com/shrijithk)

---

⭐ If you find this project interesting, consider giving the repository a star!
