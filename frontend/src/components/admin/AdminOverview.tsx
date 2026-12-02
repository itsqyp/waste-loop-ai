import adminData from "../../data/adminDashboard.json";

import ImpactStats from "./overview/ImpactStats";
import ImpactChart from "./overview/ImpactChart";
import TransactionSummary from "./overview/TransactionSummary";
import RecentActivity from "./overview/RecentActivity";

import type {
  ImpactStatistic,
  ImpactDataPoint,
  TransactionSummaryData,
  ActivityItem,
} from "./overview/overviewTypes";

function AdminOverview() {
  const statistics = adminData.statistics as ImpactStatistic[];
  const impactData = adminData.impactData as ImpactDataPoint[];
  const transactionSummary =
    adminData.transactionSummary as TransactionSummaryData;
  const recentActivities = adminData.recentActivity as ActivityItem[];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-2xl bg-jet-black p-6 text-white sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
            Platform Administration
          </p>

          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
            Platform Impact Overview
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-white/60">
            Monitor material recovery, environmental impact and transactions
            across the WasteLoopAI platform.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-dusty-olive">
            <i className="ri-shield-check-line text-base" />
            Platform monitoring and management
          </div>
        </div>

        <div className="pointer-events-none absolute -right-8 -top-16 flex h-64 w-64 items-center justify-center rounded-full border border-white/10">
          <div className="flex h-48 w-48 items-center justify-center rounded-full border border-white/10">
            <i className="ri-recycle-line text-7xl text-white/10" />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <ImpactStats statistics={statistics} />

      {/* Charts and transactions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ImpactChart data={impactData} />
        </div>

        <TransactionSummary summary={transactionSummary} />
      </div>

      {/* Recent Activity */}
      <RecentActivity activities={recentActivities} />
    </div>
  );
}

export default AdminOverview;
