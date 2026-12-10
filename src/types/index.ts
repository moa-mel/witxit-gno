
export type PaymentMethod = "CASH" | "DIGITAL";

export type SaleStatus = "PENDING" | "CONFIRMED";

export interface Sale {
  id: string;
  amount: number;
  method: PaymentMethod;
  customer: string;
  description: string;
  status: SaleStatus;
  createdAt: string;
  currency: string;
}

export interface Metrics {
  total: number;
  count: number;
  pending: number;
  average: number;
}
