import os
from typing import List, Dict
from app.api.v1.schemas import StudyContext
from app.parsers.pdf import extract_pdf_text
from app.parsers.docx_ import extract_docx_text
from app.parsers.txt_ import extract_txt_text
from app.utils.text import clean_text

async def build_corpus_from_context(ctx: StudyContext) -> List[Dict]:
    """
    Assemble a list of {sourceId, sourceLabel, text} from topic + uploaded files.
    """
    corpus: List[Dict] = []

    # Free-text topic
    if ctx.text and ctx.text.strip():
        corpus.append({
            "sourceId": "topic",
            "sourceLabel": "User Topic",
            "text": clean_text(ctx.text),
        })

    # Files
    for f in ctx.files:
        if not f.preview:
            continue

        # Map /uploads/<uuid>/<name> to local path
        path = f.preview.lstrip("/")
        if not os.path.exists(path):
            alt = "." + f.preview  # "./uploads/..."
            path = alt if os.path.exists(alt) else path

        text = ""
        kind = f.type.lower()
        if kind == "pdf":
            text = extract_pdf_text(path)
        elif kind == "docx":
            text = extract_docx_text(path)
        elif kind == "txt":
            text = extract_txt_text(path)
        else:
            continue

        if text.strip():
            corpus.append({
                "sourceId": f.id,
                "sourceLabel": f.name,
                "text": clean_text(text),
            })

    return corpus
