import marketplaceData from "../../../data/marketplaceListings.json";

import type { MarketplaceFiltersProps } from "./marketplaceTypes";

function MarketplaceFilters({
  filters,
  onFilterChange,
  onReset,
}: MarketplaceFiltersProps) {
  return (
    <aside className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm">
      {/* Filter Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <i className="ri-equalizer-2-line text-xl text-dusty-olive" />
          <h3 className="font-bold text-jet-black">Filters</h3>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-dusty-olive transition-colors hover:text-jet-black"
        >
          Reset all
        </button>
      </div>

      <div className="space-y-6">
        {/* Category */}
        <div>
          <label
            htmlFor="categoryFilter"
            className="mb-2 block text-sm font-semibold text-jet-black"
          >
            Material Category
          </label>

          <select
            id="categoryFilter"
            value={filters.category}
            onChange={(event) => onFilterChange("category", event.target.value)}
            className="h-11 w-full rounded-xl border border-jet-black/10 bg-white px-3 text-sm text-jet-black outline-none focus:border-dusty-olive"
          >
            <option value="">All Categories</option>

            {marketplaceData.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Quality */}
        <div>
          <label
            htmlFor="qualityFilter"
            className="mb-2 block text-sm font-semibold text-jet-black"
          >
            Quality Grade
          </label>

          <select
            id="qualityFilter"
            value={filters.quality}
            onChange={(event) => onFilterChange("quality", event.target.value)}
            className="h-11 w-full rounded-xl border border-jet-black/10 bg-white px-3 text-sm text-jet-black outline-none focus:border-dusty-olive"
          >
            <option value="">All Quality Grades</option>

            {marketplaceData.qualityGrades.map((quality) => (
              <option key={quality} value={quality}>
                {quality}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="locationFilter"
            className="mb-2 block text-sm font-semibold text-jet-black"
          >
            Delivery Location
          </label>

          <select
            id="locationFilter"
            value={filters.location}
            onChange={(event) => onFilterChange("location", event.target.value)}
            className="h-11 w-full rounded-xl border border-jet-black/10 bg-white px-3 text-sm text-jet-black outline-none focus:border-dusty-olive"
          >
            <option value="">All Locations</option>

            {marketplaceData.locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Minimum Quantity */}
        <div>
          <label
            htmlFor="quantityFilter"
            className="mb-2 block text-sm font-semibold text-jet-black"
          >
            Minimum Available Quantity
          </label>

          <div className="relative">
            <input
              id="quantityFilter"
              type="number"
              min="0"
              value={filters.minQuantity}
              onChange={(event) =>
                onFilterChange(
                  "minQuantity",
                  event.target.value === ""
                    ? ""
                    : Math.max(0, Number(event.target.value)),
                )
              }
              placeholder="e.g. 500"
              className="h-11 w-full rounded-xl border border-jet-black/10 bg-white px-3 pr-12 text-sm text-jet-black outline-none placeholder:text-jet-black/35 focus:border-dusty-olive"
            />

            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-jet-black/40">
              kg
            </span>
          </div>
        </div>

        {/* Maximum Price */}
        <div>
          <label
            htmlFor="priceFilter"
            className="mb-2 block text-sm font-semibold text-jet-black"
          >
            Maximum Price per kg
          </label>

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-jet-black/50">
              ৳
            </span>

            <input
              id="priceFilter"
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(event) =>
                onFilterChange(
                  "maxPrice",
                  event.target.value === ""
                    ? ""
                    : Math.max(0, Number(event.target.value)),
                )
              }
              placeholder="e.g. 100"
              className="h-11 w-full rounded-xl border border-jet-black/10 bg-white pl-8 pr-3 text-sm text-jet-black outline-none placeholder:text-jet-black/35 focus:border-dusty-olive"
            />
          </div>
        </div>
      </div>

      {/* Active filter indicator */}
      {Object.values(filters).some((value) => value !== "") && (
        <div className="mt-6 border-t border-jet-black/5 pt-4">
          <p className="flex items-center gap-2 text-xs text-dusty-olive">
            <i className="ri-filter-3-line" />
            Filters are currently applied
          </p>
        </div>
      )}
    </aside>
  );
}

export default MarketplaceFilters;
