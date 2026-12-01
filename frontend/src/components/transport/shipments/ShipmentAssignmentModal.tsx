import { useState } from "react";

import type {
  NewShipment,
  ShipmentAssignment,
  TransportVehicle,
} from "./shipmentTypes";

interface ShipmentAssignmentModalProps {
  shipment: NewShipment;
  vehicles: TransportVehicle[];
  onClose: () => void;
  onAssign: (assignment: ShipmentAssignment) => void;
}

const pickupSlots = [
  "08:00 AM - 10:00 AM",
  "09:00 AM - 11:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "01:00 PM - 03:00 PM",
  "02:00 PM - 04:00 PM",
  "03:00 PM - 05:00 PM",
];

function ShipmentAssignmentModal({
  shipment,
  vehicles,
  onClose,
  onAssign,
}: ShipmentAssignmentModalProps) {
  const eligibleVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.status === "Available" &&
      vehicle.capacityKg >= shipment.quantityKg,
  );

  const [vehicleId, setVehicleId] = useState(eligibleVehicles[0]?.id ?? "");

  const [pickupDate, setPickupDate] = useState(shipment.requiredDeliveryDate);

  const [pickupSlot, setPickupSlot] = useState(pickupSlots[1]);

  const [error, setError] = useState("");

  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === vehicleId);

  const hasEnoughCapacity =
    selectedVehicle !== undefined &&
    selectedVehicle.capacityKg >= shipment.quantityKg;

  const remainingCapacity = selectedVehicle
    ? selectedVehicle.capacityKg - shipment.quantityKg
    : 0;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedVehicle) {
      setError("Please select an available vehicle.");
      return;
    }

    if (!hasEnoughCapacity) {
      setError("The selected vehicle does not have enough capacity.");
      return;
    }

    if (!pickupDate) {
      setError("Please select a pickup date.");
      return;
    }

    if (!pickupSlot) {
      setError("Please select a pickup time slot.");
      return;
    }

    onAssign({
      vehicleId,
      pickupDate,
      pickupSlot,
    });
  };

  const availableCount = eligibleVehicles.length;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-jet-black/50 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="assignment-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-jet-black/5 px-6 py-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-dusty-olive/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-dusty-olive">
              <i className="ri-truck-line" />
              Vehicle Assignment
            </span>

            <h2
              id="assignment-modal-title"
              className="mt-3 text-xl font-bold text-jet-black"
            >
              Assign Shipment
            </h2>

            <p className="mt-1 text-xs text-jet-black/45">
              {shipment.id} · Order {shipment.orderId}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-jet-black/45 transition hover:bg-porcelain hover:text-jet-black"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 p-6">
            {/* Shipment Summary */}
            <section className="rounded-xl border border-jet-black/10 bg-porcelain/50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-jet-black">
                    {shipment.material}
                  </p>
                  <p className="mt-1 text-[10px] text-jet-black/45">
                    {shipment.batchId} · {shipment.category}
                  </p>
                </div>

                <span className="rounded-full bg-dusty-olive/10 px-3 py-1 text-xs font-bold text-dusty-olive">
                  {shipment.quantityKg.toLocaleString()} kg
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] text-jet-black/40">
                    Pickup location
                  </p>
                  <p className="mt-1 text-xs font-semibold text-jet-black">
                    {shipment.pickupLocation}
                  </p>
                  <p className="mt-1 text-[10px] text-jet-black/45">
                    {shipment.pickupContact}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-jet-black/40">
                    Delivery destination
                  </p>
                  <p className="mt-1 text-xs font-semibold text-jet-black">
                    {shipment.deliveryLocation}
                  </p>
                  <p className="mt-1 text-[10px] text-jet-black/45">
                    Buyer: {shipment.buyer}
                  </p>
                </div>
              </div>
            </section>

            {/* Vehicle Selection */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-jet-black">
                    Select a Vehicle
                  </h3>
                  <p className="mt-1 text-xs text-jet-black/45">
                    Vehicle must be available and meet the shipment capacity.
                  </p>
                </div>

                <span className="rounded-full bg-dusty-olive/10 px-2.5 py-1 text-[10px] font-semibold text-dusty-olive">
                  {availableCount} eligible
                </span>
              </div>

              {eligibleVehicles.length > 0 ? (
                <div className="space-y-2">
                  {eligibleVehicles.map((vehicle) => {
                    const isSelected = vehicleId === vehicle.id;

                    return (
                      <button
                        key={vehicle.id}
                        type="button"
                        onClick={() => {
                          setVehicleId(vehicle.id);
                          setError("");
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? "border-dusty-olive bg-dusty-olive/5 ring-1 ring-dusty-olive"
                            : "border-jet-black/10 hover:border-dusty-olive/50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              isSelected
                                ? "bg-dusty-olive text-white"
                                : "bg-porcelain text-jet-black/55"
                            }`}
                          >
                            <i className="ri-truck-line text-lg" />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-jet-black">
                              {vehicle.vehicleName}
                            </p>
                            <p className="mt-1 truncate text-[10px] text-jet-black/45">
                              {vehicle.registrationNumber} · {vehicle.driver}
                            </p>
                            <p className="mt-1 text-[10px] text-jet-black/50">
                              Capacity: {vehicle.capacityKg.toLocaleString()} kg
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <i
                            className={`${
                              isSelected
                                ? "ri-radio-button-line text-dusty-olive"
                                : "ri-circle-line text-jet-black/25"
                            } text-xl`}
                          />
                          <p className="mt-1 text-[9px] text-jet-black/40">
                            {(
                              vehicle.capacityKg - shipment.quantityKg
                            ).toLocaleString()}{" "}
                            kg free
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-center">
                  <i className="ri-alert-line text-2xl text-amber-600" />
                  <p className="mt-2 text-sm font-bold text-amber-800">
                    No suitable vehicle available
                  </p>
                  <p className="mt-1 text-xs leading-5 text-amber-700">
                    There are currently no available vehicles with enough
                    capacity for this {shipment.quantityKg.toLocaleString()} kg
                    shipment.
                  </p>
                </div>
              )}
            </section>

            {/* Selected Vehicle Capacity */}
            {selectedVehicle && (
              <section className="rounded-xl bg-porcelain/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-jet-black">
                      Capacity Check
                    </p>
                    <p className="mt-1 text-[10px] text-jet-black/45">
                      {selectedVehicle.vehicleName}
                    </p>
                  </div>

                  <span className="text-xs font-bold text-dusty-olive">
                    <i className="ri-checkbox-circle-fill mr-1" />
                    Capacity OK
                  </span>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex justify-between text-[10px] text-jet-black/55">
                    <span>Shipment load</span>
                    <span>
                      {shipment.quantityKg.toLocaleString()} /{" "}
                      {selectedVehicle.capacityKg.toLocaleString()} kg
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-dusty-olive"
                      style={{
                        width: `${
                          (shipment.quantityKg / selectedVehicle.capacityKg) *
                          100
                        }%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-jet-black/45">
                    Remaining capacity: {remainingCapacity.toLocaleString()} kg
                  </p>
                </div>

                <div className="mt-4 border-t border-jet-black/10 pt-3">
                  <p className="text-[10px] text-jet-black/45">
                    Assigned driver
                  </p>
                  <p className="mt-1 text-xs font-semibold text-jet-black">
                    <i className="ri-user-line mr-1 text-dusty-olive" />
                    {selectedVehicle.driver}
                  </p>
                  {selectedVehicle.driverPhone && (
                    <p className="mt-1 text-[10px] text-jet-black/45">
                      {selectedVehicle.driverPhone}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Pickup Schedule */}
            <section>
              <h3 className="text-sm font-bold text-jet-black">
                Pickup Schedule
              </h3>
              <p className="mt-1 text-xs text-jet-black/45">
                Choose when the assigned vehicle should collect the batch.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="mb-2 block text-xs font-semibold text-jet-black/65"
                  >
                    Pickup Date
                  </label>

                  <input
                    id="pickup-date"
                    type="date"
                    value={pickupDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(event) => setPickupDate(event.target.value)}
                    className="w-full rounded-xl border border-jet-black/10 bg-white px-3 py-3 text-xs text-jet-black outline-none transition focus:border-dusty-olive"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="pickup-slot"
                    className="mb-2 block text-xs font-semibold text-jet-black/65"
                  >
                    Pickup Time Slot
                  </label>

                  <select
                    id="pickup-slot"
                    value={pickupSlot}
                    onChange={(event) => setPickupSlot(event.target.value)}
                    className="w-full rounded-xl border border-jet-black/10 bg-white px-3 py-3 text-xs text-jet-black outline-none transition focus:border-dusty-olive"
                    required
                  >
                    {pickupSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="mt-2 text-[10px] text-jet-black/40">
                Required delivery date:{" "}
                {new Date(
                  `${shipment.requiredDeliveryDate}T00:00:00`,
                ).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </section>

            {/* Error */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600"
              >
                <i className="ri-error-warning-line mr-1" />
                {error}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-jet-black/5 bg-porcelain/40 px-6 py-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-jet-black/10 bg-white px-5 py-3 text-xs font-semibold text-jet-black/65 transition hover:bg-porcelain"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!selectedVehicle || !hasEnoughCapacity}
              className="rounded-xl bg-dusty-olive px-5 py-3 text-xs font-semibold text-white transition hover:bg-jet-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              <i className="ri-truck-line mr-2" />
              Confirm Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ShipmentAssignmentModal;
