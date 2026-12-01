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

export type MarketplaceViewMode = "grid" | "list";

export interface MarketplaceListing {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  composition: {
    fiber: string;
    percentage: number;
  }[];
  availableQuantityKg: number;
  minimumOrderKg: number;
  pricePerKg: number;
  quality: string;
  processingMethod: string;
  color: string;
  location: string;
  trader: {
    name: string;
    rating: number;
  };
  publishedDate: string;
  status: string;
  featured: boolean;
}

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
  viewMode: MarketplaceViewMode;
  onViewModeChange: (value: MarketplaceViewMode) => void;
}

export interface WasteListingCardProps {
  listing: MarketplaceListing;
  viewMode: MarketplaceViewMode;
  onViewDetails: (listing: MarketplaceListing) => void;
}

export interface ListingDetailsModalProps {
  listing: MarketplaceListing | null;
  onClose: () => void;
  onMakeOffer: (listing: MarketplaceListing) => void;
  onPurchase: (listing: MarketplaceListing) => void;
}
