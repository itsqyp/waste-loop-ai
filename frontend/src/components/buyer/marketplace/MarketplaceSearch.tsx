import type { MarketplaceSearchProps } from "./marketplaceTypes";

function MarketplaceSearch({
  searchTerm,
  onSearchChange,
}: MarketplaceSearchProps) {
  return (
    <div className="relative w-full">
      <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-jet-black/40" />

      <input
        type="text"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search materials, categories, traders or locations..."
        className="h-12 w-full rounded-xl border border-jet-black/10 bg-white pl-12 pr-12 text-sm text-jet-black outline-none transition-all placeholder:text-jet-black/35 focus:border-dusty-olive focus:ring-2 focus:ring-dusty-olive/10"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-jet-black/40 transition-colors hover:text-jet-black"
        >
          <i className="ri-close-circle-fill text-lg" />
        </button>
      )}
    </div>
  );
}

export default MarketplaceSearch;
