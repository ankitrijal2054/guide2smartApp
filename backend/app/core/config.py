import os, json
from typing import List, Optional
from pydantic_settings import BaseSettings

def _json_list(env_name: str, default: List[str]) -> List[str]:
    raw = os.getenv(env_name)
    if not raw:
        return default
    try:
        return json.loads(raw)
    except Exception:
        return default

class Settings(BaseSettings):
    APP_ENV: str = os.getenv("APP_ENV", "dev")
    API_PREFIX: str = os.getenv("API_PREFIX", "/api")
    FRONTEND_ORIGINS: List[str] = _json_list("FRONTEND_ORIGINS", ["http://localhost:5173"])

    MAX_FILES: int = int(os.getenv("MAX_FILES", "10"))
    MAX_FILE_MB: int = int(os.getenv("MAX_FILE_MB", "20"))

    UPLOAD_ROOT: str = os.getenv("UPLOAD_ROOT", "./storage/uploads")
    STATIC_MOUNT: str = os.getenv("STATIC_MOUNT", "/uploads")

    # AI (Gemini)
    GOOGLE_API_KEY: Optional[str] = os.getenv("GOOGLE_API_KEY")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")

    # Example non-AI
    LASTFM_API_KEY: Optional[str] = os.getenv("LASTFM_API_KEY")

settings = Settings()
