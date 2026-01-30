
---

## Design Trade-offs

- OpenAI APIs were not used in this implementation due to token-based billing constraints.
- To keep the system fully functional without external costs, a local Hugging Face model
  (Flan-T5) was used for question answering and summarization.
- This allows the application to run entirely offline while preserving the core AI workflow.
- The architecture is designed in a way that OpenAI or other hosted LLMs can be integrated
  easily by swapping the LLM service layer.

  ---------------------------------------------------

# 📁 3️⃣ FRONTEND README

### 📄 `/frontend/README.md`

```md
# Frontend – AI Document Q&A System

## Overview
The frontend is a React-based web application that allows users to upload documents,
ask questions, and view AI-generated summaries.

---

## Tech Stack
- React
- Vite
- Tailwind CSS
- Axios

---

## Setup

### Install Dependencies
```bash
npm install

> Note: The application uses an in-memory vector store and is intended for demo purposes.

