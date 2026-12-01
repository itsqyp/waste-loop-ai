import { useMemo, useState } from "react";

import transportData from "../../../data/transportDashboard.json";

import ShipmentAssignmentModal from "./ShipmentAssignmentModal";
import ShipmentStatusBadge from "./ShipmentStatusBadge";

import type {
  AssignedShipment,
  NewShipment,
  ShipmentAssignment,
  TransportVehicle,
} from "./shipmentTypes";

type PriorityFilter = "All" | "High" | "Normal";

const initialRequests = transportData.newShipments as NewShipment[];

const initialVehicles = transportData.vehicles as TransportVehicle[];

function NewShipments() {
  const [requests, setRequests] = useState<NewShipment[]>(initialRequests);

  const [vehicles, setVehicles] = useState<TransportVehicle[]>(initialVehicles);

  const [assignedShipments, setAssignedShipments] = useState<
    AssignedShipment[]
  >([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("All");

  const [selectedShipment, setSelectedShipment] = useState<NewShipment | null>(
    null,
  );

  const [feedback, setFeedback] = useState("");

  const filteredRequests = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return requests.filter((shipment) => {
      const matchesSearch =
        !search ||
        [
          shipment.id,
          shipment.orderId,
          shipment.batchId,
          shipment.material,
          shipment.category,
          shipment.buyer,
          shipment.pickupLocation,
          shipment.deliveryLocation,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search);

      const matchesPriority =
        priorityFilter === "All" || shipment.priority === priorityFilter;

      return matchesSearch && matchesPriority;
    });
  }, [requests, searchTerm, priorityFilter]);

  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available",
  );

  const eligibleVehicleCount = (quantityKg: number) =>
    availableVehicles.filter((vehicle) => vehicle.capacityKg >= quantityKg)
      .length;

  const totalPendingWeight = requests.reduce(
    (total, shipment) => total + shipment.quantityKg,
    0,
  );

  const highPriorityCount = requests.filter(
    (shipment) => shipment.priority === "High",
  ).length;

  const handleAssign = (assignment: ShipmentAssignment) => {
    if (!selectedShipment) return;

    const vehicle = vehicles.find((item) => item.id === assignment.vehicleId);

    if (
      !vehicle ||
      vehicle.status !== "Available" ||
      vehicle.capacityKg < selectedShipment.quantityKg
    ) {
      setFeedback(
        "Assignment failed. Please select an available vehicle with sufficient capacity.",
      );
      setSelectedShipment(null);
      return;
    }

    const newAssignment: AssignedShipment = {
      ...selectedShipment,
      vehicleId: vehicle.id,
      driver: vehicle.driver,
      pickupDate: assignment.pickupDate,
      pickupSlot: assignment.pickupSlot,
      estimatedDelivery: selectedShipment.requiredDeliveryDate,
      pickupSequence: 1,
      status: "Assigned",
    };

    setAssignedShipments((previous) => [newAssignment, ...previous]);

    setRequests((previous) =>
      previous.filter((shipment) => shipment.id !== selectedShipment.id),
    );

    setVehicles((previous) =>
      previous.map((item) =>
        item.id === vehicle.id ? { ...item, status: "Assigned" } : item,
      ),
    );

    setFeedback(
      `${selectedShipment.id} has been assigned to ${vehicle.vehicleName} (${vehicle.registrationNumber}).`,
    );

    setSelectedShipment(null);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setPriorityFilter("All");
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <section>
        <span className="inline-flex items-center gap-2 rounded-full bg-dusty-olive/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-dusty-olive">
          <i className="ri-inbox-archive-line text-sm" />
          Logistics Management
        </span>

        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-jet-black sm:text-3xl">
              New Shipments
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-jet-black/55">
              Review confirmed buyer orders, check vehicle capacity, and
              schedule transportation from trader warehouses to buyer
              destinations.
            </p>
          </div>

          <span className="text-xs text-jet-black/40">
            <i className="ri-database-2-line mr-1" />
            Demo shipment records
          </span>
        </div>
      </section>

      {/* Feedback */}
      {feedback && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-dusty-olive/20 bg-dusty-olive/10 px-4 py-3"
        >
          <p className="flex items-start gap-2 text-xs leading-5 text-jet-black">
            <i className="ri-checkbox-circle-line mt-0.5 text-base text-dusty-olive" />
            {feedback}
          </p>

          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Dismiss message"
            className="text-jet-black/40 transition hover:text-jet-black"
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs text-jet-black/50">Pending Requests</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <i className="ri-inbox-archive-line text-lg" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-jet-black">
            {requests.length.toString().padStart(2, "0")}
          </p>
          <p className="mt-2 text-[10px] text-jet-black/40">
            Awaiting vehicle assignment
          </p>
        </div>

        <div className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs text-jet-black/50">High Priority</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <i className="ri-alarm-warning-line text-lg" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-jet-black">
            {highPriorityCount.toString().padStart(2, "0")}
          </p>
          <p className="mt-2 text-[10px] text-jet-black/40">
            Requires priority scheduling
          </p>
        </div>

        <div className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs text-jet-black/50">Pending Weight</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <i className="ri-scales-3-line text-lg" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-jet-black">
            {totalPendingWeight.toLocaleString()}
            <span className="ml-1 text-xs font-medium text-jet-black/45">
              kg
            </span>
          </p>
          <p className="mt-2 text-[10px] text-jet-black/40">
            Total material awaiting pickup
          </p>
        </div>

        <div className="rounded-2xl border border-jet-black/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs text-jet-black/50">Available Vehicles</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
              <i className="ri-truck-line text-lg" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-jet-black">
            {availableVehicles.length.toString().padStart(2, "0")}
          </p>
          <p className="mt-2 text-[10px] text-jet-black/40">
            Ready for new assignments
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="rounded-2xl border border-jet-black/10 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-lg text-jet-black/35" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search shipment, batch, buyer, material or location..."
              className="w-full rounded-xl border border-jet-black/10 bg-porcelain/50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-jet-black/35 focus:border-dusty-olive focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "High", "Normal"] as PriorityFilter[]).map((filter) => {
              const isActive = priorityFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setPriorityFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-jet-black text-white"
                      : "border border-jet-black/10 bg-white text-jet-black/55 hover:border-dusty-olive hover:text-dusty-olive"
                  }`}
                >
                  {filter === "All" ? "All Priorities" : `${filter} Priority`}
                </button>
              );
            })}

            {(searchTerm || priorityFilter !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto text-xs font-semibold text-dusty-olive transition hover:text-jet-black"
              >
                <i className="ri-refresh-line mr-1" />
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Request List */}
      <section className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-jet-black/5 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-base font-bold text-jet-black">
              Shipment Requests
            </h3>
            <p className="mt-1 text-xs text-jet-black/45">
              {filteredRequests.length} of {requests.length} pending requests
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-porcelain px-3 py-2 text-[10px] font-semibold text-jet-black/55">
            <i className="ri-truck-line text-dusty-olive" />
            Capacity checked before assignment
          </span>
        </div>

        {filteredRequests.length > 0 ? (
          <div className="divide-y divide-jet-black/5">
            {filteredRequests.map((shipment) => {
              const eligibleCount = eligibleVehicleCount(shipment.quantityKg);

              return (
                <article
                  key={shipment.id}
                  className="p-5 transition hover:bg-porcelain/30 sm:p-6"
                >
                  {/* Shipment Top Row */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-bold text-jet-black">
                          {shipment.id}
                        </p>

                        <ShipmentStatusBadge status={shipment.status} />

                        <span
                          className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${
                            shipment.priority === "High"
                              ? "bg-red-100 text-red-600"
                              : "bg-jet-black/5 text-jet-black/55"
                          }`}
                        >
                          {shipment.priority} Priority
                        </span>
                      </div>

                      <h4 className="mt-3 text-base font-bold text-jet-black">
                        {shipment.material}
                      </h4>

                      <p className="mt-1 text-xs text-jet-black/45">
                        {shipment.category} · Batch {shipment.batchId}
                      </p>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="text-xl font-bold tabular-nums text-jet-black">
                        {shipment.quantityKg.toLocaleString()}
                        <span className="ml-1 text-xs font-medium text-jet-black/45">
                          kg
                        </span>
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/40">
                        Required delivery:{" "}
                        {formatDate(shipment.requiredDeliveryDate)}
                      </p>
                    </div>
                  </div>

                  {/* Buyer and Order */}
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-porcelain/60 p-3">
                      <p className="text-[10px] text-jet-black/40">Buyer</p>
                      <p className="mt-1 text-xs font-bold text-jet-black">
                        {shipment.buyer}
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/45">
                        Order: {shipment.orderId}
                      </p>
                    </div>

                    <div className="rounded-xl bg-porcelain/60 p-3">
                      <p className="text-[10px] text-jet-black/40">
                        Pickup from trader
                      </p>
                      <p className="mt-1 text-xs font-bold text-jet-black">
                        {shipment.pickupLocation}
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/45">
                        {shipment.pickupContact}
                      </p>
                    </div>

                    <div className="rounded-xl bg-porcelain/60 p-3">
                      <p className="text-[10px] text-jet-black/40">
                        Delivery destination
                      </p>
                      <p className="mt-1 text-xs font-bold text-jet-black">
                        {shipment.deliveryLocation}
                      </p>
                      <p className="mt-1 text-[10px] text-jet-black/45">
                        Buyer receiving location
                      </p>
                    </div>
                  </div>

                  {/* Capacity and Action */}
                  <div className="mt-5 flex flex-col justify-between gap-4 border-t border-jet-black/5 pt-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          eligibleCount > 0
                            ? "bg-dusty-olive/10 text-dusty-olive"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        <i className="ri-truck-line text-lg" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-jet-black">
                          {eligibleCount > 0
                            ? `${eligibleCount} suitable vehicle${eligibleCount === 1 ? "" : "s"} available`
                            : "No suitable vehicle available"}
                        </p>

                        <p className="mt-1 text-[10px] text-jet-black/45">
                          {eligibleCount > 0
                            ? "Based on current availability and load capacity"
                            : "Check vehicle availability or capacity"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={eligibleCount === 0}
                      onClick={() => {
                        setFeedback("");
                        setSelectedShipment(shipment);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-dusty-olive px-5 py-3 text-xs font-semibold text-white transition hover:bg-jet-black disabled:cursor-not-allowed disabled:bg-jet-black/20"
                    >
                      <i className="ri-truck-line text-base" />
                      Assign Vehicle
                      <i className="ri-arrow-right-line" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-porcelain text-jet-black/40">
              <i className="ri-inbox-line text-2xl" />
            </div>

            <h3 className="mt-4 text-base font-bold text-jet-black">
              {requests.length === 0
                ? "All shipment requests assigned"
                : "No matching shipments"}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-jet-black/45">
              {requests.length === 0
                ? "There are no pending shipment requests. New buyer orders will appear here."
                : "Try changing your search term or priority filter."}
            </p>

            {(searchTerm || priorityFilter !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-xs font-semibold text-dusty-olive hover:text-jet-black"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      {/* Assignment Result */}
      {assignedShipments.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-dusty-olive/20 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-jet-black/5 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-jet-black">
                Recently Assigned
              </h3>
              <p className="mt-1 text-xs text-jet-black/45">
                Shipments assigned during this session
              </p>
            </div>

            <span className="rounded-full bg-dusty-olive/10 px-3 py-1 text-[10px] font-semibold text-dusty-olive">
              {assignedShipments.length} Assigned
            </span>
          </div>

          <div className="divide-y divide-jet-black/5">
            {assignedShipments.map((shipment) => {
              const vehicle = vehicles.find(
                (item) => item.id === shipment.vehicleId,
              );

              return (
                <div
                  key={shipment.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-bold text-jet-black">
                        {shipment.id}
                      </p>
                      <ShipmentStatusBadge status={shipment.status} />
                    </div>

                    <p className="mt-1 text-xs text-jet-black/55">
                      {shipment.material} ·{" "}
                      {shipment.quantityKg.toLocaleString()} kg
                    </p>

                    <p className="mt-1 text-[10px] text-jet-black/45">
                      {vehicle?.vehicleName ?? "Vehicle"} · {shipment.driver}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs font-semibold text-jet-black">
                      {formatDate(shipment.pickupDate)}
                    </p>
                    <p className="mt-1 text-[10px] text-jet-black/45">
                      {shipment.pickupSlot}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Assignment Modal */}
      {selectedShipment && (
        <ShipmentAssignmentModal
          key={selectedShipment.id}
          shipment={selectedShipment}
          vehicles={vehicles}
          onClose={() => setSelectedShipment(null)}
          onAssign={handleAssign}
        />
      )}
    </div>
  );
}

export default NewShipments;
