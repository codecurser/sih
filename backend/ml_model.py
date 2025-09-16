from __future__ import annotations
from typing import List, Tuple
import os
import joblib
import numpy as np

MODEL_PATH = os.getenv("MODEL_PATH", "/app/ml/model.pkl")


class CropModel:
    def __init__(self) -> None:
        self.model = None
        self.label_encoder = None
        self._load()

    def _load(self) -> None:
        if os.path.exists(MODEL_PATH):
            obj = joblib.load(MODEL_PATH)
            self.model = obj.get("model")
            self.label_encoder = obj.get("label_encoder")
        else:
            self.model = None
            self.label_encoder = None

    def is_ready(self) -> bool:
        return self.model is not None and self.label_encoder is not None

    def predict(self, x_vec: np.ndarray) -> List[Tuple[str, float]]:
        if not self.is_ready():
            # Fallback: simple rule-of-thumb when model missing
            return [("wheat", 0.5), ("rice", 0.5)]
        proba = self.model.predict_proba([x_vec])[0]
        top_idx = np.argsort(proba)[::-1][:3]
        results: List[Tuple[str, float]] = []
        for idx in top_idx:
            label = self.label_encoder.inverse_transform([idx])[0]
            results.append((label, float(proba[idx])))
        return results


model_singleton = CropModel()
