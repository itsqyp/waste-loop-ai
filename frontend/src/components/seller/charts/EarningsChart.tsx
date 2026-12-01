import { Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import analyticsData from "../../../data/sellerAnalytics.json";
import "./chartConfig";

const earningsData: ChartData<"line"> = {
  labels: analyticsData.monthlyEarnings.map((item) => item.month),
  datasets: [
    {
      label: "Earnings",
      data: analyticsData.monthlyEarnings.map((item) => item.amount),
      borderColor: "#688b58",
      backgroundColor: "rgba(104, 139, 88, 0.12)",
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: "#688b58",
      pointBorderColor: "#ffffff",
      pointBorderWidth: 2,
    },
  ],
};

const earningsOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label: (context) => `৳${Number(context.raw).toLocaleString("en-BD")}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value) => `৳${Number(value) / 1000}k`,
      },
      grid: {
        color: "rgba(22, 37, 33, 0.08)",
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
};

function EarningsChart() {
  return (
    <section className="border border-jet-black/10 bg-white p-5">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-jet-black">
          Monthly Earnings
        </h2>
        <p className="mt-1 text-sm text-jet-black/50">
          Your earnings trend over the last six months
        </p>
      </div>

      <div className="h-[280px] w-full">
        <Line data={earningsData} options={earningsOptions} />
      </div>
    </section>
  );
}

export default EarningsChart;
