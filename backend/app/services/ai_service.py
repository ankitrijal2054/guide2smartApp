from app.core.config import settings
from app.clients.ai.gemini import GeminiProvider

def get_ai_client():
    """
    Dependency factory returning the AI provider (DAL client).
    Swap here to change vendors without touching routers/services.
    """
    return GeminiProvider(
        api_key=settings.GOOGLE_API_KEY,
        model=settings.GEMINI_MODEL
    )
