import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip
);

function StatCard({
  title,
  time,
  data,
  color,
  type = "bar",
  height = "200px",
  change,
  compare,
  layout,
}) {
  const isModal = layout === "modal";

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: () => `${compare || time}`,
        },
      },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  // Determine peak index for line chart
  const peakIndex = data.indexOf(Math.max(...data));

  // Final chartData logic
  const chartData =
    type === "bar"
      ? {
          labels: Array(data.length).fill(""),
          datasets: [
            {
              data,
              backgroundColor: data.map((_, i) =>
                isModal && i === data.length - 1 ? "#ffffff" : "#60a5fa"
              ),
              borderRadius: isModal ? 6 : 0,
              barThickness: isModal ? 12 : undefined,
            },
          ],
        }
      : {
          labels: Array(data.length).fill(""),
          datasets: [
            {
              data,
              borderColor: "#ffffff",
              backgroundColor: "transparent",
              borderWidth: 2,
              pointBackgroundColor: data.map((_, i) =>
                i === peakIndex ? "#ffffff" : "transparent"
              ),
              pointBorderColor: data.map((_, i) =>
                i === peakIndex ? "#ffffff" : "transparent"
              ),
              pointRadius: data.map((_, i) => (i === peakIndex ? 4 : 0)),
              tension: 0.4,
              fill: false,
            },
          ],
        };

  return (
    <div
      className={`rounded-xl p-6 w-full shadow-md ${
        isModal ? "max-w-md mx-auto" : ""
      }`}
      style={{ backgroundColor: color }}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-white text-sm font-semibold">{title}</h3>
        <button className="text-white text-xl">⋮</button>
      </div>

      <div className="flex flex-col gap-2 mb-4">
        <p className="text-white text-4xl font-bold">{time}</p>
        {compare && isModal && (
          <div
            className="bg-white text-xs px-2 py-1 rounded shadow self-end"
            style={{ color: type === "bar" ? "#3b82f6" : "#8b5cf6" }}
          >
            {compare}
          </div>
        )}
        {change && !isModal && (
          <span className="text-white text-sm font-medium self-end">{change}</span>
        )}
      </div>

      <div style={{ height }}>
        {type === "bar" ? (
          <Bar data={chartData} options={options} />
        ) : (
          <Line data={chartData} options={options} />
        )}
      </div>
    </div>
  );
}

export default StatCard;
