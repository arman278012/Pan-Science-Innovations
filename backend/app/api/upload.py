from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.pdf_service import extract_text_from_pdf
from app.services.transcription_service import transcribe_media
from app.services.vector_store import create_vector_store
import os

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    # Save file
    with open(file_path, "wb") as f:
        f.write(await file.read())

    texts = []

    # ✅ PDF handling
    if file.filename.lower().endswith(".pdf"):
        text = extract_text_from_pdf(file_path)
        texts = [text]

    # ❌ Audio / Video disabled in demo mode
    elif file.content_type.startswith(("audio/", "video/")):
        raise HTTPException(
            status_code=400,
            detail="Audio/Video transcription is disabled in demo mode."
        )

    # ❌ Unsupported file
    else:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload a PDF."
        )

    # Safety check
    if not texts or all(t.strip() == "" for t in texts):
        raise HTTPException(
            status_code=400,
            detail="No text extracted from file."
        )

    create_vector_store(texts)

    return {"message": "File uploaded and processed successfully"}