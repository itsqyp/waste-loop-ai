import { useMemo, useState } from "react";
import adminData from "../../../data/adminDashboard.json";

import type { PendingListing, ReviewStatus } from "./reviewTypes";
import ReviewStatusBadge from "./ReviewStatusBadge";
import ListingReviewDetails from "./ListingReviewDetails";

type ListingFilter = "All" | ReviewStatus;

const initialListings = adminData.pendingListings as PendingListing[];

function ListingReview() {
  const [listings, setListings] = useState<PendingListing[]>(initialListings);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<ListingFilter>("All");
  const [selectedListingId, setSelectedListingId] = useState<string | null>(
    null,
  );
  const [feedback, setFeedback] = useState("");

  const filteredListings = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return listings.filter((listing) => {
      const matchesSearch = [
        listing.id,
        listing.title,
        listing.trader,
        listing.category,
        listing.location,
      ].some((value) => value.toLowerCase().includes(search));

      const matchesStatus =
        statusFilter === "All" || listing.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [listings, searchTerm, statusFilter]);

  const selectedListing =
    listings.find((listing) => listing.id === selectedListingId) ?? null;

  const pendingCount = listings.filter(
    (listing) => listing.status === "Pending",
  ).length;

  const approvedCount = listings.filter(
    (listing) => listing.status === "Approved",
  ).length;

  const rejectedCount = listings.filter(
    (listing) => listing.status === "Rejected",
  ).length;

  const updateListingStatus = (id: string, status: ReviewStatus) => {
    setListings((current) =>
      current.map((listing) =>
        listing.id === id ? { ...listing, status } : listing,
      ),
    );

    setFeedback(
      status === "Approved"
        ? `${id} has been approved.`
        : `${id} has been rejected.`,
    );

    setSelectedListingId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <section>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-dusty-olive">
            Marketplace moderation
          </p>
          <h2 className="mt-1 text-2xl font-bold text-jet-black">
            Listing Review
          </h2>
          <p className="mt-2 text-sm text-jet-black/50">
            Inspect submitted materials and ensure listing information is
            accurate.
          </p>
        </div>
      </section>

      {feedback && (
        <div className="flex items-center justify-between rounded-xl border border-dusty-olive/20 bg-dusty-olive/10 px-4 py-3">
          <p className="text-sm font-semibold text-dusty-olive">
            <i className="ri-checkbox-circle-line mr-2" />
            {feedback}
          </p>
          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Dismiss message"
          >
            <i className="ri-close-line text-lg text-dusty-olive" />
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Pending Review",
            value: pendingCount,
            icon: "ri-time-line",
            color: "text-amber-700",
            background: "bg-amber-50",
          },
          {
            label: "Approved",
            value: approvedCount,
            icon: "ri-checkbox-circle-line",
            color: "text-green-700",
            background: "bg-green-50",
          },
          {
            label: "Rejected",
            value: rejectedCount,
            icon: "ri-close-circle-line",
            color: "text-red-700",
            background: "bg-red-50",
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-jet-black/50">{item.label}</p>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.background} ${item.color}`}
              >
                <i className={`${item.icon} text-xl`} />
              </div>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-jet-black">
              {item.value}
            </h3>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-bold text-jet-black">Submitted Listings</h3>
            <p className="mt-1 text-xs text-jet-black/45">
              {filteredListings.length} listing(s) found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-jet-black/35" />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search listings..."
                className="w-full rounded-xl border border-jet-black/10 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-dusty-olive sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as ListingFilter)
              }
              className="rounded-xl border border-jet-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-dusty-olive"
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-jet-black/5 text-[11px] uppercase tracking-wider text-jet-black/40">
                <th className="px-4 py-3 font-bold">Listing</th>
                <th className="px-4 py-3 font-bold">Trader</th>
                <th className="px-4 py-3 font-bold">Quantity</th>
                <th className="px-4 py-3 font-bold">Price / kg</th>
                <th className="px-4 py-3 font-bold">Submitted</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-jet-black/5">
              {filteredListings.map((listing) => (
                <tr
                  key={listing.id}
                  className="transition hover:bg-porcelain/50"
                >
                  <td className="px-4 py-4">
                    <p className="text-sm font-bold text-jet-black">
                      {listing.title}
                    </p>
                    <p className="mt-1 text-xs text-jet-black/40">
                      {listing.id} · {listing.category}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-sm text-jet-black/65">
                    {listing.trader}
                  </td>

                  <td className="px-4 py-4 text-sm font-semibold text-jet-black">
                    {listing.quantityKg.toLocaleString()} kg
                  </td>

                  <td className="px-4 py-4 text-sm text-jet-black/65">
                    ৳{listing.pricePerKg.toLocaleString()}
                  </td>

                  <td className="px-4 py-4 text-xs text-jet-black/50">
                    {formatDate(listing.submittedDate)}
                  </td>

                  <td className="px-4 py-4">
                    <ReviewStatusBadge status={listing.status} />
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedListingId(listing.id)}
                      className="rounded-lg bg-porcelain px-3 py-2 text-xs font-bold text-jet-black transition hover:bg-dusty-olive/10 hover:text-dusty-olive"
                    >
                      Review <i className="ri-arrow-right-line ml-1" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredListings.length === 0 && (
            <div className="py-12 text-center">
              <i className="ri-file-search-line text-3xl text-jet-black/20" />
              <p className="mt-2 text-sm font-semibold text-jet-black/60">
                No listings found
              </p>
              <p className="mt-1 text-xs text-jet-black/40">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedListing && (
        <ListingReviewDetails
          key={selectedListing.id}
          listing={selectedListing}
          onClose={() => setSelectedListingId(null)}
          onApprove={(id) => updateListingStatus(id, "Approved")}
          onReject={(id) => updateListingStatus(id, "Rejected")}
        />
      )}
    </div>
  );
}

export default ListingReview;
