import secrets
from sqlalchemy.orm import Session
from ..models import security as models

def generate_api_key(db: Session, user_id: int) -> str:
    # Generate 32 bytes of secure randomness, converted to hex
    raw_key = secrets.token_hex(32)
    db_key = models.APIKey(user_id=user_id, api_key=raw_key)
    db.add(db_key)
    db.commit()
    db.refresh(db_key)
    return raw_key

def process_event(db: Session, api_key: str, event_type: str, ip_address: str, event_metadata: dict = None) -> tuple[int, bool]:
    # 1. Save Event
    new_event = models.Event(
        api_key=api_key,
        event_type=event_type,
        ip_address=ip_address,
        event_metadata=event_metadata
    )
    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    is_blocked = False
    
    # 2. Check Detection Rule (3 failed logins -> Brute Force Block)
    if event_type == "login_failed":
        failed_count = db.query(models.Event).filter(
            models.Event.ip_address == ip_address,
            models.Event.event_type == "login_failed"
        ).count()

        if failed_count >= 3:
            # Check if it's already blocked
            existing_block = db.query(models.BlockedIP).filter(models.BlockedIP.ip_address == ip_address).first()
            if not existing_block:
                from .self_healing import trigger_block_ip, enable_protection_mode
                trigger_block_ip(db, ip_address)
                
                # Evaluate System Global Protection Mode Target
                recent_blocks = db.query(models.BlockedIP).count()
                if recent_blocks >= 2:
                    enable_protection_mode(db)
            is_blocked = True

    return new_event.id, is_blocked

def is_ip_blocked(db: Session, ip_address: str) -> bool:
    count = db.query(models.BlockedIP).filter(models.BlockedIP.ip_address == ip_address).count()
    return count > 0

def unblock_ip(db: Session, ip_address: str) -> bool:
    block_records = db.query(models.BlockedIP).filter(models.BlockedIP.ip_address == ip_address).all()
    if not block_records:
        return False
    for r in block_records:
        db.delete(r)
    db.commit()
    return True
