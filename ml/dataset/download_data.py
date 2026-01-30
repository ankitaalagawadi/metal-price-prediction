import yfinance as yf

metals = {
    "gold": "GC=F",
    "silver": "SI=F",
    "platinum": "PL=F"
}

for name, symbol in metals.items():
    df = yf.download(symbol, period="max", interval="1d")
    df.reset_index(inplace=True)
    df.to_csv(f"data/{name}.csv", index=False)
    print(f"{name} data downloaded")
