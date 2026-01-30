import joblib
import pandas as pd
import numpy as np
import os

# ======================================================
# PATHS
# ======================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")

DATA_DIR = os.path.join(
    BASE_DIR,
    "..",
    "ml",
    "dataset",
    "data"
)

# ======================================================
# LOAD MODELS
# ======================================================

gold_model = joblib.load(
    os.path.join(MODEL_DIR, "gold_lr_model.pkl")
)

silver_model = joblib.load(
    os.path.join(MODEL_DIR, "silver_lr_model.pkl")
)

platinum_model = joblib.load(
    os.path.join(MODEL_DIR, "platinum_xgb_model.pkl")
)

# ======================================================
# LOAD LAST N PRICES FROM CSV
# ======================================================

def load_last_prices(metal, n=20):

    file_map = {
        "gold": "gold.csv",
        "silver": "silver.csv",
        "platinum": "platinum.csv"
    }

    path = os.path.join(DATA_DIR, file_map[metal])

    # ✅ YOU MUST LOAD THE CSV FIRST
    df = pd.read_csv(path)

    df = df.sort_values("Date")

    # ✅ safely convert to numeric
    df["Close"] = pd.to_numeric(df["Close"], errors="coerce")

    # ✅ remove non-numeric rows
    df = df.dropna(subset=["Close"])

    return df["Close"].tail(n).tolist()




# ======================================================
# FEATURE CREATION
# ======================================================

def create_features_from_prices(prices):

    prices = np.array(prices, dtype=float)

    features = {
        "Close": prices[-1],
        "lag_1": prices[-1],
        "lag_2": prices[-2],
        "lag_3": prices[-3],
        "lag_5": prices[-5],
        "ma_5": np.mean(prices[-5:]),
        "ma_10": np.mean(prices[-10:]),
        "ma_20": np.mean(prices[-20:]),
        "daily_return": (prices[-1] - prices[-2]) / prices[-2]
    }

    return pd.DataFrame([features])


# ======================================================
# FORECAST FUNCTION
# ======================================================

def forecast_prices(model, historical_prices, days=7):

    prices = list(historical_prices)
    predictions = []

    for _ in range(days):

        X = create_features_from_prices(prices)
        pred = model.predict(X)[0]

        pred = round(float(pred), 2)

        predictions.append(pred)
        prices.append(pred)

    return predictions
