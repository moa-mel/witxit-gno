"use client";

import { CheckCircle2, Shield } from "lucide-react";

interface TrustScoreCardProps {
  score?: number;
  shopName?: string;
  customers?: number;
  returnRate?: number;
  cryptoPct?: number;
  distinctPct?: number;
  returningPct?: number;
  consistencyPct?: number;
}

export function TrustScoreCard({
  score = 742,
  shopName = "mamatiti.gno",
  customers = 218,
  returnRate = 41,
  cryptoPct = 72,
  distinctPct = 88,
  returningPct = 64,
  consistencyPct = 92,
}: TrustScoreCardProps) {
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-5xl font-bold tracking-tight text-ink">{score}</div>
          <div className="mt-1 text-sm font-medium text-ink">{shopName}</div>
          <div className="mt-1 text-xs text-muted">
            {customers} customers · {returnRate}% return
          </div>
        </div>
        <div className="rounded-2xl bg-brand-light p-3 text-brand">
          <Shield size={22} />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {[
          { label: "Paid in crypto", value: cryptoPct },
          { label: "Distinct customers", value: distinctPct },
          { label: "Returning customers", value: returningPct },
          { label: "Weekly consistency", value: consistencyPct },
        ].map((row) => (
          <div key={row.label}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted">{row.label}</span>
              <span className="font-semibold text-ink">{row.value}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${row.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800">
        <CheckCircle2 size={14} />
        Open formula · on-chain inputs · weekly hash checkpoint
      </div>
    </div>
  );
}
