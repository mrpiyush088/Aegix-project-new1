from pydantic import BaseModel, ConfigDict
from typing import List, Optional

class ScanRequest(BaseModel):
    url: str

class FindingResponse(BaseModel):
    issue_name: str
    severity: str
    description: str
    recommendation: Optional[str] = None
    
    model_config = ConfigDict(from_attributes=True)

class ScanResponse(BaseModel):
    url: str
    risk_score: int
    findings: List[FindingResponse]
    
    model_config = ConfigDict(from_attributes=True)
