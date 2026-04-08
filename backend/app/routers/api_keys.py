from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.security import APIKeyGenerateRequest, APIKeyResponse
from ..services.detection_service import generate_api_key

router = APIRouter(
    prefix="/api",
    tags=["API Keys"]
)

@router.post("/generate-key", response_model=APIKeyResponse)
def create_api_key(request: APIKeyGenerateRequest, db: Session = Depends(get_db)):
    # Currently uses a simple user_id pass for generation as requested
    api_key = generate_api_key(db, request.user_id)
    return APIKeyResponse(api_key=api_key, message="API Key generated successfully")
