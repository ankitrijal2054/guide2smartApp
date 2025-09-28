import os

# Accept only formats we can actually parse
ALLOWED = {
    ".pdf": "pdf",
    ".docx": "docx",
    ".txt": "txt",
}

def allowed_extension(filename: str) -> bool:
    _, ext = os.path.splitext(filename.lower())
    return ext in ALLOWED

def sniff_type(path: str) -> str | None:
    _, ext = os.path.splitext(path.lower())
    return ALLOWED.get(ext)
