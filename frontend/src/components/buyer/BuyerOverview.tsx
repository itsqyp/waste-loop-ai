import buyerData from "../../data/buyerDashboard.json";
import marketplaceData from "../../data/marketplaceListings.json";

interface BuyerOverviewProps {
  onBrowseMarketplace: () => void;
}

const featuredListings = marketplaceData.listings
  .filter((listing) => listing.featured && listing.status === "Available")
  .slice(0, 3);

function BuyerOverview({ onBrowseMarketplace }: BuyerOverviewProps) {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-jet-black p-6 text-white sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium text-porcelain/60">
            BUYER DASHBOARD
          </p>

          <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
            Welcome back, {buyerData.buyer.name}!
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-porcelain/70 sm:text-base">
            Discover quality recycled materials, explore available waste
            listings, and connect with verified traders across Bangladesh.
          </p>

          <button
            onClick={onBrowseMarketplace}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-dusty-olive px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-dusty-olive/80"
          >
            <i className="ri-store-2-line text-lg" />
            Browse Marketplace
            <i className="ri-arrow-right-line" />
          </button>
        </div>

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-28 h-64 w-64 rounded-full border-[30px] border-dusty-olive/20" />
        <i className="ri-recycle-line pointer-events-none absolute bottom-5 right-8 hidden text-[150px] text-white/5 sm:block" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-bold text-jet-black">
            Marketplace Overview
          </h3>
          <p className="mt-1 text-sm text-jet-black/50">
            A quick look at your marketplace activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {buyerData.statistics.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-jet-black/55">
                    {stat.title}
                  </p>
                  <h4 className="mt-3 text-2xl font-bold text-jet-black">
                    {stat.value}
                  </h4>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
                  <i className={`${stat.icon} text-xl`} />
                </div>
              </div>

              <p className="mt-3 text-xs text-jet-black/45">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-jet-black">
              Featured Materials
            </h3>
            <p className="mt-1 text-sm text-jet-black/50">
              Explore selected materials recently published by traders.
            </p>
          </div>

          <button
            onClick={onBrowseMarketplace}
            className="inline-flex items-center gap-1 text-sm font-bold text-dusty-olive transition-colors hover:text-jet-black"
          >
            View all
            <i className="ri-arrow-right-line" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredListings.map((listing) => (
            <article
              key={listing.id}
              className="overflow-hidden rounded-2xl border border-jet-black/5 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              {/* Listing visual */}
              <div className="relative flex h-36 items-center justify-center bg-porcelain">
                <i className="ri-recycle-line text-5xl text-dusty-olive/40" />

                <span className="absolute left-4 top-4 rounded-full bg-dusty-olive px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  Featured
                </span>

                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-jet-black">
                  {listing.quality}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-dusty-olive">
                      {listing.category}
                    </p>
                    <h4 className="mt-1 font-bold text-jet-black">
                      {listing.name}
                    </h4>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-lg font-bold text-jet-black">
                      ৳{listing.pricePerKg}
                    </p>
                    <p className="text-[10px] text-jet-black/45">per kg</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-jet-black/5 pt-4">
                  <div>
                    <p className="text-xs text-jet-black/45">Available</p>
                    <p className="mt-1 text-sm font-semibold text-jet-black">
                      {listing.availableQuantityKg.toLocaleString()} kg
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-jet-black/45">Location</p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-jet-black">
                      <i className="ri-map-pin-line text-dusty-olive" />
                      {listing.location}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-jet-black/5 pt-4">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-jet-black/45">
                      Published by
                    </p>
                    <p className="truncate text-sm font-semibold text-jet-black">
                      {listing.trader.name}
                    </p>
                  </div>

                  <button
                    onClick={onBrowseMarketplace}
                    className="shrink-0 rounded-lg border border-dusty-olive px-3 py-2 text-xs font-bold text-dusty-olive transition-colors hover:bg-dusty-olive hover:text-white"
                  >
                    Explore
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="overflow-hidden rounded-2xl border border-jet-black/5 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-jet-black/5 px-5 py-5 sm:px-6">
          <div>
            <h3 className="font-bold text-jet-black">Recent Activity</h3>
            <p className="mt-1 text-xs text-jet-black/45">
              Your latest offers and purchases.
            </p>
          </div>

          <button className="text-sm font-bold text-dusty-olive hover:text-jet-black">
            View all
            <i className="ri-arrow-right-line ml-1" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="bg-porcelain/70 text-xs uppercase tracking-wide text-jet-black/50">
                <th className="px-6 py-4 font-semibold">Material</th>
                <th className="px-6 py-4 font-semibold">Trader</th>
                <th className="px-6 py-4 font-semibold">Quantity</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-jet-black/5">
              {buyerData.recentActivity.map((activity) => (
                <tr
                  key={activity.id}
                  className="transition-colors hover:bg-porcelain/40"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-jet-black">
                      {activity.material}
                    </p>
                    <p className="mt-1 text-xs text-jet-black/40">
                      {activity.id}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-jet-black/70">
                    {activity.trader}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-jet-black">
                    {activity.quantity}
                  </td>

                  <td className="px-6 py-4 text-sm text-jet-black/60">
                    {new Date(`${activity.date}T00:00:00`).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        activity.status === "Accepted"
                          ? "bg-blue-50 text-blue-700"
                          : activity.status === "Completed"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default BuyerOverview;
