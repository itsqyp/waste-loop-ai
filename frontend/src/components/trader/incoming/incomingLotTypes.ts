export interface IncomingLot {
  id: string;
  seller: string;
  material: string;
  category: string;
  sellerSubmittedWeightKg: number;
  traderMeasuredWeightKg: number | null;
  verifiedWeightKg: number | null;
  receivedDate: string;
  location: string;
  status: string;
}
