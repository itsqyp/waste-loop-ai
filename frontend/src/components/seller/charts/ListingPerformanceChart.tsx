import { Bar } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import analyticsData from "../../../data/sellerAnalytics.json";
import "./chartConfig";

const listingPerformanceData: ChartData<"bar"> = {
  labels: analyticsData.listingPerformance.map((item) => item.status),
  datasets: [
    {
      label: "Number of Listings",
      data: analyticsData.listingPerformance.map((item) => item.count),
      backgroundColor: ["#688b58", "#b5c6a6", "#162521", "#d5dfcc"],
      borderRadius: 0,
      barThickness: 38,
    },
  ],
};

const listingPerformanceOptions: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label: (context) => ` ${context.parsed.y} listings`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        precision: 0,
        stepSize: 2,
        color: "#162521",
      },
      grid: {
        color: "rgba(22, 37, 33, 0.08)",
      },
    },
    x: {
      ticks: {
        color: "#162521",
        font: {
          family: "Varela Round",
          size: 11,
        },
      },
      grid: {
        display: false,
      },
    },
  },
};

function ListingPerformanceChart() {
  return (
    <section className="border border-jet-black/10 bg-white p-5">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-jet-black">
          Listing Performance
        </h2>
        <p className="mt-1 text-sm text-jet-black/50">
          Overview of your listing statuses
        </p>
      </div>

      <div className="h-[300px] w-full">
        <Bar
          data={listingPerformanceData}
          options={listingPerformanceOptions}
        />
      </div>
    </section>
  );
}

export default ListingPerformanceChart;
