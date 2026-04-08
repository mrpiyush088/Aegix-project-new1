from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.self_healing import HealingDashboardResponse, ActionResponse, ActionCreate
from ..services.self_healing import get_recent_actions, get_system_status, log_action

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

@router.post("/self-healing/actions", response_model=ActionResponse)
def create_healing_action(action: ActionCreate, db: Session = Depends(get_db)):
    log_action(db, action.action_type, action.target, action.status)
    # Get the one we just created (simplified)
    new_action = db.query(models.SelfHealingAction).order_by(models.SelfHealingAction.id.desc()).first()
    return new_action
