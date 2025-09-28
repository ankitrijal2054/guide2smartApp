import os, uuid, shutil
from typing import List
from fastapi import UploadFile
from app.core.config import settings
from app.utils.sanitize import safe_filename
from app.utils.mime import allowed_extension, sniff_type

async def save_files(batch_id: str, files: List[UploadFile]):
    root = os.path.join(settings.UPLOAD_ROOT, batch_id)
    os.makedirs(root, exist_ok=True)

    saved = []
    for f in files:
        if not allowed_extension(f.filename):
            continue

        name = safe_filename(f.filename)
        path = os.path.join(root, name)

        with open(path, "wb") as out:
            shutil.copyfileobj(f.file, out)

        kind = sniff_type(path)  # 'pdf'|'docx'|'txt' or None
        if not kind:
            # suspicious or unsupported; remove
            try:
                os.remove(path)
            except Exception:
                pass
            continue

        size = os.path.getsize(path)
        saved.append({
            "id": str(uuid.uuid4()),
            "name": name,
            "type": kind,
            "size": size,
            "preview": f"/uploads/{batch_id}/{name}",
        })

    return saved
