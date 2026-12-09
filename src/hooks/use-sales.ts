"use client";

import { useCallback, useMemo, useState } from "react";
import type { PaymentMethod, Sale } from "@/types";
import { initialSales } from "@/lib/demo-data";

export function useSales() {
  const [sales, setSales] = useState<Sale[]>(initialSales);

  const addSale = useCallback(
    (input: {
      amount: number;
      method: PaymentMethod;
      customer: string;
      description: string;
    }) => {
      const id = `RCP-${1285 + sales.length}`;
      const next: Sale = {
        id,
        amount: input.amount,
        method: input.method,
        customer: input.customer,
        description: input.description || "Sale",
        status: "PENDING",
        createdAt: new Date().toISOString(),
      };
      setSales((prev) => [next, ...prev]);
    },
    [sales.length]
  );

  const confirmSale = useCallback((id: string) => {
    setSales((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "CONFIRMED" } : s))
    );
  }, []);

  const metrics = useMemo(() => {
    const confirmed = sales.filter((s) => s.status === "CONFIRMED");
    const total = confirmed.reduce((sum, s) => sum + s.amount, 0);
    const count = confirmed.length;
    const pending = sales.filter((s) => s.status === "PENDING").length;
    const average = count > 0 ? Math.round(total / count) : 0;
    return { total, count, pending, average };
  }, [sales]);

  return { sales, addSale, confirmSale, metrics };
}
