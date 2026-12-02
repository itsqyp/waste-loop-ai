import type { PendingListing } from "./reviewTypes";
import ReviewStatusBadge from "./ReviewStatusBadge";

interface ListingReviewDetailsProps {
  listing: PendingListing;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

function ListingReviewDetails({
  listing,
  onClose,
  onApprove,
  onReject,
}: ListingReviewDetailsProps) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-jet-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="listing-review-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-jet-black/5 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-dusty-olive">
              Listing inspection
            </p>
            <h2
              id="listing-review-title"
              className="mt-1 text-lg font-bold text-jet-black"
            >
              {listing.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-porcelain text-jet-black/60 hover:bg-jet-black/5"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-jet-black/40">Listing ID</p>
              <p className="mt-1 text-sm font-bold text-jet-black">
                {listing.id}
              </p>
            </div>
            <ReviewStatusBadge status={listing.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              ["Trader", listing.trader],
              ["Category", listing.category],
              [
                "Available quantity",
                `${listing.quantityKg.toLocaleString()} kg`,
              ],
              ["Price per kg", `৳${listing.pricePerKg.toLocaleString()}`],
              ["Quality grade", listing.quality],
              ["Location", listing.location],
              ["Processing method", listing.processingMethod],
              ["Submitted", listing.submittedDate],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-porcelain p-4">
                <p className="text-xs text-jet-black/45">{label}</p>
                <p className="mt-1 text-sm font-bold text-jet-black">{value}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-bold text-jet-black">
              Listing description
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-jet-black/60">
              {listing.description}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-jet-black">
              Material composition
            </h3>

            <div className="space-y-3">
              {listing.composition.map((item) => (
                <div key={item.material}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-medium text-jet-black/65">
                      {item.material}
                    </span>
                    <span className="font-bold text-jet-black">
                      {item.percentage}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-porcelain">
                    <div
                      className="h-full rounded-full bg-dusty-olive"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {listing.status === "Pending" && (
            <div className="flex flex-col-reverse gap-3 border-t border-jet-black/5 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => onReject(listing.id)}
                className="rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                <i className="ri-close-circle-line mr-2" />
                Reject Listing
              </button>

              <button
                type="button"
                onClick={() => onApprove(listing.id)}
                className="rounded-xl bg-dusty-olive px-5 py-3 text-sm font-bold text-white transition hover:bg-dusty-olive/90"
              >
                <i className="ri-check-line mr-2" />
                Approve Listing
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ListingReviewDetails;
