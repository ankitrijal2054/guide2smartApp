from fastapi import UploadFile, HTTPException
from typing import List

def validate_files_payload(files: List[UploadFile], max_files: int, max_mb: int):
    if len(files) > max_files:
        raise HTTPException(status_code=400, detail=f"Max {max_files} files allowed")

    # We can't reliably get size from UploadFile before reading; enforce at reverse proxy if needed.
    # Here we only enforce a soft ceiling by counting files; per-file size can be handled by Nginx/nginx-ingress.
    _ = max_mb  # placeholder to show intent
