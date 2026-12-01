import dashboardData from "../../data/sellerDashboard.json";
import EarningsChart from "./charts/EarningsChart";
import WasteDistributionChart from "./charts/WasteDistributionChart";
import ListingPerformanceChart from "./charts/ListingPerformanceChart";

function SellerOverview() {
  const { statistics, listings, offers } = dashboardData;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Welcome back, GreenTex!
          </h2>
          <p className="mt-2 text-sm text-jet-black/55">
            Here's what's happening with your factory today.
          </p>
        </div>

        <button className="flex w-fit items-center gap-2 bg-dusty-olive px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-jet-black">
          <i className="ri-add-line text-lg" />
          Add New Waste
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => (
          <div
            key={stat.id}
            className="border border-jet-black/10 bg-white p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-jet-black/60">
                {stat.title}
              </p>

              <div className="flex h-11 w-11 items-center justify-center bg-dusty-olive/10 text-2xl text-dusty-olive">
                <i className={stat.icon} />
              </div>
            </div>

            <h3 className="mt-5 text-2xl font-bold sm:text-3xl">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-jet-black/45">{stat.description}</p>
          </div>
        ))}
      </section>

      {/* Dashboard Charts */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-jet-black">
            Analytics Overview
          </h2>
          <p className="mt-1 text-sm text-jet-black/50">
            Track your earnings, waste inventory, and listing performance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Monthly Earnings */}
          <div className="xl:col-span-2">
            <EarningsChart />
          </div>

          {/* Waste Distribution */}
          <WasteDistributionChart />

          {/* Listing Performance */}
          <ListingPerformanceChart />
        </div>
      </section>

      {/* Listings */}
      <section className="border border-jet-black/10 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-jet-black/10 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Recent Listings</h3>
            <p className="mt-1 text-xs text-jet-black/50">
              Track your recently listed waste materials.
            </p>
          </div>

          <button className="flex w-fit items-center gap-2 text-sm font-semibold text-dusty-olive hover:text-jet-black">
            View All
            <i className="ri-arrow-right-line" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-porcelain/70 text-xs uppercase tracking-wider text-jet-black/50">
              <tr>
                <th className="px-5 py-4 font-semibold">Lot ID / Material</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Quantity</th>
                <th className="px-5 py-4 font-semibold">Min. Price</th>
                <th className="px-5 py-4 font-semibold">Offers</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-jet-black/10">
              {listings.map((listing) => (
                <tr
                  key={listing.id}
                  className="transition-colors hover:bg-porcelain/50"
                >
                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-dusty-olive">
                      {listing.id}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {listing.material}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm">{listing.category}</td>

                  <td className="px-5 py-4 text-sm font-medium">
                    {listing.quantity}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium">
                    {listing.price}
                  </td>

                  <td className="px-5 py-4 text-sm">{listing.offers}</td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-semibold ${
                        listing.status === "Active"
                          ? "bg-dusty-olive/10 text-dusty-olive"
                          : listing.status === "Pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-jet-black/10 text-jet-black/60"
                      }`}
                    >
                      {listing.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Offers */}
      <section className="border border-jet-black/10 bg-white">
        <div className="border-b border-jet-black/10 p-5">
          <h3 className="text-lg font-bold">Recent Offers</h3>
          <p className="mt-1 text-xs text-jet-black/50">
            Latest proposals from interested buyers.
          </p>
        </div>

        <div className="divide-y divide-jet-black/10">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-porcelain/50 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-dusty-olive/10 text-xl text-dusty-olive">
                  <i className="ri-building-2-line" />
                </div>

                <div>
                  <h4 className="text-sm font-bold">{offer.buyer}</h4>
                  <p className="mt-1 text-xs text-jet-black/55">
                    {offer.material}
                  </p>
                  <p className="mt-1 text-xs text-jet-black/45">
                    {offer.quantity} · {offer.time}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="sm:text-right">
                  <p className="text-xs text-jet-black/50">Offer price</p>
                  <p className="mt-1 text-sm font-bold text-dusty-olive">
                    {offer.offerPrice}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-xs font-semibold ${
                    offer.status === "New"
                      ? "bg-dusty-olive/10 text-dusty-olive"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {offer.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SellerOverview;
