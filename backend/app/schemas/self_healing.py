from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class ActionCreate(BaseModel):
    action_type: str
    target: str
    status: str

class ActionResponse(BaseModel):
    id: int
    action_type: str
    target: str
    status: str
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class ServiceStatusResponse(BaseModel):
    service_name: str
    status: str
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

class HealingDashboardResponse(BaseModel):
    system_state: str
    recent_defenses: List[ActionResponse]
