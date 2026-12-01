export interface MarketplaceFiltersState {
  category: string;
  quality: string;
  location: string;
  minQuantity: number | "";
  maxPrice: number | "";
}

export type MarketplaceSortOption =
  | "newest"
  | "price-low"
  | "price-high"
  | "quantity-high";

export interface MarketplaceSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export interface MarketplaceFiltersProps {
  filters: MarketplaceFiltersState;
  onFilterChange: (
    key: keyof MarketplaceFiltersState,
    value: string | number,
  ) => void;
  onReset: () => void;
}

export interface MarketplaceToolbarProps {
  resultCount: number;
  sortBy: MarketplaceSortOption;
  onSortChange: (value: MarketplaceSortOption) => void;
}
