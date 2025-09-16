from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_healthcheck():
    r = client.get("/healthcheck")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_predict_shape():
    payload = {
        "farmer_id":"test",
        "soil_ph":6.2,
        "moisture":22.5,
        "temperature_c":28.1,
        "rainfall_mm":120,
        "region":"north",
        "season":"kharif"
    }
    r = client.post("/predict", json=payload)
    assert r.status_code == 200
    data = r.json()
    assert "recommendations" in data
    assert isinstance(data["recommendations"], list)
    assert len(data["recommendations"]) >= 1
    first = data["recommendations"][0]
    assert "crop" in first and "confidence" in first
    assert "fertilizer_suggestion" in data
    assert "notes" in data
