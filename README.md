# smart-crop-advisor

A production-ready starter for a Smart Crop Advisory System. It includes:

- Next.js + TypeScript + Tailwind + next-i18next (PWA-ready)
- FastAPI backend with ML inference, sensor ingest, and SQLite persistence
- Node.js Express gateway aggregating weather/market APIs + JWT auth
- ML training script and synthetic dataset
- Dockerized dev environment with docker-compose
- Basic tests (pytest for backend, Jest for frontend)

## Architecture

```
+-------------------+        +---------------------+        +------------------+
|   Frontend (PWA)  |<------>|   Gateway (Node)    |<------>|  External APIs   |
| Next.js, TS, i18n |  REST  | Express, JWT, CORS  |  REST  | Weather, Market  |
+---------^---------+        +----------^----------+        +--------^---------+
          |                           |                              |
          |                           |                              |
          v                           |                              |
+-------------------+                 |                              |
|   Backend (ML)    |<----------------+                              |
| FastAPI, SQLite   |  REST + ML infer                                |
+---------^---------+                                                |
          |                                                          |
          v                                                          |
      ML Artifacts (model.pkl) & Training (scikit-learn)             |
```

## Services
- Frontend: http://localhost:3000
- Gateway: http://localhost:4000
- Backend: http://localhost:8000
- SQLite: file storage volume (no separate container)

## Quickstart (Docker)

Prerequisites: Docker and Docker Compose installed.

```bash
docker-compose -f scripts/docker-compose.yml up --build
```

- Frontend: http://localhost:3000
- Gateway API: http://localhost:4000
- Backend API: http://localhost:8000

## ML: Train & Update Model

```bash
# From repo root
docker-compose -f scripts/docker-compose.yml run --rm backend bash -lc "python -m pip install -r requirements.txt && python -u /app/ml/train.py"
# Ensure /app/ml/model.pkl is present; backend loads it on start
```

Artifacts:
- `ml/data/sample.csv` synthetic dataset (~200 rows)
- `ml/train.py` scikit-learn training script
- `ml/MODEL_CARD.md` model documentation

## Example API Calls

Predict crops and advice:
```bash
curl -s -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "farmer_id":"f123",
    "soil_ph":6.2,
    "moisture":22.5,
    "temperature_c":28.1,
    "rainfall_mm":120,
    "region":"north",
    "season":"kharif"
  }' | jq
```

Ingest IoT sensor reading:
```bash
curl -s -X POST http://localhost:8000/ingest-sensor \
  -H "Content-Type: application/json" \
  -d '{
    "device_id":"esp001",
    "farmer_id":"f123",
    "timestamp":"2025-09-16T12:00:00Z",
    "soil_ph":6.2,
    "moisture":22.5,
    "temperature_c":28.1
  }' | jq
```

## Voice Assistant & PWA
- VoiceButton uses Web Speech API for speech-to-text and speech synthesis.
- If unavailable, you can integrate Google Speech-to-Text. TODO: add credentials and client.
- Installable PWA with `manifest.json` and service worker registration.

## Deployment Notes
- Frontend to Vercel: set environment variables for API endpoints, run `pnpm build`.
- Backend to Render or AWS ECS/Fargate: build with the provided Dockerfile, set env vars; mount a volume for SQLite and `model.pkl`.
- Gateway to Render or AWS ECS: set `WEATHER_API_KEY` and JWT secret; configure CORS to allow your frontend domain.

## End-to-end Example
1. Farmer logs in via frontend (JWT from gateway is stored in localStorage).
2. Farmer enters soil values on `soil-entry` page.
3. Frontend calls backend `/predict` with inputs and farmer_id.
4. Backend returns recommended crops, confidence, fertilizer suggestions, and rule-based notes.
5. Frontend displays recommendations on `recommendations` page; user can view weather and market prices.

## TODOs for Production
- Replace mocked market API with real provider.
- Add persistent user management and stronger auth.
- Add telemetry, logging, monitoring, and error tracking.
- Harden security headers and rate limiting.
