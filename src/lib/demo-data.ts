import type { Sale } from "@/types";

export function naira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function usdApprox(nairaAmount: number): string {
  // rough illustrative rate for demo
  const usd = nairaAmount / 1600;
  return `about $${usd.toFixed(2)}`;
}

export const initialSales: Sale[] = [
  {
    id: "RCP-1284",
    amount: 15000,
    method: "CASH",
    customer: "g1customer…a9f2",
    description: "Groceries & household",
    status: "CONFIRMED",
    createdAt: "2026-12-08T09:14:00Z",
  },
  {
    id: "RCP-1283",
    amount: 8500,
    method: "DIGITAL",
    customer: "g1buyer…c31e",
    description: "Phone accessories",
    status: "CONFIRMED",
    createdAt: "2026-12-08T08:42:00Z",
  },
  {
    id: "RCP-1282",
    amount: 22000,
    method: "CASH",
    customer: "g1patron…7b4d",
    description: "Wholesale soft drinks",
    status: "PENDING",
    createdAt: "2026-12-08T07:55:00Z",
  },
  {
    id: "RCP-1281",
    amount: 4500,
    method: "DIGITAL",
    customer: "g1client…e2a1",
    description: "Snacks & drinks",
    status: "CONFIRMED",
    createdAt: "2026-12-07T18:20:00Z",
  },
  {
    id: "RCP-1280",
    amount: 31000,
    method: "CASH",
    customer: "g1shopper…9c8f",
    description: "Bulk rice & oil",
    status: "CONFIRMED",
    createdAt: "2026-12-07T16:05:00Z",
  },
];
