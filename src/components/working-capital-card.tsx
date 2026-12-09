"use client";

import { ArrowDownLeft } from "lucide-react";

interface WorkingCapitalCardProps {
  remaining?: number;
  total?: number;
  recentRepayments?: { amount: number; time: string }[];
}

export function WorkingCapitalCard({
  remaining = 61.8,
  total = 206,
  recentRepayments = [
    { amount: 4.2, time: "2m ago" },
    { amount: 2.5, time: "14m ago" },
    { amount: 7.1, time: "1h ago" },
  ],
}: WorkingCapitalCardProps) {
  const pct = Math.round(((total - remaining) / total) * 100);

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-muted">Working capital</div>
          <div className="mt-1 text-xs text-muted">Repaying from sales</div>
        </div>
        <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
          Active
        </span>
      </div>

      <div className="mt-5">
        <div className="text-3xl font-bold tracking-tight text-ink">
          ${remaining.toFixed(2)}
        </div>
        <div className="mt-1 text-sm text-muted">
          left of ${total.toFixed(2)}
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="text-muted">Repaid</span>
          <span className="font-semibold text-ink">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-6 space-y-2.5">
        {recentRepayments.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                <ArrowDownLeft size={14} />
              </div>
              <span className="text-sm font-medium text-ink">
                Auto from sale
              </span>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-ink">
                ${r.amount.toFixed(2)}
              </div>
              <div className="text-[11px] text-muted">{r.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
