from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from utils import (
    gold_model,
    silver_model,
    platinum_model,
    load_last_prices,
    forecast_prices
)

app = FastAPI(
    title="Metal Price Prediction API",
    description="Predict Gold, Silver and Platinum prices using ML"
)

# ✅ ADD THIS BLOCK
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    metal: str
    days: int = 7


@app.get("/")
def home():
    return {"message": "Metal Price Prediction API running"}


@app.post("/predict")
def predict_price(request: PredictRequest):

    metal = request.metal.lower()

    if metal == "gold":
        model = gold_model
    elif metal == "silver":
        model = silver_model
    elif metal == "platinum":
        model = platinum_model
    else:
        return {"error": "Invalid metal selected"}

    prices = load_last_prices(metal)

    forecast = forecast_prices(
        model=model,
        historical_prices=prices,
        days=request.days
    )

    return {
        "metal": metal.capitalize(),
        "forecast": forecast
    }
