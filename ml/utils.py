from __future__ import annotations
import pandas as pd
from sklearn.preprocessing import LabelEncoder

def prepare_features(df: pd.DataFrame):
    le_region = LabelEncoder()
    le_season = LabelEncoder()
    for col in ["region", "season"]:
        df[col] = df[col].astype(str).str.lower()
    df["region_idx"] = le_region.fit_transform(df["region"])
    df["season_idx"] = le_season.fit_transform(df["season"])
    X = df[["soil_ph","moisture","temperature_c","rainfall_mm","region_idx","season_idx"]].values
    return X, le_region, le_season
