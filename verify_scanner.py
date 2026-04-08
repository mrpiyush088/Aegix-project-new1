import sys
import os
import json
sys.path.append(os.path.join(os.path.dirname(__file__), "backend"))

from app.main import app
from app.database import SessionLocal
from app.services.scanner import scan_website

db = SessionLocal()

print("Scanning http://example.com")
res = scan_website(db, "http://example.com")

print("Final Risk Score:", res["risk_score"])

print("\nFindings:")
for f in res["findings"]:
    print(f"[{f.severity.upper()}] {f.issue_name}: {f.description}")

db.close()
