from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.security import EventCreate, EventResponse, IPCheckResponse, UnblockIPRequest, SuccessResponse, EventListResponse, BlockedIPResponse, DashboardMetricsResponse, ConnectedWebsitesResponse
from ..services.detection_service import process_event, is_ip_blocked, unblock_ip, get_recent_events, get_blocked_ips, get_dashboard_metrics, get_connected_websites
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
        website_name=event.website_name,
        user_email=event.user_email,
        attempt_number=event.attempt_number,
        status=event.status,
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

@router.get("/events/recent", response_model=list[EventListResponse])
def fetch_recent_threats(limit: int = 50, db: Session = Depends(get_db)):
    return get_recent_events(db, limit)

@router.get("/events/blocked-ips", response_model=list[BlockedIPResponse])
def fetch_blocked_list(limit: int = 50, db: Session = Depends(get_db)):
    return get_blocked_ips(db, limit)

@router.get("/events/metrics", response_model=DashboardMetricsResponse)
def fetch_metrics(db: Session = Depends(get_db)):
    metrics = get_dashboard_metrics(db)
    return DashboardMetricsResponse(**metrics)

@router.get("/live-events", response_model=list[EventListResponse])
def get_live_events(limit: int = 50, db: Session = Depends(get_db)):
    """
    Returns latest events for the live activity feed.
    """
    return get_recent_events(db, limit)

@router.get("/connected-websites", response_model=ConnectedWebsitesResponse)
def get_website_stats(db: Session = Depends(get_db)):
    """
    Returns statistics for all connected websites.
    """
    stats = get_connected_websites(db)
    return ConnectedWebsitesResponse(**stats)
