import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Main daily usage chart
const data = {
  labels: ["M", "T", "W", "T", "F", "S", "S"],
  datasets: [
    {
      label: "Productivity",
      data: [2.5, 3, 2.8, 3.2, 2.7, 3.5, 2.9],
      backgroundColor: "#3b82f6",
      stack: "stack1",
      barThickness: 10,
    },
    {
      label: "Communication",
      data: [1.2, 1.5, 1.3, 1.4, 1.6, 1.1, 1.3],
      backgroundColor: "#0ea5e9",
      stack: "stack1",
      barThickness: 10,
    },
    {
      label: "Creativity",
      data: [2.1, 2.3, 2.4, 2.2, 2.5, 2.6, 2.3],
      backgroundColor: "#ec4899",
      stack: "stack1",
      barThickness: 10,
    },
    {
      label: "Others",
      data: [0.6, 0.7, 0.5, 0.8, 0.9, 0.6, 0.7],
      backgroundColor: "#22c55e",
      stack: "stack1",
      barThickness: 10,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index", intersect: false },
  },
  scales: {
    x: {
      stacked: true,
      grid: { display: false },
    },
    y: {
      display: false,
    },
  },
};

// Hourly usage chart
const hourlyData = {
  labels: ["03", "06", "09", "12", "15", "18"],
  datasets: [
    {
      label: "Productivity",
      data: [20, 30, 25, 35, 28, 32],
      backgroundColor: "#3b82f6",
      stack: "stack2",
      barThickness: 10,
    },
    {
      label: "Communication",
      data: [10, 15, 12, 14, 16, 11],
      backgroundColor: "#0ea5e9",
      stack: "stack2",
      barThickness: 10,
    },
    {
      label: "Creativity",
      data: [18, 23, 22, 21, 25, 26],
      backgroundColor: "#ec4899",
      stack: "stack2",
      barThickness: 10,
    },
    {
      label: "Others",
      data: [6, 7, 5, 8, 9, 6],
      backgroundColor: "#22c55e",
      stack: "stack2",
      barThickness: 10,
    },
  ],
};

const hourlyOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index", intersect: false },
  },
  scales: {
    x: {
      stacked: true,
      grid: { display: false },
       categoryPercentage: 0.6, // 👈 Controls space between categories
  barPercentage: 0.8,
    },
    y: {
      display: false,
    },
  },
};

export default function DashboardChart() {
  return (
    <div className="bg-white rounded-lg shadow p-4 w-full max-w-[500px] h-[400px]">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-sm font-semibold text-gray-700">Usage Yesterday, 24 June</h2>
          <p className="text-xl font-bold text-gray-900">7 h 34 min</p>
        </div>
        <div className="flex items-center space-x-1">
          <button className="text-gray-500 text-sm">&lt;</button>
          <button className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded text-xs">Today</button>
          <button className="text-gray-500 text-sm">&gt;</button>
        </div>
      </div>

      {/* Main Chart */}
      <div className="relative h-32">
        <Bar data={data} options={options} />
        <div className="absolute right-0 top-6 text-green-500 text-xs font-medium">Average</div>
        <div className="absolute right-0 top-[52px] w-full border-t border-dashed border-green-500"></div>
      </div>

      {/* Hourly Chart */}
      <div className="relative h-20 mt-4">
        <Bar data={hourlyData} options={hourlyOptions} />
      </div>

      {/* Time Breakdown */}
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-700">
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
          <span>Productivity: <strong>2 h 43 min</strong></span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 bg-sky-500 rounded-full"></span>
          <span>Communication: <strong>1 h 21 min</strong></span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 bg-pink-500 rounded-full"></span>
          <span>Creativity: <strong>2 h 32 min</strong></span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
          <span>Others: <strong>41 min</strong></span>
        </div>
      </div>
    </div>
  );
}
