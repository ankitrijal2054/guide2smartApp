from fastapi import APIRouter
from app.api.v1 import upload, generate
# Optional example:
# from app.api.v1 import music

router = APIRouter()
router.include_router(upload.router, tags=["upload"])
router.include_router(generate.router, tags=["generate"])
# router.include_router(music.router, tags=["music"])
