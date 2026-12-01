import traderData from "../../data/traderDashboard.json";

function TraderOverview() {
  const {
    trader,
    statistics,
    incomingLots,
    processingBatches,
    shipments,
    recentActivity,
  } = traderData;

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Verified":
      case "In Transit":
        return "bg-dusty-olive/10 text-dusty-olive";

      case "Awaiting Verification":
      case "Under Inspection":
      case "Ready for Dispatch":
      case "Quality Check":
        return "bg-amber-100 text-amber-700";

      case "Collection Scheduled":
      case "Preparing":
      case "Pending":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-jet-black/5 text-jet-black/60";
    }
  };

  const formatWeight = (weight: number | null) =>
    weight === null ? "Pending" : `${weight.toLocaleString()} kg`;

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-jet-black p-6 text-white shadow-sm sm:p-8">
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-dusty-olive/20 blur-2xl" />
        <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-dusty-olive/10 blur-2xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/75">
              <i className="ri-recycle-line" />
              Trader Workspace
            </span>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Welcome back, {trader.name}!
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/60">
              Manage incoming waste, verify weights, organize processing
              batches, and prepare larger material lots for buyers.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-white/50">
              <i className="ri-map-pin-line text-dusty-olive" />
              {trader.location}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dusty-olive text-xl">
              <i className="ri-scales-3-line" />
            </div>

            <div>
              <p className="text-xs text-white/50">Today's focus</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Verify incoming weights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-jet-black">
              Operations Overview
            </h2>
            <p className="mt-1 text-xs text-jet-black/45">
              A snapshot of your trading operations
            </p>
          </div>

          <span className="hidden text-xs text-jet-black/40 sm:block">
            Sample dashboard data
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-jet-black/55">{stat.title}</p>

                  <h3 className="mt-3 text-2xl font-bold text-jet-black">
                    {stat.value}
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
                  <i className={`${stat.icon} text-xl`} />
                </div>
              </div>

              <p className="mt-3 text-xs text-jet-black/45">
                {stat.description}
              </p>

              <div className="mt-4 border-t border-jet-black/5 pt-3">
                <p className="text-xs font-medium text-dusty-olive">
                  <i className="ri-arrow-up-line mr-1" />
                  {stat.trend}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Incoming Lots */}
      <section className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-jet-black/5 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-jet-black">
              Incoming Waste Lots
            </h2>
            <p className="mt-1 text-xs text-jet-black/45">
              Recent materials received from sellers
            </p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-jet-black/10 px-3 py-2 text-xs font-semibold text-jet-black transition hover:border-dusty-olive hover:text-dusty-olive"
          >
            View All Lots
            <i className="ri-arrow-right-line" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead>
              <tr className="bg-porcelain/70 text-[11px] uppercase tracking-wider text-jet-black/45">
                <th className="px-6 py-4 font-semibold">Lot / Seller</th>
                <th className="px-4 py-4 font-semibold">Material</th>
                <th className="px-4 py-4 font-semibold">Submitted</th>
                <th className="px-4 py-4 font-semibold">Measured</th>
                <th className="px-4 py-4 font-semibold">Verified</th>
                <th className="px-4 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-jet-black/5">
              {incomingLots.map((lot) => (
                <tr key={lot.id} className="transition hover:bg-porcelain/40">
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-jet-black">{lot.id}</p>
                    <p className="mt-1 text-xs text-jet-black/55">
                      {lot.seller}
                    </p>
                    <p className="mt-1 text-[11px] text-jet-black/35">
                      {lot.location}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-xs font-semibold text-jet-black">
                      {lot.material}
                    </p>
                    <p className="mt-1 text-[11px] text-jet-black/40">
                      {lot.category}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-xs tabular-nums text-jet-black/65">
                    {formatWeight(lot.sellerSubmittedWeightKg)}
                  </td>

                  <td className="px-4 py-4 text-xs tabular-nums text-jet-black/65">
                    {formatWeight(lot.traderMeasuredWeightKg)}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        lot.verifiedWeightKg === null
                          ? "text-amber-600"
                          : "text-dusty-olive"
                      }`}
                    >
                      {formatWeight(lot.verifiedWeightKg)}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(lot.status)}`}
                    >
                      {lot.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-jet-black/5 px-6 py-3">
          <p className="text-[11px] text-jet-black/40">
            Seller-submitted, trader-measured, and verified weights are recorded
            independently.
          </p>
        </div>
      </section>

      {/* Processing Batches */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-jet-black">
              Processing Batches
            </h2>
            <p className="mt-1 text-xs text-jet-black/45">
              Track sorting, processing, and quality checks
            </p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 text-xs font-semibold text-dusty-olive transition hover:text-jet-black"
          >
            View Batches
            <i className="ri-arrow-right-line" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {processingBatches.map((batch) => (
            <div
              key={batch.id}
              className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-dusty-olive">
                    {batch.id}
                  </p>
                  <h3 className="mt-2 truncate text-sm font-bold text-jet-black">
                    {batch.batchName}
                  </h3>
                  <p className="mt-1 text-xs text-jet-black/45">
                    {batch.material}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(batch.stage)}`}
                >
                  {batch.stage}
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-jet-black/45">
                    Processing progress
                  </p>
                  <p className="mt-1 text-xl font-bold text-jet-black">
                    {batch.progress}%
                  </p>
                </div>

                <p className="text-[11px] text-jet-black/40">
                  {batch.sourceLots} source lots
                </p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-porcelain">
                <div
                  className="h-full rounded-full bg-dusty-olive transition-all"
                  style={{
                    width: `${Math.min(100, Math.max(0, batch.progress))}%`,
                  }}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-jet-black/5 pt-4">
                <div>
                  <p className="text-[10px] text-jet-black/40">Input Weight</p>
                  <p className="mt-1 text-sm font-semibold text-jet-black">
                    {batch.inputWeightKg.toLocaleString()} kg
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-jet-black/40">
                    Processed Output
                  </p>
                  <p className="mt-1 text-sm font-semibold text-dusty-olive">
                    {batch.processedWeightKg.toLocaleString()} kg
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-jet-black/45">
                <i className="ri-calendar-line" />
                Target: {formatDate(batch.targetDate)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shipments */}
      <section className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-jet-black/5 p-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-jet-black">
              Shipment Overview
            </h2>
            <p className="mt-1 text-xs text-jet-black/45">
              Recent buyer orders and delivery preparation
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
            <i className="ri-truck-line text-xl" />
          </div>
        </div>

        <div className="divide-y divide-jet-black/5">
          {shipments.map((shipment) => (
            <div
              key={shipment.id}
              className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center sm:px-6"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-porcelain text-jet-black/60">
                  <i className="ri-box-3-line text-lg" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold text-jet-black">
                    {shipment.id} · {shipment.material}
                  </p>
                  <p className="mt-1 text-xs text-jet-black/50">
                    Buyer: {shipment.buyer}
                  </p>
                  <p className="mt-1 text-[11px] text-jet-black/40">
                    {shipment.destination} ·{" "}
                    {shipment.quantityKg.toLocaleString()} kg
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(shipment.status)}`}
                >
                  {shipment.status}
                </span>

                <p className="text-[11px] text-jet-black/40">
                  Dispatch: {formatDate(shipment.dispatchDate)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-jet-black">Recent Activity</h2>
          <p className="mt-1 text-xs text-jet-black/45">
            Latest updates from your operations
          </p>
        </div>

        <div className="space-y-6">
          {recentActivity.map((activity, index) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dusty-olive/10 text-dusty-olive">
                  <i className={`${activity.icon} text-lg`} />
                </div>

                {index !== recentActivity.length - 1 && (
                  <div className="mt-2 h-full min-h-5 w-px bg-jet-black/10" />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-1">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="text-sm font-semibold text-jet-black">
                    {activity.title}
                  </h3>

                  <span className="text-[11px] text-jet-black/40">
                    {formatDate(activity.date)} · {activity.time}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-5 text-jet-black/50">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TraderOverview;
