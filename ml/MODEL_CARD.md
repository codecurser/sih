# MODEL CARD: Smart Crop Advisor

- Inputs: `soil_ph`, `moisture`, `temperature_c`, `rainfall_mm`, `region`, `season`
- Output: `crop_label` (classification). Backend returns top-3 predictions with probabilities.
- Model: RandomForestClassifier (scikit-learn)
- Training Data: Synthetic dataset of 200 rows (see `ml/data/sample.csv`).
- Limitations: Synthetic data not representative of real agronomic conditions; probabilities are not calibrated.
- Intended Use: Demo and prototyping only. Replace with domain-specific model and data before production.
