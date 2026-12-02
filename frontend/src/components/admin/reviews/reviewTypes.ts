export type ReviewStatus = "Pending" | "Approved" | "Rejected";

export interface ListingComposition {
  material: string;
  percentage: number;
}

export interface PendingListing {
  id: string;
  title: string;
  trader: string;
  category: string;
  quantityKg: number;
  pricePerKg: number;
  quality: string;
  location: string;
  description: string;
  processingMethod: string;
  composition: ListingComposition[];
  submittedDate: string;
  status: ReviewStatus;
}

export interface PendingOrganization {
  id: string;
  name: string;
  organizationType: string;
  registrationNumber: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  submittedDate: string;
  documents: string[];
  description: string;
  status: ReviewStatus;
}
