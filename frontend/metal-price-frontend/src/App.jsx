import { useState } from "react";
import Predictor from "./components/Predictor";
import PriceChart from "./components/PriceChart";
import PredictionTable from "./components/PredictionTable";

function App() {

  const [predictions, setPredictions] = useState([]);
  const [labels, setLabels] = useState([]);
  const [metal, setMetal] = useState("gold");

  const generateDates = (count) => {
    const dates = [];
    for (let i = 0; i < count; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      dates.push(d.toISOString().split("T")[0]);
    }
    return dates;
  };

  const handlePredictions = (data) => {
    setPredictions(data);
    setLabels(generateDates(data.length));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          Metal Price Prediction Dashboard
        </h1>

        {/* Trend */}
        {predictions.length > 0 && (
          <p className="text-center text-lg font-semibold mb-6">
            Trend:
            {predictions[predictions.length - 1] >
             predictions[0]
              ? " 📈 Increasing"
              : " 📉 Decreasing"}
          </p>
        )}

        {/* Input */}
        <Predictor
          setPredictions={handlePredictions}
          setMetalName={setMetal}
        />

        {/* Chart */}
        <PriceChart
          data={predictions}
          metal={metal}
        />

        {/* Forecast Table */}
        <PredictionTable
          predictions={predictions}
          labels={labels}
          metal={metal}
        />

      </div>

    </div>
  
  );
}

export default App;

