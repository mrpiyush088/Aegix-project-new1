from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserActive(UserBase):
    is_active: bool

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None

class User(UserBase):
    id: int
    is_active: bool
    is_verified: bool
    login_count: int
    active_minutes: int
    last_login: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True

class VerifyOTP(BaseModel):
    email: EmailStr
    otp: str
