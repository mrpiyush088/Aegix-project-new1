from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .middleware.security import SecurityHeadersMiddleware
from .config import settings
from .database import engine, Base
from .routers import auth, api_keys, events, self_healing, scanner
from .models import user, otp, threat, security # Ensure models are loaded for table creation

app = FastAPI(
    title=settings.app_name,
    description="AegisX Autonomous SOC Backend Service",
    version="1.0.0"
)

# Initialize database tables
Base.metadata.create_all(bind=engine)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(SecurityHeadersMiddleware)

# Register Routers
app.include_router(auth.router)
app.include_router(api_keys.router)
app.include_router(events.router)
app.include_router(self_healing.router)
app.include_router(scanner.router)

@app.get("/health")
async def health_check():
    """
    Health check endpoint to verify backend status.
    """
    return {
        "status": "ok",
        "app": settings.app_name,
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
