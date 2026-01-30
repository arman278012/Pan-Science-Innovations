import torch
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

# ----------------------------
# Model configuration
# ----------------------------
MODEL_NAME = "google/flan-t5-small"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
model.eval()


def ask_llm(context: str, question: str) -> str:
    """
    Answer a question using the given document context.
    """

    prompt = (
        "You are a helpful assistant.\n"
        "Answer the question ONLY using the context below.\n"
        "If the answer is not present, say 'Not found in document'.\n\n"
        f"Context:\n{context}\n\n"
        f"Question:\n{question}\n\n"
        "Answer:"
    )

    inputs = tokenizer(
        prompt,
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=120,
            do_sample=False,
            num_beams=4,
            early_stopping=True
        )

    return tokenizer.decode(outputs[0], skip_special_tokens=True).strip()


def summarize_text(context: str) -> str:
    """
    Generate a concise summary of the document context.
    """

    prompt = (
        "You are a helpful assistant.\n"
        "Summarize the following document clearly and concisely.\n\n"
        f"Document:\n{context}\n\n"
        "Summary:"
    )

    inputs = tokenizer(
        prompt,
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=150,
            do_sample=False,
            num_beams=4,
            early_stopping=True
        )

    return tokenizer.decode(outputs[0], skip_special_tokens=True).strip()