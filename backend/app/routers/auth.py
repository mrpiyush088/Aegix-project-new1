from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from ..database import get_db
from ..schemas.user import UserCreate, User as UserSchema, VerifyOTP
from ..schemas.token import Token
from ..services import user_service, otp_service
from ..core.security import verify_password, create_access_token
from ..config import settings

router = APIRouter(
    prefix="/auth",
    tags=["authentication"]
)

@router.post("/register", response_model=UserSchema, status_code=status.HTTP_201_CREATED)
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = user_service.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Create unverified user
    new_user = user_service.create_user(db=db, user=user)
    
    # Generate and send OTP
    otp_service.generate_otp(db, email=user.email)
    
    return new_user

@router.post("/verify-otp")
def verify_otp_code(data: VerifyOTP, db: Session = Depends(get_db)):
    result = otp_service.verify_otp(db, email=data.email, code=data.otp)
    if not result["status"]:
        raise HTTPException(
            status_code=400,
            detail=result["message"]
        )
    
    # Mark user as verified
    user_service.mark_user_verified(db, email=data.email)
    return {"message": "Email verified successfully. You can now login."}

@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = user_service.get_user_by_email(db, email=form_data.username)
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Email not verified. Please verify your OTP first."
        )
    
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    # Increment login count
    user_service.increment_login_count(db, user.email)

    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/status", response_model=UserSchema)
def get_user_status(email: str, db: Session = Depends(get_db)):
    """
    Simpler version for demo context - fetches user stats by email.
    In production, this would use a JWT token and a get_current_user dependency.
    """
    user = user_service.get_user_by_email(db, email=email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.post("/heartbeat")
def record_heartbeat(email: str, db: Session = Depends(get_db)):
    """
    Increments active minutes for the user.
    """
    user_service.update_active_time(db, email=email)
    return {"status": "success"}
