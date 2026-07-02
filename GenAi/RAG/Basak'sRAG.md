# 📚 Retrieval-Augmented Generation (RAG) using LangChain, Mistral AI & Pinecone

![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![LangChain](https://img.shields.io/badge/LangChain-JavaScript-blue)
![Mistral](https://img.shields.io/badge/Mistral-AI-orange)
![Pinecone](https://img.shields.io/badge/Pinecone-VectorDB-purple)
![License](https://img.shields.io/badge/License-MIT-success)

A complete Retrieval-Augmented Generation (RAG) pipeline built with **Node.js**, **LangChain**, **Mistral AI**, and **Pinecone**. This project demonstrates how Large Language Models can answer questions from custom PDF documents by combining semantic search with vector databases.

---

# 🚀 What is Retrieval-Augmented Generation (RAG)?

Retrieval-Augmented Generation (RAG) is an AI architecture that enhances the capabilities of Large Language Models by allowing them to retrieve relevant information from external knowledge sources before generating responses.

Instead of relying only on the model's pre-trained knowledge, RAG retrieves the most relevant document chunks from a vector database and supplies them as context to the language model.

This enables the AI to generate:

- Accurate answers
- Up-to-date responses
- Domain-specific knowledge
- Reduced hallucinations
- Explainable outputs

---

# 🤔 Why do we need RAG?

Large Language Models have several limitations.

## Traditional LLM Problems

- Knowledge Cutoff
- Hallucination
- Cannot access private documents
- Cannot answer organization-specific questions
- Cannot remember uploaded PDFs

Example:

User asks:

> What is Basak's internship experience?

ChatGPT (without RAG):

> I don't know because I don't have access to your resume.

With RAG:

The system retrieves the internship section from the uploaded resume and provides the correct answer.

---

# 🎯 Project Objective

The goal of this project is to build a complete RAG pipeline capable of:

- Reading PDF files
- Splitting large documents into chunks
- Creating vector embeddings
- Storing vectors inside Pinecone
- Performing semantic search
- Retrieving relevant document chunks
- Sending context to an LLM
- Generating accurate answers

---

# 🧠 High-Level Architecture

The following architecture illustrates the complete RAG workflow used in this project.

> **Architecture Diagram**

*(Insert your architecture image here)*

```md
![Architecture](./assets/rag-architecture.png)
```

The workflow follows these stages:

```
PDF
   │
   ▼
Document Loader
   │
   ▼
Chunking
   │
   ▼
Embeddings
   │
   ▼
Pinecone Vector Store
   │
   ▼
Semantic Search
   │
   ▼
Relevant Context
   │
   ▼
Large Language Model
   │
   ▼
Final Answer
```

---

# ⚙️ Complete Workflow

```
                Upload PDF
                     │
                     ▼
            Load Document (PDFLoader)
                     │
                     ▼
      RecursiveCharacterTextSplitter
                     │
                     ▼
          Document Chunks
                     │
                     ▼
        Mistral Embedding Model
                     │
                     ▼
             Vector Embeddings
                     │
                     ▼
         Pinecone Vector Database
                     │
                     ▼
────────────────────────────────────────────

          User asks a Question
                     │
                     ▼
          Convert Question into Vector
                     │
                     ▼
          Pinecone Similarity Search
                     │
                     ▼
       Retrieve Top-K Similar Chunks
                     │
                     ▼
        Pass Context to Mistral LLM
                     │
                     ▼
            AI Generated Response
```

---

# 📂 Project Structure

```
RAG/
│
├── assets/
│     └── rag-architecture.png
│
├── docs/
│     └── Basak_resume.pdf
│
├── upload.js
├── query.js
├── .env
├── package.json
├── package-lock.json
│
└── README.md
```

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|----------|
| Node.js | Runtime Environment |
| LangChain | LLM Framework |
| Mistral AI | Embedding & Chat Model |
| Pinecone | Vector Database |
| PDF Loader | Document Loading |
| JavaScript | Programming Language |
| dotenv | Environment Variables |

---

# 📦 Required Packages

```bash
npm install @langchain/community
npm install @langchain/core
npm install @langchain/textsplitters
npm install @langchain/mistralai
npm install @pinecone-database/pinecone
npm install dotenv
```

---

# 🔐 Environment Variables

Create a `.env` file.

```env
MISTRAL_API_KEY=your_mistral_api_key

PINECONE_API_KEY=your_pinecone_api_key
```

---

# 🔄 Data Flow

```
Resume.pdf
      │
      ▼
PDF Loader
      │
      ▼
Chunks
      │
      ▼
Embeddings
      │
      ▼
Pinecone
      │
      ▼
Query
      │
      ▼
Semantic Search
      │
      ▼
Retrieved Context
      │
      ▼
Mistral LLM
      │
      ▼
Answer
```

---

# 🌟 Features

- Upload any PDF
- Automatic document chunking
- High-quality semantic embeddings
- Vector storage using Pinecone
- Fast similarity search
- Accurate context retrieval
- RAG-powered question answering
- Modular architecture
- Easy to extend with multiple PDFs

---

# 📖 What You'll Learn

By completing this project, you will understand:

- What RAG is
- Why RAG is important
- Vector databases
- Semantic Search
- Embeddings
- Pinecone
- LangChain
- Prompt Engineering
- Document Chunking
- LLM Integration
- End-to-End AI Pipeline

---

## 📌 Next Part

In **Part 2**, we'll cover:

- PDF Loading
- Recursive Character Text Splitter
- Chunking Strategy
- Embedding Models
- Why Embeddings Work
- Pinecone Indexing
- Vector Mathematics
- Similarity Search Explained



--------------------PART- 2 -------------------------

# 📄 Part 2 – Document Processing & Vector Embeddings

---

# 📖 Document Loading

The first step in a Retrieval-Augmented Generation (RAG) pipeline is loading the document.

Large Language Models cannot directly read PDF files. Therefore, we first extract the textual content from the PDF using LangChain's **PDFLoader**.

## Why PDFLoader?

PDF files contain:

- Text
- Images
- Metadata
- Different page layouts

PDFLoader extracts only the textual information required for retrieval.

---

## Workflow

```
PDF
 │
 ▼
PDFLoader
 │
 ▼
Raw Document
```

---

## Code

```javascript
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

const loader = new PDFLoader("./Basak_resume.pdf");

const docs = await loader.load();
```

---

## Output

The loader returns an array of **Document** objects.

Example:

```javascript
[
   {
      pageContent: "This is page one...",
      metadata:{
          source:"Basak_resume.pdf",
          page:1
      }
   }
]
```

Each document consists of:

| Property | Description |
|-----------|-------------|
| pageContent | Extracted text |
| metadata | Source information |

---

# 📚 Why We Cannot Directly Send PDFs to an LLM

Imagine uploading a 100-page PDF.

```
PDF
│
├── Page 1
├── Page 2
├── Page 3
...
├── Page 100
```

Sending the complete PDF to an LLM creates several problems:

- Very expensive
- Token limit exceeded
- Slow response
- Irrelevant information included

Instead, we divide the document into smaller pieces.

---

# ✂️ Document Chunking

Chunking means dividing a large document into multiple smaller pieces.

Example:

```
Large Resume

↓

Chunk 1
Professional Summary

↓

Chunk 2
Education

↓

Chunk 3
Skills

↓

Chunk 4
Projects

↓

Chunk 5
Achievements
```

Each chunk becomes an independent piece of knowledge.

---

# Why Chunking?

Suppose your resume contains:

```
Professional Summary

Education

Skills

Projects

Achievements

Certificates
```

Now the user asks:

> What programming languages does Basak know?

Without chunking:

The model must process the entire document.

With chunking:

Only the **Skills** chunk is retrieved.

This reduces:

- Cost
- Latency
- Hallucination

---

# RecursiveCharacterTextSplitter

LangChain provides multiple text splitters.

The most commonly used one is:

```
RecursiveCharacterTextSplitter
```

It intelligently splits text while preserving sentence boundaries whenever possible.

---

## Code

```javascript
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize:500,
    chunkOverlap:100
});

const chunks = await splitter.splitDocuments(docs);
```

---

## Parameters

### chunkSize

Maximum number of characters inside one chunk.

Example:

```
chunkSize = 500
```

```
Chunk 1

500 Characters

──────────────

Chunk 2

500 Characters
```

---

### chunkOverlap

How much text should overlap between two consecutive chunks.

Example:

```
chunkOverlap = 100
```

```
Chunk 1

------------------------
Sentence A
Sentence B
Sentence C
Sentence D
------------------------

Chunk 2

Sentence C
Sentence D
Sentence E
Sentence F
```

---

## Why Overlap is Important

Without overlap:

```
Chunk 1

I completed my internship at

────────────

Chunk 2

Google where I worked...
```

The important sentence gets broken.

With overlap:

```
Chunk 1

I completed my internship at Google

────────────

Chunk 2

Internship at Google where I worked...
```

Now semantic meaning is preserved.

---

# Chunk Visualization

```
Resume

────────────────────────────

Chunk 1
Professional Summary

────────────────────────────

Chunk 2
Education

────────────────────────────

Chunk 3
Technical Skills

────────────────────────────

Chunk 4
Projects

────────────────────────────

Chunk 5
Achievements
```

---

# Embeddings

After chunking, the text is converted into vectors.

A vector is simply a list of floating-point numbers representing the semantic meaning of the text.

Example:

```
"I love Artificial Intelligence"

↓

[0.182,
-0.912,
0.447,
0.112,
...
1024 Dimensions]
```

---

# Why Embeddings?

Computers cannot understand human language directly.

Instead they compare vectors.

Example:

```
Question

"What are Basak's programming skills?"

↓

Vector

↓

Compared with every stored vector

↓

Most similar chunks are retrieved.
```

---

# Mistral Embeddings

This project uses:

```
mistral-embed
```

to generate embeddings.

---

## Code

```javascript
import { MistralAIEmbeddings } from "@langchain/mistralai";

const embedding = new MistralAIEmbeddings({
    apiKey:process.env.MISTRAL_API_KEY,
    model:"mistral-embed"
});
```

---

# Embedding Every Chunk

```javascript
const vectors = await Promise.all(

chunks.map(async(chunk)=>{

const embeddingVector =
await embedding.embedQuery(chunk.pageContent);

return{

text:chunk.pageContent,

embedding:embeddingVector

}

})

);
```

Each chunk becomes:

```
Chunk

↓

Embedding

↓

1024-dimensional vector
```

---

# Generated Output

```
Chunk

↓

Professional Summary

↓

Embedding

[
0.112,
-0.932,
0.445,
...
1024 Numbers
]
```

---

# Complete Processing Pipeline

```
PDF

↓

Loader

↓

Document

↓

Chunking

↓

Chunks

↓

Mistral Embedding

↓

Vector

↓

Ready for Pinecone
```

---

# Best Practices

✅ chunkSize = 400–600

✅ chunkOverlap = 50–100

✅ Keep semantic boundaries intact

✅ Never use chunkSize = 1

✅ Avoid extremely large chunks

---

# Common Mistakes

❌ Sending the entire PDF to the LLM

❌ No chunk overlap

❌ Huge chunk sizes

❌ Tiny chunk sizes

❌ Forgetting metadata

❌ Creating embeddings before chunking

---

# Summary

At this stage we have:

✔ PDF Loaded

✔ Text Extracted

✔ Documents Created

✔ Text Split

✔ Chunks Generated

✔ Embeddings Created

The next step is storing these embeddings inside a Vector Database.

---

## 📌 Next Part

**Part 3** covers:

- Pinecone Vector Database
- Index Creation
- Upserting Vectors
- Similarity Search
- Cosine Similarity
- Query Embeddings
- Top-K Retrieval
- Metadata Filtering
- Semantic Search Internals

-----------------------------PART-3---------------------
# 🗂️ Part 3 – Pinecone Vector Database & Semantic Retrieval

---

# 🌲 Introduction to Pinecone

After generating vector embeddings from our document chunks, we need a place to store them efficiently.

Traditional databases (MySQL, MongoDB, PostgreSQL) are designed to search **exact values**.

Vector databases are designed to search **meaning**.

This project uses **Pinecone**, one of the most popular managed vector databases for AI applications.

---

# 🤔 Why Can't We Use MySQL?

Suppose our resume contains:

```
Java
React
Node.js
MongoDB
```

Now a user asks:

> What backend technologies does Basak know?

A SQL database would search for the exact words.

It might not find:

```
Node.js
Express.js
```

because "backend technologies" doesn't exactly match the stored text.

A Vector Database understands that

```
Backend Technologies

≈

Node.js
Express.js
REST APIs
```

because their embeddings are semantically similar.

---

# Traditional Search vs Semantic Search

## Traditional Search

```
Question

↓

SQL

↓

Exact Keyword Match

↓

Results
```

Example

```
Question

Java

↓

Find "Java"

↓

Return Result
```

---

## Semantic Search

```
Question

↓

Embedding

↓

Compare Meaning

↓

Most Similar Chunks

↓

Return Context
```

Instead of comparing words,

it compares vectors.

---

# What is a Vector Database?

A vector database stores

```
Text

↓

Embedding

↓

Metadata
```

Example

```
ID

chunk-1

↓

Embedding

[0.22,-0.44,0.91....]

↓

Metadata

{
 source:"Resume.pdf",
 text:"Professional Summary"
}
```

---

# Why Pinecone?

Pinecone provides

✅ High-speed similarity search

✅ Scalable infrastructure

✅ Cloud-hosted database

✅ Metadata filtering

✅ Namespace support

✅ Automatic indexing

---

# Creating a Pinecone Client

```javascript
import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});
```

---

# Connecting to an Index

```javascript
const index = pc.index("rag-practice");
```

Think of an index like a SQL table.

```
Database

↓

Index

↓

Vectors
```

---

# Pinecone Record Structure

Every record stored in Pinecone contains three components.

```
ID

↓

Embedding

↓

Metadata
```

Example

```javascript
{
 id:"chunk-1",

 values:[
   0.22,
   -0.44,
   ...
 ],

 metadata:{
   text:"Professional Summary"
 }
}
```

---

# Uploading Vectors

After generating embeddings, we upload them.

```javascript
await index.upsert({
    records:vectors.map((vector,i)=>({

        id:`chunk-${i}`,

        values:vector.embedding,

        metadata:{
            text:vector.text
        }

    }))
});
```

---

# What Happens Internally?

```
Chunk

↓

Embedding

↓

Pinecone

↓

Stored
```

Each chunk receives a unique ID.

Example

```
chunk-1

↓

Professional Summary

↓

Vector

↓

Stored
```

---

# Visual Representation

```
Chunk 1

↓

Embedding

↓

Pinecone


Chunk 2

↓

Embedding

↓

Pinecone


Chunk 3

↓

Embedding

↓

Pinecone
```

Eventually,

```
Pinecone

────────────────────────

chunk-1

chunk-2

chunk-3

chunk-4

chunk-5

...
```

---

# Query Time

When the user asks

```
What programming languages does Basak know?
```

The process starts.

```
Question

↓

Embedding

↓

Vector
```

---

# Query Embedding

```javascript
const queryEmbedding =
await embedding.embedQuery(question);
```

Example

```
Question

↓

"What are Basak's skills?"

↓

Embedding

↓

[0.11,-0.28,...]
```

---

# Similarity Search

Now Pinecone compares

```
Question Vector

with

Every Stored Vector
```

```
Question

↓

Vector

↓

Pinecone

↓

Cosine Similarity

↓

Top K Results
```

---

# Cosine Similarity

Pinecone determines similarity using vector mathematics.

Imagine two arrows.

```
Same Direction

Similarity = High


Different Direction

Similarity = Low
```

Mathematically

```
Similarity

0.99

↓

Almost identical

----------------------

0.75

↓

Related

----------------------

0.20

↓

Different
```

Higher similarity means better context.

---

# Retrieving Top-K Results

```javascript
const result =
await index.query({

vector:queryEmbedding,

topK:3,

includeMetadata:true

});
```

This returns

```javascript
{
 matches:[
   {
      score:0.92,

      metadata:{
          text:"Technical Skills..."
      }
   }
 ]
}
```

---

# Why Top-K?

Suppose

```
Resume

↓

Summary

↓

Education

↓

Skills

↓

Projects
```

Question

```
Skills?
```

Pinecone returns

```
Skills

Projects

Summary
```

instead of the entire resume.

---

# Metadata

Metadata stores extra information.

Example

```javascript
metadata:{
   page:2,
   source:"Resume.pdf",
   section:"Skills"
}
```

Metadata helps

- Filtering

- Tracing sources

- Citations

- Debugging

---

# Retrieval Pipeline

```
Question

↓

Embedding

↓

Pinecone

↓

Similarity Search

↓

Top 3 Chunks

↓

Context
```

---

# Example

Question

```
What databases does Basak know?
```

Retrieved Chunk

```
Databases

MySQL

MongoDB
```

Question

```
Education?
```

Retrieved Chunk

```
B.Tech

Gandhi Engineering College
```

---

# Why Retrieval Matters

Without retrieval

```
Question

↓

LLM

↓

Guess
```

With retrieval

```
Question

↓

Relevant Context

↓

LLM

↓

Accurate Answer
```

This significantly reduces hallucinations.

---

# Complete Retrieval Flow

```
Question

↓

Embedding

↓

Pinecone

↓

Top-K Search

↓

Relevant Chunks

↓

LLM
```

---

# Best Practices

✅ Store metadata

✅ Use cosine similarity

✅ Keep chunk IDs unique

✅ Avoid duplicate uploads

✅ Use namespaces for multiple documents

---

# Common Mistakes

❌ Empty Pinecone index

❌ Wrong vector dimension

❌ Missing metadata

❌ Query before uploading vectors

❌ Wrong API key

❌ Duplicate IDs

❌ Very large chunks

❌ Tiny chunks

---

# Summary

At this stage we have completed

✅ PDF Loading

✅ Chunking

✅ Embeddings

✅ Pinecone Storage

✅ Semantic Retrieval

Now only one final step remains.

The retrieved context must be sent to an LLM so it can generate a natural language answer.

---

# 📌 Next Part

In **Part 4**, we'll build the complete RAG pipeline by covering:

- 🤖 LLM Integration (Mistral/Gemini)
- 📝 Prompt Engineering
- 🧠 Context Injection
- 💬 Answer Generation
- 🔄 Complete End-to-End Flow
- 📈 Performance Optimizations
- 📚 Common Interview Questions
- 🚀 Future Enhancements
- 🎯 Final GitHub Repository Structure
- ⭐ Professional README Enhancements


---------------PART- 4 ---------------------------
# 🤖 Part 4 – LLM Integration & Complete RAG Pipeline

---

# 🎯 Introduction

At this stage, our system has successfully:

- ✅ Loaded the PDF
- ✅ Split the document into chunks
- ✅ Generated vector embeddings
- ✅ Stored embeddings in Pinecone
- ✅ Retrieved the most relevant chunks

However, retrieval alone is **not enough**.

Pinecone returns the most relevant pieces of text, but it **does not understand or answer questions**.

The final step is to pass the retrieved context to a Large Language Model (LLM), which generates a natural, human-readable answer.

---

# 🧠 Why Do We Need an LLM?

Suppose Pinecone retrieves:

```
EDUCATION

Gandhi Engineering College
B.Tech Computer Science Engineering

Raj +2 High School
Higher Secondary Science
```

If the user asks:

> What is Basak's school name?

Without an LLM, you'll only receive the raw retrieved chunks.

With an LLM:

```
Basak completed Higher Secondary education from
Raj +2 High School, Raghunathpur.
```

The LLM understands the context and generates a meaningful response.

---

# 🔄 Complete RAG Pipeline

```
                   User Question
                         │
                         ▼
              Generate Query Embedding
                         │
                         ▼
                Pinecone Vector Search
                         │
                         ▼
              Retrieve Top-K Chunks
                         │
                         ▼
                Build Prompt Context
                         │
                         ▼
                 Send to LLM (Mistral)
                         │
                         ▼
                 AI Generated Answer
```

---

# 📝 Prompt Engineering

A prompt is the instruction given to the language model.

Instead of asking only:

```
What is Basak's school name?
```

We send both:

- Retrieved Context
- User Question

Example:

```
Context:

Education

Raj +2 High School
Higher Secondary Science

Question:

What is Basak's school name?
```

The LLM now has sufficient information to answer accurately.

---

# 🤖 Creating the Chat Model

```javascript
import { ChatMistralAI } from "@langchain/mistralai";

const llm = new ChatMistralAI({
    apiKey: process.env.MISTRAL_API_KEY,
    model: "mistral-small-latest"
});
```

---

# 💬 Sending Context to the LLM

```javascript
const response = await llm.invoke([
{
role:"system",
content:"Answer only from the provided context."
},
{
role:"user",
content:`
Context:
${context}

Question:
${question}
`
}
]);
```

---

# 📤 Output

Question

```
What programming languages does Basak know?
```

Retrieved Context

```
Java
JavaScript
SQL
HTML
CSS
```

LLM Response

```
Basak is proficient in Java, JavaScript,
SQL, HTML, and CSS.
```

---

# 🎯 Why This Works

Without retrieval:

```
Question

↓

LLM

↓

Guess
```

With retrieval:

```
Question

↓

Relevant Context

↓

LLM

↓

Accurate Answer
```

This significantly reduces hallucinations.

---

# 📚 End-to-End Workflow

```
PDF

↓

Loader

↓

Documents

↓

Chunking

↓

Embeddings

↓

Pinecone

──────────────────────────────

User Question

↓

Embedding

↓

Similarity Search

↓

Relevant Chunks

↓

Prompt

↓

LLM

↓

Final Answer
```

---

# 🚀 Advantages of RAG

## ✅ Real-Time Knowledge

The model can answer questions from newly uploaded documents without retraining.

---

## ✅ Reduced Hallucinations

The model relies on retrieved context instead of guessing.

---

## ✅ Domain-Specific Knowledge

Perfect for:

- Company Documents
- Medical Reports
- Legal Contracts
- Research Papers
- University Notes
- Technical Documentation

---

## ✅ Cost Effective

No need to fine-tune expensive language models.

---

## ✅ Scalable

Supports millions of document chunks using vector databases.

---

# ⚠️ Limitations

- Poor chunking reduces retrieval quality.
- Incorrect embeddings affect search accuracy.
- Empty vector databases return no results.
- Weak prompts can produce incomplete answers.
- Large documents increase embedding cost.

---

# 📈 Best Practices

✔ Choose an appropriate chunk size.

✔ Preserve sentence boundaries.

✔ Store useful metadata.

✔ Retrieve Top-K relevant chunks.

✔ Use high-quality embedding models.

✔ Keep prompts simple and focused.

✔ Re-index documents after updates.

---

# 🧪 Example Questions

```
What programming languages does Basak know?

Summarize Basak's projects.

What is Basak's CGPA?

Which frameworks has Basak worked with?

Tell me about Basak's education.

What databases does Basak know?

What frontend technologies does Basak use?

What achievements are mentioned in the resume?
```

---

# 💼 Real-World Applications

- Enterprise Knowledge Base
- Customer Support Chatbots
- Resume Q&A
- Legal Document Search
- Medical Report Assistant
- Financial Report Analysis
- Research Paper Assistant
- Internal Company Search
- Educational Chatbots
- AI Documentation Assistants

---

# 🧠 Interview Questions

### What is RAG?

Retrieval-Augmented Generation is an architecture that combines information retrieval with Large Language Models to generate accurate, context-aware responses.

---

### Why not Fine-Tuning?

Fine-tuning updates model weights.

RAG keeps the model unchanged and supplies external knowledge dynamically.

---

### Why Pinecone?

Pinecone performs efficient semantic similarity search over millions of high-dimensional vectors.

---

### What is Chunking?

Breaking large documents into smaller meaningful pieces before generating embeddings.

---

### What are Embeddings?

Dense numerical vector representations that capture the semantic meaning of text.

---

### Why Metadata?

Metadata stores useful information such as source, page number, section, and document name, making retrieval more informative.

---

# 📂 Final Project Structure

```
RAG/
│
├── assets/
│   └── rag-architecture.png
│
├── docs/
│   └── Basak_resume.pdf
│
├── upload.js
├── query.js
├── .env
├── package.json
├── README.md
└── .gitignore
```

---

# 🔮 Future Improvements

- Multi-PDF support
- Hybrid Search (Keyword + Vector)
- Streaming responses
- Conversation memory
- Source citations
- PDF upload interface
- Web application with React
- Authentication
- Reranking models
- Support for multiple LLM providers

---

# 🎉 Conclusion

This project demonstrates the complete lifecycle of a Retrieval-Augmented Generation (RAG) system using **Node.js**, **LangChain**, **Mistral AI**, and **Pinecone**.

The application loads PDF documents, splits them into meaningful chunks, converts each chunk into vector embeddings, stores them in Pinecone, retrieves the most relevant information for a user's query, and uses a Large Language Model to generate accurate, context-aware answers.

By combining semantic retrieval with modern language models, RAG enables AI systems to answer questions from custom knowledge bases without retraining the underlying model, making it a powerful architecture for building intelligent document assistants.

---

# 👨‍💻 Author

**Basak Pramanik**

- 🎓 B.Tech CSE, Gandhi Engineering College
- 💻 Full Stack MERN Developer
- 🤖 GenAI & RAG Enthusiast
- 📚 DSA | Java | LangChain | Pinecone | Mistral AI

If you found this project useful, consider giving it a ⭐ on GitHub!