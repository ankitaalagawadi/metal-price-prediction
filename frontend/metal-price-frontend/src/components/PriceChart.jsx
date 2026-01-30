import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

// 🎨 Metal colors
const colors = {
  gold: "#facc15",
  silver: "#9ca3af",
  platinum: "#38bdf8"
};

const PriceChart = ({ data, metal }) => {

  if (!data || data.length === 0) return null;

  // generate future dates
  const labels = data.map((_, index) => {
    const d = new Date();
    d.setDate(d.getDate() + index + 1);
    return d.toISOString().split("T")[0];
  });

  return (
    <div className="flex justify-center mt-6">

      {/* small centered chart */}
      <div className="w-full max-w-xl bg-white p-4 rounded-lg shadow">

        <Line
          height={260}
          data={{
            labels,
            datasets: [
              {
                label: "Predicted Price",
                data,
                borderColor: colors[metal],
                backgroundColor: colors[metal],
                borderWidth: 2,
                tension: 0.4,
                fill: false
              }
            ]
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: {
                beginAtZero: false
              }
            }
          }}
        />

      </div>
    </div>
  );
};

export default PriceChart;
