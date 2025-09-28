import pdfplumber

def extract_pdf_text(path: str) -> str:
    try:
        out = []
        with pdfplumber.open(path) as pdf:
            for page in pdf.pages:
                txt = page.extract_text() or ""
                out.append(txt)
        return "\n".join(out)
    except Exception:
        return ""
