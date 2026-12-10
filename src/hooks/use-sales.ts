
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getMerchant,
  getMerchantSales,
  type Merchant,
  type OnChainSale,
} from "@/lib/gno";

import type { Sale } from "@/types";

interface UseSalesResult {
  merchant: Merchant | null;
  sales: Sale[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  metrics: {
    total: number;
    count: number;
    pending: number;
    average: number;
  };
}

function mapOnChainSale(sale: OnChainSale): Sale {
  const rawAmount = Number(sale.Amount);

  // The Witty contract stores the smallest currency unit.
  // For NGN, this means kobo -> naira.
  const amount =
    sale.Currency.toUpperCase() === "NGN"
      ? rawAmount / 100
      : rawAmount;

  return {
    id: sale.ID,
    amount,
    method: sale.PaymentMethod,
    customer: sale.CustomerAddress,
    description: sale.Description || "Sale",
    status: sale.Confirmed ? "CONFIRMED" : "PENDING",
    createdAt: `Block ${sale.CreatedAtHeight}`,
    currency: sale.Currency,
  };
}

export function useSales(address: string | undefined): UseSalesResult {
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!address) {
      setMerchant(null);
      setSales([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [merchantData, onChainSales] = await Promise.all([
        getMerchant(address),
        getMerchantSales(address),
      ]);

      setMerchant(merchantData);
      setSales(onChainSales.map(mapOnChainSale));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load merchant data from Gno."
      );
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const metrics = useMemo(() => {
    const confirmed = sales.filter(
      (sale) => sale.status === "CONFIRMED"
    );

    const total = confirmed.reduce(
      (sum, sale) => sum + sale.amount,
      0
    );

    const count = confirmed.length;

    const pending = sales.filter(
      (sale) => sale.status === "PENDING"
    ).length;

    return {
      total,
      count,
      pending,
      average: count > 0 ? total / count : 0,
    };
  }, [sales]);

  return {
    merchant,
    sales,
    loading,
    error,
    refresh,
    metrics,
  };
}
