import requests
import time
import random

BASE_URL = "http://localhost:8000"
API_KEY = "aegisx-demo-2024-medicare-shopsecure-key"

WEBSITES = ["ShopSecure Demo", "MediCare Portal", "AegisPay Terminal"]
IPS = ["192.168.1.100", "45.76.12.98", "10.0.0.5"]

def report_event(website, ip, event_type, status="success", attempt=1):
    payload = {
        "api_key": API_KEY,
        "event_type": event_type,
        "ip_address": ip,
        "website_name": website,
        "status": status,
        "attempt_number": attempt,
        "event_metadata": {"browser": "Chrome", "platform": "Win10"}
    }
    response = requests.post(f"{BASE_URL}/events", json=payload)
    print(f"[{website}] Event: {event_type} from {ip} - Status: {response.status_code}")
    return response.json()

def run_simulation():
    print("--- Starting AegisX Multi-Website Simulation ---")
    
    # 1. Normal Activity on ShopSecure
    report_event(WEBSITES[0], IPS[0], "page_view")
    report_event(WEBSITES[0], IPS[0], "login_success")
    
    # 2. Suspicious Activity on MediCare (Brute Force attempt)
    # This should trigger the "Automated Audio Alert" on the dashboard (if attempt_number is 2 or more)
    print("\n--- Simulating Brute Force on MediCare ---")
    report_event(WEBSITES[1], IPS[1], "login_failed", status="failed", attempt=1)
    time.sleep(1)
    report_event(WEBSITES[1], IPS[1], "login_failed", status="failed", attempt=2) # This is the target for the audio alert
    
    # 3. Activity on AegisPay
    report_event(WEBSITES[2], IPS[2], "transaction_initiated")
    
    # 4. Check Metrics
    print("\n--- Fetching Dashboard Metrics ---")
    metrics = requests.get(f"{BASE_URL}/events/metrics").json()
    print(f"Metrics: {metrics}")
    
    # 5. Check Website Stats
    print("\n--- Fetching Website Stats ---")
    stats = requests.get(f"{BASE_URL}/connected-websites").json()
    print(f"Website Stats: {stats}")

if __name__ == "__main__":
    try:
        run_simulation()
    except Exception as e:
        print(f"Simulation failed: {e}")
