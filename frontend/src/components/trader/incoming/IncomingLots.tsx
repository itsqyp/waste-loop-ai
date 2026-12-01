import { useMemo, useState } from "react";

import traderData from "../../../data/traderDashboard.json";

import IncomingLotDetailsModal from "./IncomingLotDetailsModal";

import type { IncomingLot } from "./incomingLotTypes";

const initialLots: IncomingLot[] = traderData.incomingLots;

type LotFilter =
  | "All"
  | "Collection Scheduled"
  | "Under Inspection"
  | "Awaiting Verification"
  | "Verified";

const filters: LotFilter[] = [
  "All",
  "Collection Scheduled",
  "Under Inspection",
  "Awaiting Verification",
  "Verified",
];

function IncomingLots() {
  const [lots, setLots] = useState<IncomingLot[]>(initialLots);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<LotFilter>("All");
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  const selectedLot = lots.find((lot) => lot.id === selectedLotId) ?? null;

  const filteredLots = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return lots.filter((lot) => {
      const matchesSearch =
        !search ||
        [lot.id, lot.seller, lot.material, lot.category, lot.location]
          .join(" ")
          .toLowerCase()
          .includes(search);

      const matchesStatus =
        activeFilter === "All" || lot.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [lots, searchTerm, activeFilter]);

  const updateLot = (lotId: string, updates: Partial<IncomingLot>) => {
    setLots((previousLots) =>
      previousLots.map((lot) =>
        lot.id === lotId ? { ...lot, ...updates } : lot,
      ),
    );
  };

  const handleRecordMeasurement = (lotId: string, weight: number) => {
    const lot = lots.find((item) => item.id === lotId);

    if (!lot) return;

    updateLot(lotId, {
      traderMeasuredWeightKg: weight,
      status:
        lot.status === "Collection Scheduled" ? "Under Inspection" : lot.status,
    });

    setFeedback(
      `Measured weight recorded for lot ${lotId}: ${weight.toLocaleString()} kg.`,
    );
  };

  const handleVerifyWeight = (lotId: string, weight: number) => {
    updateLot(lotId, {
      verifiedWeightKg: weight,
      status: "Verified",
    });

    setFeedback(
      `Lot ${lotId} has been verified. Final accepted weight: ${weight.toLocaleString()} kg.`,
    );
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Verified":
        return "bg-dusty-olive/10 text-dusty-olive";

      case "Awaiting Verification":
      case "Under Inspection":
        return "bg-amber-100 text-amber-700";

      case "Collection Scheduled":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-jet-black/5 text-jet-black/60";
    }
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const verifiedCount = lots.filter((lot) => lot.status === "Verified").length;

  const awaitingCount = lots.filter(
    (lot) => lot.status === "Awaiting Verification",
  ).length;

  const inspectionCount = lots.filter(
    (lot) => lot.status === "Under Inspection",
  ).length;

  const scheduledCount = lots.filter(
    (lot) => lot.status === "Collection Scheduled",
  ).length;

  return (
    <section className="space-y-7">
      {/* Page Heading */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-dusty-olive/10 px-3 py-1.5 text-xs font-semibold text-dusty-olive">
          <i className="ri-inbox-archive-line" />
          Trader Operations
        </span>

        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-jet-black sm:text-3xl">
              Incoming Waste Lots
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-jet-black/55">
              Review seller submissions, record received weights, and verify
              accepted material quantities before processing.
            </p>
          </div>

          <span className="text-xs text-jet-black/40">
            Demo data · Changes are temporary
          </span>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-dusty-olive/20 bg-dusty-olive/10 px-4 py-3"
        >
          <p className="flex items-start gap-2 text-sm text-jet-black">
            <i className="ri-checkbox-circle-line mt-0.5 text-lg text-dusty-olive" />
            {feedback}
          </p>

          <button
            type="button"
            onClick={() => setFeedback("")}
            className="text-jet-black/45 hover:text-jet-black"
            aria-label="Dismiss message"
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Total Lots",
            value: lots.length,
            icon: "ri-inbox-archive-line",
            color: "bg-jet-black/5 text-jet-black",
          },
          {
            label: "Collection Scheduled",
            value: scheduledCount,
            icon: "ri-calendar-check-line",
            color: "bg-blue-100 text-blue-700",
          },
          {
            label: "Awaiting Verification",
            value: awaitingCount + inspectionCount,
            icon: "ri-scales-3-line",
            color: "bg-amber-100 text-amber-700",
          },
          {
            label: "Verified Lots",
            value: verifiedCount,
            icon: "ri-checkbox-circle-line",
            color: "bg-dusty-olive/10 text-dusty-olive",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-jet-black/10 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-jet-black/50">{item.label}</p>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.color}`}
              >
                <i className={`${item.icon} text-lg`} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-bold text-jet-black">
              {item.value.toString().padStart(2, "0")}
            </p>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-jet-black/10 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-lg text-jet-black/35" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by lot ID, seller, material or location..."
              className="w-full rounded-xl border border-jet-black/10 bg-porcelain/50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-jet-black/35 focus:border-dusty-olive focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-jet-black text-white"
                      : "border border-jet-black/10 bg-white text-jet-black/55 hover:border-dusty-olive hover:text-dusty-olive"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lots Table */}
      <div className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-jet-black/5 px-5 py-5 sm:px-6">
          <div>
            <h3 className="text-base font-bold text-jet-black">Lot Records</h3>
            <p className="mt-1 text-xs text-jet-black/45">
              {filteredLots.length} of {lots.length} lots displayed
            </p>
          </div>

          <span className="rounded-lg bg-porcelain px-3 py-2 text-xs font-medium text-jet-black/55">
            <i className="ri-file-list-3-line mr-1" />
            {filteredLots.length} records
          </span>
        </div>

        {filteredLots.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left">
              <thead>
                <tr className="bg-porcelain/70 text-[10px] uppercase tracking-wider text-jet-black/45">
                  <th className="px-6 py-4 font-semibold">Lot / Seller</th>
                  <th className="px-4 py-4 font-semibold">Material</th>
                  <th className="px-4 py-4 font-semibold">Received Date</th>
                  <th className="px-4 py-4 font-semibold">Submitted</th>
                  <th className="px-4 py-4 font-semibold">Measured</th>
                  <th className="px-4 py-4 font-semibold">Verified</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-jet-black/5">
                {filteredLots.map((lot) => (
                  <tr key={lot.id} className="transition hover:bg-porcelain/40">
                    <td className="px-6 py-4">
                      <p className="text-xs font-bold text-jet-black">
                        {lot.id}
                      </p>
                      <p className="mt-1 text-xs text-jet-black/55">
                        {lot.seller}
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/40">
                        {lot.location}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-semibold text-jet-black">
                        {lot.material}
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/40">
                        {lot.category}
                      </p>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap text-xs text-jet-black/65">
                      {formatDate(lot.receivedDate)}
                    </td>

                    <td className="px-4 py-4 text-xs tabular-nums text-jet-black/65">
                      {lot.sellerSubmittedWeightKg.toLocaleString()} kg
                    </td>

                    <td className="px-4 py-4 text-xs tabular-nums text-jet-black/65">
                      {lot.traderMeasuredWeightKg === null
                        ? "Pending"
                        : `${lot.traderMeasuredWeightKg.toLocaleString()} kg`}
                    </td>

                    <td className="px-4 py-4 text-xs font-semibold tabular-nums">
                      {lot.verifiedWeightKg === null ? (
                        <span className="text-amber-600">Pending</span>
                      ) : (
                        <span className="text-dusty-olive">
                          {lot.verifiedWeightKg.toLocaleString()} kg
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(lot.status)}`}
                      >
                        {lot.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLotId(lot.id);
                          setFeedback("");
                        }}
                        className="inline-flex items-center gap-2 rounded-lg border border-jet-black/10 px-3 py-2 text-xs font-semibold text-jet-black transition hover:border-dusty-olive hover:text-dusty-olive"
                      >
                        <i className="ri-eye-line" />
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-porcelain text-jet-black/40">
              <i className="ri-inbox-line text-2xl" />
            </div>

            <h3 className="mt-4 text-base font-bold text-jet-black">
              No lots found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-jet-black/45">
              No incoming lots match your current search or status filter. Try
              another search or select a different status.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveFilter("All");
              }}
              className="mt-4 text-sm font-semibold text-dusty-olive hover:text-jet-black"
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedLot && (
        <IncomingLotDetailsModal
          key={selectedLot.id}
          lot={selectedLot}
          onClose={() => setSelectedLotId(null)}
          onRecordMeasurement={handleRecordMeasurement}
          onVerifyWeight={handleVerifyWeight}
        />
      )}
    </section>
  );
}

export default IncomingLots;
