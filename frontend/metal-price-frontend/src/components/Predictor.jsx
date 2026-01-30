import { useState } from "react";
import API from "../api/api";

const Predictor = ({ setPredictions, setMetalName }) => {

  const [metal, setMetal] = useState("gold");
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    try {
      setLoading(true);

      const res = await API.post("/predict", {
        metal,
        days: Number(days)
      });

      setPredictions(res.data.forecast);
      setMetalName(metal);

    } catch (error) {
      alert("Backend not running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow mb-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* METAL DROPDOWN */}
        <div>
          <label className="block text-xs font-semibold mb-1">
            Select Metal
          </label>

          <select
            value={metal}
            onChange={e => setMetal(e.target.value)}
            className="w-full border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="gold">Gold</option>
            <option value="silver">Silver</option>
            <option value="platinum">Platinum</option>
          </select>
        </div>

        {/* DAYS INPUT */}
        <div>
          <label className="block text-xs font-semibold mb-1">
            Prediction Days
          </label>

          <input
            type="number"
            min="1"
            max="30"
            value={days}
            onChange={e => setDays(e.target.value)}
            className="w-full border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* BUTTON */}
        <div className="flex items-end">
          <button
            onClick={predict}
            className="w-full bg-blue-600 text-white py-1.5 text-sm rounded hover:bg-blue-700 transition"
          >
            {loading ? "Predicting..." : "Predict"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Predictor;
