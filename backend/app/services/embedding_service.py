# backend/app/services/embedding_service.py
import os
from langchain_community.embeddings import HuggingFaceEmbeddings

HF_EMBEDDING_MODEL = os.getenv(
    "HF_EMBEDDING_MODEL",
    "sentence-transformers/all-MiniLM-L6-v2"
)

embeddings = HuggingFaceEmbeddings(
    model_name=HF_EMBEDDING_MODEL
)
