from sqlalchemy import Column, Integer, String, DateTime, JSON
from sqlalchemy.sql import func
from ..database import Base

class Threat(Base):
    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)
    threat_type = Column(String, index=True) # e.g., "Brute Force", "SQL Injection", "Worm"
    source = Column(String) # e.g., "192.168.1.50"
    severity = Column(String) # "Critical", "Warning", "Info"
    status = Column(String, default="Active") # "Active", "Blocked", "Resolved"
    metadata_json = Column(JSON, nullable=True) # Extra info like logs or timestamps
    detected_at = Column(DateTime(timezone=True), server_default=func.now())
    resolved_at = Column(DateTime(timezone=True), nullable=True)
