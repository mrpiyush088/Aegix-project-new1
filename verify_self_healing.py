import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), "backend"))

from app.database import SessionLocal
from app.services.self_healing import log_action, trigger_block_ip, enable_protection_mode, get_recent_actions, get_system_status

db = SessionLocal()

print("1. Triggering an IP block")
trigger_block_ip(db, "22.33.44.55")

print("2. Enabling Protection Mode")
enable_protection_mode(db)

print("\n3. Fetching actions")
actions = get_recent_actions(db)
for a in actions:
    print(f"Action: {a.action_type} on {a.target} (Status: {a.status}) AT {a.created_at}")

print("\n4. Fetching system status")
status = get_system_status(db)
print("System Status:", status)

db.close()
