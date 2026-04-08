from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.scanner import ScanRequest, ScanResponse
from ..services.scanner import scan_website

router = APIRouter(
    tags=["Scanner"]
)

@router.post("/scan-website", response_model=ScanResponse)
def compute_website_scan(request: ScanRequest, db: Session = Depends(get_db)):
    """
    Executes a multi-phase active scanning sequence securely evaluating remote inputs
    for basic vulnerability classes safely.
    """
    return scan_website(db, request.url)
