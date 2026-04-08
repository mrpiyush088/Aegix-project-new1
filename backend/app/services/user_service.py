from sqlalchemy.orm import Session
from ..models.user import User as UserModel
from ..schemas.user import UserCreate
from ..core.security import get_password_hash

def get_user_by_email(db: Session, email: str):
    return db.query(UserModel).filter(UserModel.email == email).first()

def create_user(db: Session, user: UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = UserModel(
        email=user.email,
        full_name=user.full_name,
        hashed_password=hashed_password,
        is_verified=False
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def mark_user_verified(db: Session, email: str):
    db_user = get_user_by_email(db, email)
    if db_user:
        db_user.is_verified = True
        db.commit()
        db.refresh(db_user)
    return db_user

def increment_login_count(db: Session, email: str):
    from datetime import datetime
    db_user = get_user_by_email(db, email)
    if db_user:
        db_user.login_count += 1
        db_user.last_login = datetime.now()
        db.commit()
        db.refresh(db_user)
    return db_user

def update_active_time(db: Session, email: str, minutes: int = 1):
    db_user = get_user_by_email(db, email)
    if db_user:
        db_user.active_minutes += minutes
        db.commit()
        db.refresh(db_user)
    return db_user
