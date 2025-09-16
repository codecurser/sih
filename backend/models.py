from __future__ import annotations
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from sqlmodel import SQLModel, Field as SQLField


class PredictRequest(BaseModel):
    farmer_id: str
    soil_ph: float
    moisture: float
    temperature_c: float
    rainfall_mm: float
    region: str
    season: str


class Recommendation(BaseModel):
    crop: str
    confidence: float


class PredictResponse(BaseModel):
    recommendations: List[Recommendation]
    fertilizer_suggestion: str
    notes: List[str]


class SensorIngest(BaseModel):
    device_id: str
    farmer_id: str
    timestamp: datetime
    soil_ph: float
    moisture: float
    temperature_c: float


class SoilRecord(SQLModel, table=True):
    id: Optional[int] = SQLField(default=None, primary_key=True)
    farmer_id: str = SQLField(index=True)
    timestamp: datetime = SQLField(index=True)
    soil_ph: float
    moisture: float
    temperature_c: float
    rainfall_mm: Optional[float] = None
    region: Optional[str] = None
    season: Optional[str] = None


class HealthResponse(BaseModel):
    status: str = Field(default="ok")
