import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

function BloodPressureChart({ data }) {
  const months = data.map((d) => d.month);
  const systolic = data.map((d) => d.blood_pressure.systolic.value);
  const diastolic = data.map((d) => d.blood_pressure.diastolic.value);

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Systolic",
        data: systolic,
        borderColor: "#ff595e",
        fill: false,
        tension: 0.3,
      },
      {
        label: "Diastolic",
        data: diastolic,
        borderColor: "#1982c4",
        fill: false,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Blood Pressure Over Time" },
    },
    scales: {
      y: { beginAtZero: false },
    },
  };

  return (
    <section className="card">
      <h2>Blood Pressure (Jessica Taylor)</h2>
      <Line data={chartData} options={options} />
    </section>
  );
}

export default BloodPressureChart;
