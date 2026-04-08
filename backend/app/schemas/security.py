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
    website_name: Optional[str] = None
    user_email: Optional[str] = None
    status: Optional[str] = None
    attempt_number: Optional[int] = 1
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

class EventListResponse(BaseModel):
    id: int
    event_type: str
    ip_address: str
    website_name: Optional[str] = None
    user_email: Optional[str] = None
    attempt_number: Optional[int] = None
    status: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class BlockedIPResponse(BaseModel):
    id: int
    ip_address: str
    reason: str
    created_at: datetime

    class Config:
        from_attributes = True

class DashboardMetricsResponse(BaseModel):
    total_threats: int
    active_alerts: int
    blocked_ips: int
    system_health: str

class WebsiteStatsResponse(BaseModel):
    name: str
    event_count: int

class ConnectedWebsitesResponse(BaseModel):
    total_websites: int
    websites: list[WebsiteStatsResponse]
