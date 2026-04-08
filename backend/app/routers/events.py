from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.security import EventCreate, EventResponse, IPCheckResponse, UnblockIPRequest, SuccessResponse
from ..services.detection_service import process_event, is_ip_blocked, unblock_ip
from ..models.security import APIKey

router = APIRouter(
    tags=["Events"]
)

def validate_api_key(api_key: str, db: Session):
    key_exists = db.query(APIKey).filter(APIKey.api_key == api_key).first()
    if not key_exists:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid API Key")
    return key_exists

@router.post("/events", response_model=EventResponse)
def ingest_event(event: EventCreate, db: Session = Depends(get_db)):
    validate_api_key(event.api_key, db)
    
    event_id, is_blocked = process_event(
        db=db,
        api_key=event.api_key,
        event_type=event.event_type,
        ip_address=event.ip_address,
        event_metadata=event.event_metadata
    )
    
    return EventResponse(
        id=event_id,
        message="Event recorded successfully",
        is_blocked=is_blocked
    )

@router.get("/check-ip", response_model=IPCheckResponse)
def check_ip(api_key: str, ip_address: str, db: Session = Depends(get_db)):
    validate_api_key(api_key, db)
    blocked = is_ip_blocked(db, ip_address)
    return IPCheckResponse(is_blocked=blocked)

@router.post("/unblock-ip", response_model=SuccessResponse)
def remove_ip_block(request: UnblockIPRequest, db: Session = Depends(get_db)):
    success = unblock_ip(db, request.ip_address)
    if not success:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="IP not found in blocklist")
    
    return SuccessResponse(message="IP unblocked successfully")
