import { useState } from "react";

import type { WasteListingCardProps } from "./marketplaceTypes";

function WasteListingCard({
  listing,
  viewMode,
  onViewDetails,
}: WasteListingCardProps) {
  const [imageError, setImageError] = useState(false);

  const isListView = viewMode === "list";

  return (
    <article
      className={`overflow-hidden rounded-2xl border border-jet-black/5 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${
        isListView ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      {/* Image */}
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-porcelain ${
          isListView ? "h-48 sm:h-auto sm:w-56" : "h-48"
        }`}
      >
        {!imageError && listing.image ? (
          <img
            src={listing.image}
            alt={listing.name}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <i className="ri-recycle-line text-5xl text-dusty-olive/40" />
            <span className="text-xs text-jet-black/40">Material image</span>
          </div>
        )}

        {listing.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-dusty-olive px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
            Featured
          </span>
        )}

        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-jet-black shadow-sm">
          {listing.quality}
        </span>
      </div>

      {/* Listing Information */}
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-dusty-olive">
              {listing.category}
            </p>

            <h3 className="mt-1 text-base font-bold text-jet-black">
              {listing.name}
            </h3>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-lg font-bold text-jet-black">
              ৳{listing.pricePerKg.toLocaleString("en-BD")}
            </p>
            <p className="text-[10px] text-jet-black/45">per kg</p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-jet-black/55">
          {listing.description}
        </p>

        {/* Quantity and Minimum Order */}
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-porcelain/70 p-3">
          <div>
            <p className="text-[10px] text-jet-black/45">Available Quantity</p>
            <p className="mt-1 text-sm font-bold text-jet-black">
              {listing.availableQuantityKg.toLocaleString("en-BD")} kg
            </p>
          </div>

          <div>
            <p className="text-[10px] text-jet-black/45">Minimum Order</p>
            <p className="mt-1 text-sm font-bold text-jet-black">
              {listing.minimumOrderKg.toLocaleString("en-BD")} kg
            </p>
          </div>
        </div>

        {/* Location and Trader */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <i className="ri-map-pin-line text-base text-dusty-olive" />
            <span className="truncate text-xs text-jet-black/65">
              {listing.location}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <i className="ri-star-fill text-sm text-amber-500" />
            <span className="text-xs font-semibold text-jet-black">
              {listing.trader.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-jet-black/5 pt-3">
          <div className="min-w-0">
            <p className="text-[10px] text-jet-black/40">Published by</p>
            <p className="truncate text-xs font-semibold text-jet-black">
              {listing.trader.name}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(listing)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-dusty-olive px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-jet-black"
          >
            View Details
            <i className="ri-arrow-right-line" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default WasteListingCard;
