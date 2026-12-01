import { Doughnut } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import analyticsData from "../../../data/sellerAnalytics.json";
import "./chartConfig";

const wasteDistributionData: ChartData<"doughnut"> = {
  labels: analyticsData.wasteDistribution.map((item) => item.category),
  datasets: [
    {
      label: "Waste Quantity",
      data: analyticsData.wasteDistribution.map((item) => item.quantityKg),
      backgroundColor: ["#688b58", "#8fa77d", "#b5c6a6", "#d5dfcc", "#162521"],
      borderWidth: 2,
      borderColor: "#ffffff",
      hoverOffset: 8,
    },
  ],
};

const wasteDistributionOptions: ChartOptions<"doughnut"> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "65%",
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        pointStyle: "circle",
        padding: 20,
        font: {
          family: "Varela Round",
          size: 12,
        },
        color: "#162521",
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const quantity = Number(context.raw);
          return ` ${context.label}: ${quantity.toLocaleString("en-BD")} kg`;
        },
      },
    },
  },
};

function WasteDistributionChart() {
  return (
    <section className="border border-jet-black/10 bg-white p-5">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-jet-black">
          Waste Distribution
        </h2>
        <p className="mt-1 text-sm text-jet-black/50">
          Available inventory by material category
        </p>
      </div>

      <div className="relative h-[300px] w-full">
        <Doughnut
          data={wasteDistributionData}
          options={wasteDistributionOptions}
        />
      </div>
    </section>
  );
}

export default WasteDistributionChart;
