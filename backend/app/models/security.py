from sqlalchemy import Column, Integer, String, DateTime, JSON, ForeignKey, Boolean
from sqlalchemy.sql import func
from ..database import Base

class APIKey(Base):
    __tablename__ = "api_keys"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    api_key = Column(String, unique=True, index=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    api_key = Column(String, index=True, nullable=False)
    event_type = Column(String, index=True, nullable=False)
    ip_address = Column(String, index=True, nullable=False)
    website_name = Column(String, index=True, nullable=True)
    user_email = Column(String, index=True, nullable=True)
    attempt_number = Column(Integer, default=1)
    status = Column(String, index=True, nullable=True) # success / failed
    event_metadata = Column(JSON, nullable=True)  # Using JSON column for flex metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class BlockedIP(Base):
    __tablename__ = "blocked_ips"

    id = Column(Integer, primary_key=True, index=True)
    ip_address = Column(String, unique=True, index=True, nullable=False)
    reason = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class SelfHealingAction(Base):
    __tablename__ = "self_healing_actions"

    id = Column(Integer, primary_key=True, index=True)
    action_type = Column(String, index=True, nullable=False)
    target = Column(String, index=True, nullable=False)
    status = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class ServiceStatus(Base):
    __tablename__ = "service_status"

    id = Column(Integer, primary_key=True, index=True)
    service_name = Column(String, unique=True, index=True, nullable=False)
    status = Column(String, nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

class WebsiteScan(Base):
    __tablename__ = "website_scans"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, index=True, nullable=False)
    risk_score = Column(Integer, nullable=False, default=0)
    scanned_at = Column(DateTime(timezone=True), server_default=func.now())

class WebsiteFinding(Base):
    __tablename__ = "website_findings"

    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("website_scans.id"), nullable=False)
    issue_name = Column(String, nullable=False)
    severity = Column(String, nullable=False)
    description = Column(String, nullable=False)
    recommendation = Column(String, nullable=True)
