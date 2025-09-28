from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import settings
from app.api.routes import router as api_router
from app.exceptions.handlers import register_exception_handlers

app = FastAPI(title="Guide2Smart API", version="0.1.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files for preview URLs
#app.mount(settings.STATIC_MOUNT, StaticFiles(directory=settings.UPLOAD_ROOT), name="uploads")

# API routers
app.include_router(api_router, prefix=settings.API_PREFIX)

# Global exception handlers
register_exception_handlers(app)

@app.get("/api/health")
def health():
    return {"status": "ok"}
