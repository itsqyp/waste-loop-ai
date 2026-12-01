import { useEffect, useState } from "react";
import type { IncomingLot } from "./incomingLotTypes";

interface IncomingLotDetailsModalProps {
  lot: IncomingLot;
  onClose: () => void;
  onRecordMeasurement: (lotId: string, weight: number) => void;
  onVerifyWeight: (lotId: string, weight: number) => void;
}

function IncomingLotDetailsModal({
  lot,
  onClose,
  onRecordMeasurement,
  onVerifyWeight,
}: IncomingLotDetailsModalProps) {
  const [measuredWeight, setMeasuredWeight] = useState(
    lot.traderMeasuredWeightKg?.toString() ?? "",
  );

  const [verifiedWeight, setVerifiedWeight] = useState(
    lot.verifiedWeightKg?.toString() ?? "",
  );

  const [error, setError] = useState("");

  // Escape key and body scroll management
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const parsedMeasuredWeight = Number(measuredWeight);
  const parsedVerifiedWeight = Number(verifiedWeight);

  const hasMeasuredWeight =
    measuredWeight.trim() !== "" &&
    Number.isFinite(parsedMeasuredWeight) &&
    parsedMeasuredWeight > 0;

  const hasVerifiedWeight =
    verifiedWeight.trim() !== "" &&
    Number.isFinite(parsedVerifiedWeight) &&
    parsedVerifiedWeight > 0;

  const canRecordMeasurement =
    hasMeasuredWeight &&
    parsedMeasuredWeight !== lot.traderMeasuredWeightKg &&
    lot.verifiedWeightKg === null;

  const canVerify =
    hasMeasuredWeight &&
    hasVerifiedWeight &&
    parsedVerifiedWeight <= parsedMeasuredWeight &&
    lot.verifiedWeightKg === null;

  const handleRecordMeasurement = () => {
    if (!hasMeasuredWeight) {
      setError("Enter a valid measured weight greater than zero.");
      return;
    }

    onRecordMeasurement(lot.id, parsedMeasuredWeight);
    setError("");
  };

  const handleVerifyWeight = () => {
    if (!hasMeasuredWeight) {
      setError("Record a valid measured weight first.");
      return;
    }

    if (!hasVerifiedWeight) {
      setError("Enter the final verified weight.");
      return;
    }

    if (parsedVerifiedWeight > parsedMeasuredWeight) {
      setError("Verified weight cannot exceed the trader-measured weight.");
      return;
    }

    onVerifyWeight(lot.id, parsedVerifiedWeight);
    setError("");
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-jet-black/55 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-jet-black/10 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold text-dusty-olive">
              Incoming Lot · {lot.id}
            </p>

            <h2 className="mt-2 text-xl font-bold text-jet-black">
              {lot.material}
            </h2>

            <p className="mt-1 text-sm text-jet-black/50">
              Submitted by {lot.seller}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-jet-black/50 transition hover:bg-porcelain hover:text-jet-black"
            aria-label="Close modal"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Lot Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-xs text-jet-black/45">Seller</p>
              <p className="mt-1 text-sm font-semibold text-jet-black">
                {lot.seller}
              </p>
            </div>

            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-xs text-jet-black/45">Material Category</p>
              <p className="mt-1 text-sm font-semibold text-jet-black">
                {lot.category}
              </p>
            </div>

            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-xs text-jet-black/45">Collection Location</p>
              <p className="mt-1 text-sm font-semibold text-jet-black">
                {lot.location}
              </p>
            </div>

            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-xs text-jet-black/45">Received Date</p>
              <p className="mt-1 text-sm font-semibold text-jet-black">
                {formatDate(lot.receivedDate)}
              </p>
            </div>
          </div>

          {/* Weight Verification */}
          <div>
            <div className="mb-4">
              <h3 className="text-base font-bold text-jet-black">
                Weight Verification
              </h3>

              <p className="mt-1 text-xs leading-5 text-jet-black/50">
                Record the scale measurement first, then confirm the accepted
                weight after inspection.
              </p>
            </div>

            <div className="space-y-4">
              {/* Seller Weight */}
              <div className="rounded-xl border border-jet-black/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-jet-black">
                      1. Seller-submitted weight
                    </p>
                    <p className="mt-1 text-xs text-jet-black/45">
                      Original quantity reported by the seller
                    </p>
                  </div>

                  <p className="text-lg font-bold text-jet-black">
                    {lot.sellerSubmittedWeightKg.toLocaleString()} kg
                  </p>
                </div>
              </div>

              {/* Trader Measured Weight */}
              <div className="rounded-xl border border-jet-black/10 p-4">
                <label
                  htmlFor="measuredWeight"
                  className="text-sm font-semibold text-jet-black"
                >
                  2. Trader-measured weight
                </label>

                <p className="mt-1 text-xs text-jet-black/45">
                  Enter the actual weight recorded on your weighing scale.
                </p>

                <div className="mt-3 flex gap-3">
                  <div className="relative min-w-0 flex-1">
                    <input
                      id="measuredWeight"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={measuredWeight}
                      disabled={lot.verifiedWeightKg !== null}
                      onChange={(event) => {
                        setMeasuredWeight(event.target.value);
                        setError("");
                      }}
                      placeholder="Enter measured weight"
                      className="w-full rounded-xl border border-jet-black/15 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-dusty-olive focus:ring-2 focus:ring-dusty-olive/10 disabled:bg-porcelain disabled:text-jet-black/50"
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-jet-black/40">
                      kg
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleRecordMeasurement}
                    disabled={!canRecordMeasurement}
                    className="shrink-0 rounded-xl bg-jet-black px-4 py-3 text-xs font-semibold text-white transition hover:bg-dusty-olive disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Record
                  </button>
                </div>

                {lot.traderMeasuredWeightKg !== null && (
                  <p className="mt-2 text-xs text-dusty-olive">
                    Previously recorded:{" "}
                    {lot.traderMeasuredWeightKg.toLocaleString()} kg
                  </p>
                )}
              </div>

              {/* Verified Weight */}
              <div className="rounded-xl border border-dusty-olive/25 bg-dusty-olive/5 p-4">
                <label
                  htmlFor="verifiedWeight"
                  className="text-sm font-semibold text-jet-black"
                >
                  3. Final verified weight
                </label>

                <p className="mt-1 text-xs leading-5 text-jet-black/50">
                  Enter the final accepted quantity after sorting and
                  inspection. This can be lower than the measured weight.
                </p>

                <div className="mt-3 flex gap-3">
                  <div className="relative min-w-0 flex-1">
                    <input
                      id="verifiedWeight"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={verifiedWeight}
                      onChange={(event) => {
                        setVerifiedWeight(event.target.value);
                        setError("");
                      }}
                      disabled={lot.verifiedWeightKg !== null}
                      placeholder="Enter verified weight"
                      className="w-full rounded-xl border border-jet-black/15 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-dusty-olive focus:ring-2 focus:ring-dusty-olive/10 disabled:bg-porcelain disabled:text-jet-black/50"
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-jet-black/40">
                      kg
                    </span>
                  </div>

                  {lot.verifiedWeightKg === null ? (
                    <button
                      type="button"
                      onClick={handleVerifyWeight}
                      disabled={!canVerify}
                      className="shrink-0 rounded-xl bg-dusty-olive px-4 py-3 text-xs font-semibold text-white transition hover:bg-jet-black disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Verify
                    </button>
                  ) : (
                    <span className="flex shrink-0 items-center gap-1 rounded-xl bg-dusty-olive/10 px-3 py-2 text-xs font-semibold text-dusty-olive">
                      <i className="ri-check-line" />
                      Verified
                    </span>
                  )}
                </div>

                {lot.verifiedWeightKg !== null && (
                  <p className="mt-2 text-xs font-medium text-dusty-olive">
                    Final accepted weight:{" "}
                    {lot.verifiedWeightKg.toLocaleString()} kg
                  </p>
                )}
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-xs font-medium text-red-600">
                <i className="ri-error-warning-line mr-1" />
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-jet-black/10 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-jet-black/10 px-5 py-2.5 text-sm font-semibold text-jet-black transition hover:bg-porcelain"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default IncomingLotDetailsModal;
