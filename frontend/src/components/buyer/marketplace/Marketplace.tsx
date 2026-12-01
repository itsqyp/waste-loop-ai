import { useCallback, useMemo, useState } from "react";

import marketplaceData from "../../../data/marketplaceListings.json";

import MarketplaceSearch from "./MarketplaceSearch";
import MarketplaceFilters from "./MarketplaceFilters";
import MarketplaceToolbar from "./MarketplaceToolbar";
import WasteListingCard from "./WasteListingCard";
import ListingDetailsModal from "./ListingDetailsModal";

import type {
  MarketplaceFiltersState,
  MarketplaceListing,
  MarketplaceSortOption,
  MarketplaceViewMode,
} from "./marketplaceTypes";

const initialFilters: MarketplaceFiltersState = {
  category: "",
  quality: "",
  location: "",
  minQuantity: "",
  maxPrice: "",
};

const allListings: MarketplaceListing[] = marketplaceData.listings;

function Marketplace() {
  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Filters
  const [filters, setFilters] =
    useState<MarketplaceFiltersState>(initialFilters);

  // Sorting
  const [sortBy, setSortBy] = useState<MarketplaceSortOption>("newest");

  // Grid / List view
  const [viewMode, setViewMode] = useState<MarketplaceViewMode>("grid");

  // Selected listing for the details modal
  const [selectedListing, setSelectedListing] =
    useState<MarketplaceListing | null>(null);

  // Temporary feedback for demo actions
  const [actionMessage, setActionMessage] = useState("");

  // Update individual filters
  const handleFilterChange = useCallback(
    (key: keyof MarketplaceFiltersState, value: string | number) => {
      setFilters((previousFilters) => ({
        ...previousFilters,
        [key]: value,
      }));
    },
    [],
  );

  // Reset search and all filters
  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setFilters(initialFilters);
  }, []);

  // Close listing details modal
  const handleCloseModal = useCallback(() => {
    setSelectedListing(null);
  }, []);

  // Temporary Make an Offer action
  const handleMakeOffer = useCallback((listing: MarketplaceListing) => {
    setSelectedListing(null);
    setActionMessage(
      `The offer process for "${listing.name}" will be available soon.`,
    );
  }, []);

  // Temporary Purchase action
  const handlePurchase = useCallback((listing: MarketplaceListing) => {
    setSelectedListing(null);
    setActionMessage(
      `The purchase process for "${listing.name}" will be available soon.`,
    );
  }, []);

  // Filter and sort marketplace listings
  const filteredListings = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const results = allListings.filter((listing) => {
      // Only show currently available listings
      if (listing.status !== "Available") {
        return false;
      }

      // Search across listing information
      const matchesSearch =
        !normalizedSearch ||
        [
          listing.name,
          listing.category,
          listing.description,
          listing.location,
          listing.trader.name,
          listing.processingMethod,
          listing.color,
          ...listing.composition.map((item) => item.fiber),
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      // Category filter
      const matchesCategory =
        !filters.category || listing.category === filters.category;

      // Quality filter
      const matchesQuality =
        !filters.quality || listing.quality === filters.quality;

      // Location filter
      const matchesLocation =
        !filters.location || listing.location === filters.location;

      // Minimum available quantity filter
      const matchesQuantity =
        filters.minQuantity === "" ||
        listing.availableQuantityKg >= filters.minQuantity;

      // Maximum price per kg filter
      const matchesPrice =
        filters.maxPrice === "" || listing.pricePerKg <= filters.maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesQuality &&
        matchesLocation &&
        matchesQuantity &&
        matchesPrice
      );
    });

    // Sort filtered results
    switch (sortBy) {
      case "price-low":
        results.sort((a, b) => a.pricePerKg - b.pricePerKg);
        break;

      case "price-high":
        results.sort((a, b) => b.pricePerKg - a.pricePerKg);
        break;

      case "quantity-high":
        results.sort((a, b) => b.availableQuantityKg - a.availableQuantityKg);
        break;

      case "newest":
      default:
        results.sort(
          (a, b) =>
            new Date(b.publishedDate).getTime() -
            new Date(a.publishedDate).getTime(),
        );
        break;
    }

    return results;
  }, [searchTerm, filters, sortBy]);

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    filters.category !== "" ||
    filters.quality !== "" ||
    filters.location !== "" ||
    filters.minQuantity !== "" ||
    filters.maxPrice !== "";

  return (
    <section className="space-y-7">
      {/* Page Heading */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-dusty-olive/10 px-3 py-1 text-xs font-semibold text-dusty-olive">
            Buyer Marketplace
          </span>

          <span className="text-xs text-jet-black/40">
            Processed materials ready for purchase
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-jet-black sm:text-3xl">
          Waste Marketplace
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-jet-black/60">
          Discover quality-processed waste materials from verified traders. Find
          the right materials, compare prices, and connect with suppliers.
        </p>
      </div>

      {/* Temporary Action Feedback */}
      {actionMessage && (
        <div
          role="status"
          className="flex items-start justify-between gap-4 rounded-xl border border-dusty-olive/20 bg-dusty-olive/10 px-4 py-3"
        >
          <div className="flex items-start gap-3">
            <i className="ri-information-line mt-0.5 text-lg text-dusty-olive" />

            <p className="text-sm leading-6 text-jet-black">{actionMessage}</p>
          </div>

          <button
            type="button"
            onClick={() => setActionMessage("")}
            className="shrink-0 text-jet-black/50 transition hover:text-jet-black"
            aria-label="Dismiss message"
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>
      )}

      {/* Search */}
      <MarketplaceSearch
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
          setActionMessage("");
        }}
      />

      {/* Filters + Listings */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Filter Sidebar */}
        <aside>
          <MarketplaceFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </aside>

        {/* Listing Results */}
        <div className="min-w-0 space-y-5">
          {/* Results Toolbar */}
          <MarketplaceToolbar
            resultCount={filteredListings.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Active Search / Filter Summary */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-jet-black/50">
                Showing filtered marketplace results
              </p>

              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-dusty-olive transition hover:text-jet-black"
              >
                Clear search and filters
                <i className="ri-close-circle-line ml-1" />
              </button>
            </div>
          )}

          {/* Listing Cards */}
          {filteredListings.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                  : "grid grid-cols-1 gap-4"
              }
            >
              {filteredListings.map((listing) => (
                <WasteListingCard
                  key={listing.id}
                  listing={listing}
                  viewMode={viewMode}
                  onViewDetails={setSelectedListing}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-jet-black/15 bg-white px-6 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-dusty-olive/10 text-dusty-olive">
                <i className="ri-search-eye-line text-3xl" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-jet-black">
                No materials found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-jet-black/50">
                We couldn't find any listings matching your search or selected
                filters. Try changing your search terms or adjusting the
                filters.
              </p>

              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-dusty-olive px-5 py-3 text-sm font-semibold text-white transition hover:bg-jet-black"
              >
                <i className="ri-refresh-line" />
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Listing Details Modal */}
      <ListingDetailsModal
        listing={selectedListing}
        onClose={handleCloseModal}
        onMakeOffer={handleMakeOffer}
        onPurchase={handlePurchase}
      />
    </section>
  );
}

export default Marketplace;
