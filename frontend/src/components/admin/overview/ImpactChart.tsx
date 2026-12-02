import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  type ChartData,
  type ChartOptions,
} from "chart.js";

import { Line } from "react-chartjs-2";
import type { ImpactDataPoint } from "./overviewTypes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

interface ImpactChartProps {
  data: ImpactDataPoint[];
}

function ImpactChart({ data }: ImpactChartProps) {
  const chartData: ChartData<"line"> = {
    labels: data.map((item) => item.month),
    datasets: [
      {
        label: "Reused / Recycled Material",
        data: data.map((item) => item.recycledKg),
        borderColor: "#688b58",
        backgroundColor: "rgba(104, 139, 88, 0.12)",
        pointBackgroundColor: "#688b58",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
        yAxisID: "y",
      },
      {
        label: "Estimated CO₂ Savings",
        data: data.map((item) => item.co2SavedKg),
        borderColor: "#3b82a0",
        backgroundColor: "rgba(59, 130, 160, 0.08)",
        pointBackgroundColor: "#3b82a0",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
        tension: 0.4,
        fill: false,
        yAxisID: "y1",
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
          padding: 20,
          color: "#162521",
          font: {
            family: "Varela Round",
            size: 11,
          },
        },
      },
      tooltip: {
        backgroundColor: "#162521",
        padding: 12,
        titleFont: {
          family: "Varela Round",
        },
        bodyFont: {
          family: "Varela Round",
        },
        callbacks: {
          label: (context) =>
            `${context.dataset.label}: ${Number(context.parsed.y).toLocaleString()} kg`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#16252180",
          font: {
            family: "Varela Round",
          },
        },
      },
      y: {
        type: "linear",
        position: "left",
        beginAtZero: true,
        title: {
          display: true,
          text: "Material recovered (kg)",
          color: "#688b58",
          font: {
            family: "Varela Round",
            size: 10,
          },
        },
        grid: {
          color: "rgba(22, 37, 33, 0.06)",
        },
        ticks: {
          color: "#688b58",
          callback: (value) => `${Number(value).toLocaleString()}`,
        },
      },
      y1: {
        type: "linear",
        position: "right",
        beginAtZero: true,
        title: {
          display: true,
          text: "Estimated CO₂ savings (kg)",
          color: "#3b82a0",
          font: {
            family: "Varela Round",
            size: 10,
          },
        },
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: "#3b82a0",
          callback: (value) => `${Number(value).toLocaleString()}`,
        },
      },
    },
  };

  return (
    <section className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-jet-black">
            Environmental Impact
          </h3>
          <p className="mt-1 text-xs text-jet-black/45">
            Monthly material recovery and estimated emissions savings
          </p>
        </div>

        <span className="rounded-lg bg-porcelain px-3 py-2 text-xs font-semibold text-jet-black/60">
          Last 6 months
        </span>
      </div>

      <div className="relative h-80 w-full">
        <Line data={chartData} options={options} />
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-jet-black/40">
        CO₂ savings are estimates based on assumed environmental conversion
        factors. They should not be interpreted as independently verified
        emissions reductions.
      </p>
    </section>
  );
}

export default ImpactChart;
