from __future__ import annotations
import os
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from utils import prepare_features

DATA_PATH = os.getenv("DATA_PATH", "/app/ml/data/sample.csv")
OUT_PATH = os.getenv("OUT_PATH", "/app/ml/model.pkl")


def load_data(path: str) -> pd.DataFrame:
    if os.path.exists(path):
        return pd.read_csv(path)
    # synthesize if missing
    rng = np.random.default_rng(42)
    regions = ["north","south","east","west"]
    seasons = ["kharif","rabi","zaid"]
    crops = ["wheat","rice","maize","millet","pulses"]
    rows = []
    for _ in range(200):
        ph = float(rng.uniform(4.5, 8.5))
        moisture = float(rng.uniform(5, 45))
        temp = float(rng.uniform(10, 40))
        rain = float(rng.uniform(0, 300))
        region = str(rng.choice(regions))
        season = str(rng.choice(seasons))
        crop = str(rng.choice(crops))
        rows.append([ph, moisture, temp, rain, region, season, crop])
    return pd.DataFrame(rows, columns=["soil_ph","moisture","temperature_c","rainfall_mm","region","season","crop_label"])


def main() -> None:
    df = load_data(DATA_PATH)
    X, le_region, le_season = prepare_features(df.copy())
    le_label = LabelEncoder()
    y = le_label.fit_transform(df["crop_label"].astype(str).str.lower())

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    clf = RandomForestClassifier(n_estimators=120, random_state=42)
    clf.fit(X_train, y_train)
    acc = float(clf.score(X_test, y_test))
    obj = {"model": clf, "label_encoder": le_label, "metrics": {"accuracy": acc}}
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    joblib.dump(obj, OUT_PATH)
    print({"saved": OUT_PATH, "accuracy": acc})


if __name__ == "__main__":
    main()
