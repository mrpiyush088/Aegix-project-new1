from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.self_healing import HealingDashboardResponse, ActionResponse
from ..services.self_healing import get_recent_actions, get_system_status

router = APIRouter(
    tags=["Self Healing"]
)

@router.get("/self-healing/actions", response_model=list[ActionResponse])
def fetch_actions(db: Session = Depends(get_db)):
    return get_recent_actions(db)

@router.get("/service-status", response_model=HealingDashboardResponse)
def fetch_system_status(db: Session = Depends(get_db)):
    # Serve composite payload for UI dashboards
    actions = get_recent_actions(db, limit=5)
    status = get_system_status(db)
    
    return HealingDashboardResponse(
        system_state=status,
        recent_defenses=actions
    )
