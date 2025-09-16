import json
import time
from datetime import datetime, timezone
import requests

BACKEND_URL = "http://localhost:8000/ingest-sensor"

payload = {
    "device_id": "esp001",
    "farmer_id": "f123",
    "timestamp": datetime.now(timezone.utc).isoformat(),
    "soil_ph": 6.2,
    "moisture": 22.5,
    "temperature_c": 28.1,
}

print("POST", BACKEND_URL)
r = requests.post(BACKEND_URL, json=payload, timeout=10)
print(r.status_code, r.text)
