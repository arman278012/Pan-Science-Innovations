from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.vector_store import search_vector_store
from app.services.llm_service import ask_llm

router = APIRouter()

class ChatRequest(BaseModel):
    question: str

@router.post("/chat")
def chat(request: ChatRequest):
    docs = search_vector_store(request.question)

    if not docs:
        raise HTTPException(
            status_code=400,
            detail="No relevant content found. Upload a document first."
        )

    # Combine retrieved chunks
    context = "\n".join([doc.page_content for doc in docs])
    context = context[:1500]  # IMPORTANT: limit context size

    answer = ask_llm(context=context, question=request.question)

    return {
        "answer": answer,
        "timestamps": []  # placeholder for future audio/video
    }