import type { MarketplaceToolbarProps } from "./marketplaceTypes";

function MarketplaceToolbar({
  resultCount,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}: MarketplaceToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {/* Results count */}
      <div>
        <h3 className="font-bold text-jet-black">Available Materials</h3>
        <p className="mt-1 text-sm text-jet-black/50">
          Showing {resultCount} {resultCount === 1 ? "listing" : "listings"}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Sorting */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="marketplaceSort"
            className="hidden text-xs font-medium text-jet-black/50 sm:block"
          >
            Sort by:
          </label>

          <select
            id="marketplaceSort"
            value={sortBy}
            onChange={(event) =>
              onSortChange(
                event.target.value as MarketplaceToolbarProps["sortBy"],
              )
            }
            className="h-10 rounded-xl border border-jet-black/10 bg-white px-3 text-sm text-jet-black outline-none focus:border-dusty-olive"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="quantity-high">Quantity: High to Low</option>
          </select>
        </div>

        {/* View Mode */}
        <div className="flex items-center rounded-xl border border-jet-black/10 bg-white p-1">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            onClick={() => onViewModeChange("grid")}
            className={`flex h-8 w-9 items-center justify-center rounded-lg transition-colors ${
              viewMode === "grid"
                ? "bg-dusty-olive text-white"
                : "text-jet-black/50 hover:bg-porcelain"
            }`}
          >
            <i className="ri-grid-line text-lg" />
          </button>

          <button
            type="button"
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            onClick={() => onViewModeChange("list")}
            className={`flex h-8 w-9 items-center justify-center rounded-lg transition-colors ${
              viewMode === "list"
                ? "bg-dusty-olive text-white"
                : "text-jet-black/50 hover:bg-porcelain"
            }`}
          >
            <i className="ri-list-check-2 text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default MarketplaceToolbar;
