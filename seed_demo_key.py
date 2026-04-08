"""
Run this script once to seed a permanent demo API key into the AegisX database.
The key will be used by both demo websites (MediCare Secure, ShopSecure).
"""
import sys, os
sys.path.append(os.path.join(os.path.dirname(__file__), "backend"))

from app.main import app  # triggers Base.metadata.create_all
from app.database import SessionLocal
from app.models.security import APIKey

DEMO_KEY = "aegisx-demo-2024-medicare-shopsecure-key"
DEMO_USER_ID = 1  # maps to the first registered user

db = SessionLocal()

existing = db.query(APIKey).filter(APIKey.api_key == DEMO_KEY).first()
if existing:
    print(f"Demo API Key already exists: {DEMO_KEY}")
else:
    key = APIKey(user_id=DEMO_USER_ID, api_key=DEMO_KEY)
    db.add(key)
    db.commit()
    print(f"Demo API Key created: {DEMO_KEY}")

db.close()
