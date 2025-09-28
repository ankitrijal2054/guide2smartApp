import uuid
from typing import List
from fastapi import APIRouter, UploadFile, File, HTTPException

from app.core.config import settings
from app.storage.files import save_files
from app.api.v1.schemas import UploadedFile, UploadFilesResponse
from app.utils.validation import validate_files_payload

router = APIRouter()

@router.post("/upload-files", response_model=UploadFilesResponse)
async def upload_files(files: List[UploadFile] = File(...)):
    if not files:
        raise HTTPException(status_code=400, detail="No files provided")
    validate_files_payload(files, max_files=settings.MAX_FILES, max_mb=settings.MAX_FILE_MB)

    batch_id = str(uuid.uuid4())
    saved = await save_files(batch_id, files)

    if not saved:
        raise HTTPException(status_code=415, detail="Unsupported files or failed validation")

    return {"success": True, "files": [UploadedFile(**f) for f in saved]}
