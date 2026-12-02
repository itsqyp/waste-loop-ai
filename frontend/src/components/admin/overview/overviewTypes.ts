export interface ImpactStatistic {
  id: string;
  title: string;
  value: string;
  description: string;
  icon: string;
  trend: string;
  trendType: string;
}

export interface ImpactDataPoint {
  month: string;
  recycledKg: number;
  co2SavedKg: number;
}

export interface TransactionSummaryData {
  totalValue: number;
  completed: number;
  pending: number;
  cancelled: number;
  disputed: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  icon: string;
}
