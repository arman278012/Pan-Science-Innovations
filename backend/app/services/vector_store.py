# backend/app/services/vector_store.py

from typing import List
from langchain_community.vectorstores import FAISS
from app.services.embedding_service import embeddings

# Global in-memory vector store
vector_store = None


def create_vector_store(texts: List[str]):
    """
    Create FAISS vector store from extracted texts
    """
    global vector_store
    vector_store = FAISS.from_texts(texts, embeddings)
    return vector_store


def search_vector_store(query: str, k: int = 4):
    """
    Search documents related to user query
    """
    if vector_store is None:
        raise RuntimeError("Vector store not initialized. Upload a document first.")

    return vector_store.similarity_search(query, k=k)
