import random
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from ..models.otp import OTPCode
from .email_service import send_otp_email

def generate_otp(db: Session, email: str):
    """
    Generates a 6-digit OTP, stores it in the database, and sends it via email.
    """
    otp_code = str(random.randint(100000, 999999))
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=5)

    db_otp = OTPCode(
        email=email,
        otp_code=otp_code,
        expires_at=expires_at
    )
    db.add(db_otp)
    db.commit()
    db.refresh(db_otp)

    # Dispatch email
    send_otp_email(email, otp_code)
    return db_otp

def verify_otp(db: Session, email: str, code: str):
    """
    Validates the OTP code against the database.
    """
    db_otp = db.query(OTPCode).filter(
        OTPCode.email == email,
        OTPCode.otp_code == code,
        OTPCode.is_used == False
    ).order_by(OTPCode.created_at.desc()).first()

    if not db_otp:
        return {"status": False, "message": "Invalid OTP code"}

    if db_otp.is_expired():
        return {"status": False, "message": "OTP has expired"}

    # Mark as used
    db_otp.is_used = True
    db.commit()
    return {"status": True, "message": "OTP verified successfully"}
