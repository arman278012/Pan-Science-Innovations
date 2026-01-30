from fastapi import APIRouter, HTTPException
from app.services.vector_store import search_vector_store
from app.services.llm_service import summarize_text

router = APIRouter()


@router.get("/summary")
def get_summary():
    try:
        # Pull top chunks from vector store
        docs = search_vector_store("summarize the document")
    except RuntimeError:
        raise HTTPException(
            status_code=400,
            detail="No document uploaded yet"
        )

    if not docs:
        raise HTTPException(
            status_code=400,
            detail="No document uploaded yet"
        )

    # Combine + limit context
    context = "\n".join([doc.page_content for doc in docs])
    context = context[:1500]

    summary = summarize_text(context)

    return {
        "summary": summary
    }