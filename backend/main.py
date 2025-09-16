from __future__ import annotations
import os
from typing import List
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Session, create_engine, select
from .models import PredictRequest, PredictResponse, Recommendation, SensorIngest, SoilRecord, HealthResponse
from .ml_model import model_singleton
import numpy as np

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///data/app.db")
engine = create_engine(DATABASE_URL, echo=False)

app = FastAPI(title="Smart Crop Advisor Backend")

origins = os.getenv("BACKEND_CORS_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_session():
    with Session(engine) as session:
        yield session


@app.on_event("startup")
def on_startup() -> None:
    os.makedirs("data", exist_ok=True)
    os.makedirs("/app/ml", exist_ok=True)
    SQLModel.metadata.create_all(engine)


@app.get("/healthcheck", response_model=HealthResponse)
async def healthcheck() -> HealthResponse:
    return HealthResponse(status="ok")


@app.post("/predict", response_model=PredictResponse)
async def predict(payload: PredictRequest, session: Session = Depends(get_session)) -> PredictResponse:
    # Persist a soil reading snapshot
    record = SoilRecord(
        farmer_id=payload.farmer_id,
        timestamp=np.datetime64("now").astype(object),
        soil_ph=payload.soil_ph,
        moisture=payload.moisture,
        temperature_c=payload.temperature_c,
        rainfall_mm=payload.rainfall_mm,
        region=payload.region,
        season=payload.season,
    )
    session.add(record)
    session.commit()

    # Feature vector mapping — simple numeric features only for demo
    region_map = {"north": 0, "south": 1, "east": 2, "west": 3}
    season_map = {"kharif": 0, "rabi": 1, "zaid": 2}

    x_vec = np.array([
        payload.soil_ph,
        payload.moisture,
        payload.temperature_c,
        payload.rainfall_mm,
        region_map.get(payload.region.lower(), 0),
        season_map.get(payload.season.lower(), 0),
    ], dtype=float)

    top_preds = model_singleton.predict(x_vec)

    notes: List[str] = []
    fertilizer_suggestion = "Balanced NPK 10-10-10"

    # Rule-based adjustments
    if payload.soil_ph < 5.5:
        notes.append("Soil pH is low. Consider applying agricultural lime.")
        fertilizer_suggestion = "Add lime + NPK 10-26-26"
    if payload.moisture < 15:
        notes.append("Low moisture detected. Consider mulching or irrigation.")
    if payload.temperature_c > 35:
        notes.append("High temperature. Prefer heat-tolerant varieties.")

    recommendations = [Recommendation(crop=c, confidence=conf) for c, conf in top_preds]

    return PredictResponse(
        recommendations=recommendations,
        fertilizer_suggestion=fertilizer_suggestion,
        notes=notes,
    )


@app.post("/ingest-sensor")
async def ingest_sensor(payload: SensorIngest, session: Session = Depends(get_session)) -> dict:
    record = SoilRecord(
        farmer_id=payload.farmer_id,
        timestamp=payload.timestamp,
        soil_ph=payload.soil_ph,
        moisture=payload.moisture,
        temperature_c=payload.temperature_c,
    )
    session.add(record)
    session.commit()
    return {"status": "ok"}


@app.get("/soil/{farmer_id}")
async def soil_history(farmer_id: str, session: Session = Depends(get_session)) -> List[dict]:
    stmt = select(SoilRecord).where(SoilRecord.farmer_id == farmer_id).order_by(SoilRecord.timestamp.desc())
    rows = session.exec(stmt).all()
    return [
        {
            "timestamp": r.timestamp.isoformat(),
            "soil_ph": r.soil_ph,
            "moisture": r.moisture,
            "temperature_c": r.temperature_c,
            "rainfall_mm": r.rainfall_mm,
            "region": r.region,
            "season": r.season,
        }
        for r in rows
    ]
