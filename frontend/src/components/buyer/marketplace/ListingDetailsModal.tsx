import { useEffect } from "react";

import type { ListingDetailsModalProps } from "./marketplaceTypes";

function ListingDetailsModal({
  listing,
  onClose,
  onMakeOffer,
  onPurchase,
}: ListingDetailsModalProps) {
  useEffect(() => {
    if (!listing) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [listing, onClose]);

  if (!listing) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-jet-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="listingModalTitle"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-jet-black/10 bg-white px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-dusty-olive">
              Marketplace Listing
            </p>
            <h2
              id="listingModalTitle"
              className="mt-1 text-lg font-bold text-jet-black"
            >
              Material Details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-jet-black/50 transition-colors hover:bg-porcelain hover:text-jet-black"
          >
            <i className="ri-close-line text-2xl" />
          </button>
        </div>

        <div className="space-y-7 p-5 sm:p-7">
          {/* Material Overview */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr]">
            <div className="flex min-h-48 items-center justify-center overflow-hidden rounded-xl bg-porcelain">
              <i className="ri-recycle-line text-6xl text-dusty-olive/40" />
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-dusty-olive/10 px-3 py-1 text-xs font-semibold text-dusty-olive">
                  {listing.category}
                </span>

                <span className="rounded-full bg-porcelain px-3 py-1 text-xs font-semibold text-jet-black/70">
                  {listing.quality}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-jet-black">
                {listing.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-jet-black/55">
                {listing.description}
              </p>

              <div className="mt-4">
                <p className="text-2xl font-bold text-jet-black">
                  ৳{listing.pricePerKg.toLocaleString("en-BD")}
                  <span className="ml-1 text-sm font-normal text-jet-black/50">
                    / kg
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* Quantity Information */}
          <section>
            <h3 className="mb-3 font-bold text-jet-black">Availability</h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  label: "Available Quantity",
                  value: `${listing.availableQuantityKg.toLocaleString("en-BD")} kg`,
                  icon: "ri-scales-3-line",
                },
                {
                  label: "Minimum Order",
                  value: `${listing.minimumOrderKg.toLocaleString("en-BD")} kg`,
                  icon: "ri-box-3-line",
                },
                {
                  label: "Price per kg",
                  value: `৳${listing.pricePerKg.toLocaleString("en-BD")}`,
                  icon: "ri-money-taka-circle-line",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-porcelain/70 p-4"
                >
                  <i className={`${item.icon} text-xl text-dusty-olive`} />
                  <p className="mt-3 text-xs text-jet-black/50">{item.label}</p>
                  <p className="mt-1 text-base font-bold text-jet-black">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Material Specifications */}
          <section>
            <h3 className="mb-3 font-bold text-jet-black">
              Material Specifications
            </h3>

            <div className="rounded-xl border border-jet-black/5">
              {[
                ["Processing Method", listing.processingMethod],
                ["Color", listing.color],
                ["Delivery Location", listing.location],
                ["Material Category", listing.category],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-2 border-b border-jet-black/5 px-4 py-3 last:border-0"
                >
                  <span className="text-sm text-jet-black/50">{label}</span>
                  <span className="text-right text-sm font-semibold text-jet-black">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Fiber Composition */}
          <section>
            <h3 className="mb-3 font-bold text-jet-black">Fiber Composition</h3>

            <div className="space-y-4 rounded-xl bg-porcelain/60 p-4">
              {listing.composition.map((item) => (
                <div key={item.fiber}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-jet-black">
                      {item.fiber}
                    </span>
                    <span className="text-sm font-bold text-jet-black">
                      {item.percentage}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-jet-black/10">
                    <div
                      className="h-full rounded-full bg-dusty-olive"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Trader Information */}
          <section className="rounded-xl border border-jet-black/5 p-4">
            <h3 className="mb-3 font-bold text-jet-black">
              Trader Information
            </h3>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-dusty-olive/10 text-dusty-olive">
                  <i className="ri-store-2-line text-xl" />
                </div>

                <div>
                  <p className="text-sm font-bold text-jet-black">
                    {listing.trader.name}
                  </p>
                  <p className="mt-1 text-xs text-jet-black/50">
                    Published{" "}
                    {new Date(
                      `${listing.publishedDate}T00:00:00`,
                    ).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <i className="ri-star-fill text-amber-500" />
                <span className="text-sm font-bold text-jet-black">
                  {listing.trader.rating.toFixed(1)}
                </span>
                <span className="text-xs text-jet-black/45">Trader rating</span>
              </div>
            </div>
          </section>

          {/* Actions */}
          <section className="flex flex-col-reverse gap-3 border-t border-jet-black/5 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onMakeOffer(listing)}
              className="rounded-xl border border-dusty-olive px-5 py-3 text-sm font-bold text-dusty-olive transition-colors hover:bg-dusty-olive/10"
            >
              <i className="ri-hand-coin-line mr-2" />
              Make an Offer
            </button>

            <button
              type="button"
              onClick={() => onPurchase(listing)}
              className="rounded-xl bg-dusty-olive px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-jet-black"
            >
              <i className="ri-shopping-cart-line mr-2" />
              Purchase Material
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ListingDetailsModal;
