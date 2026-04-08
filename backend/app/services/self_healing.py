from sqlalchemy.orm import Session
from ..models import security as models

def log_action(db: Session, action_type: str, target: str, status: str):
    action = models.SelfHealingAction(
        action_type=action_type,
        target=target,
        status=status
    )
    db.add(action)
    db.commit()

def trigger_block_ip(db: Session, ip_address: str):
    # Execute defensive block action natively protecting idempotency
    existing_block = db.query(models.BlockedIP).filter(models.BlockedIP.ip_address == ip_address).first()
    if not existing_block:
        block_entry = models.BlockedIP(
            ip_address=ip_address,
            reason="brute_force_autonomous"
        )
        db.add(block_entry)
        db.commit()
    
    log_action(db, "block_ip", target=ip_address, status="success")

def enable_protection_mode(db: Session):
    service_state = db.query(models.ServiceStatus).filter(models.ServiceStatus.service_name == "AuthService").first()
    
    if not service_state:
        service_state = models.ServiceStatus(
            service_name="AuthService",
            status="protected"
        )
        db.add(service_state)
    elif service_state.status != "protected":
        service_state.status = "protected"
    else:
        # Avoid logging duplicate protections if it's already on limit
        return
        
    db.commit()
    log_action(db, "enable_protection_mode", target="AuthService", status="success")

def get_recent_actions(db: Session, limit: int = 20):
    return db.query(models.SelfHealingAction).order_by(models.SelfHealingAction.created_at.desc()).limit(limit).all()

def get_system_status(db: Session):
    state = db.query(models.ServiceStatus).filter(models.ServiceStatus.service_name == "AuthService").first()
    return state.status if state else "healthy"
