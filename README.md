# AI-Powered Document & Multimedia Q&A Application

## Overview
This project is a full-stack AI-powered web application that allows users to upload documents (PDFs)
and interact with an intelligent chatbot to ask questions and generate summaries based on the uploaded content.

The system uses semantic search and a local Large Language Model (LLM) to provide accurate, context-aware answers.

---

## Features
- Upload PDF documents
- AI-powered question answering
- LLM-based document summarization
- Semantic search using vector embeddings
- React-based frontend
- FastAPI-based backend
- Docker-ready architecture
- Automated testing support

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios

### Backend
- Python 3.11
- FastAPI
- FAISS (vector database)
- Hugging Face Transformers (Flan-T5)
- Sentence Transformers (embeddings)
- Pytest (testing)

---

## Setup
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app"# Pan-Science-Innovations" 
