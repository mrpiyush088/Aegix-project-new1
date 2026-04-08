from pydantic import BaseModel
from typing import Optional, Any, Dict
from datetime import datetime

class APIKeyGenerateRequest(BaseModel):
    user_id: int

class APIKeyResponse(BaseModel):
    api_key: str
    message: str

class EventCreate(BaseModel):
    api_key: str
    event_type: str
    ip_address: str
    event_metadata: Optional[Dict[str, Any]] = None

class EventResponse(BaseModel):
    id: int
    message: str
    is_blocked: bool = False

class IPCheckResponse(BaseModel):
    is_blocked: bool

class UnblockIPRequest(BaseModel):
    ip_address: str

class SuccessResponse(BaseModel):
    message: str
