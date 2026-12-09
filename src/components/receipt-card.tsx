"use client";

import { CheckCircle2 } from "lucide-react";
import { naira, usdApprox } from "@/lib/demo-data";

interface ReceiptCardProps {
  shopName?: string;
  amount?: number;
  trustScore?: number;
  receiptId?: string;
  confirmed?: boolean;
  method?: string;
  block?: string;
  variant?: "phone" | "compact";
}

export function ReceiptCard({
  shopName = "mamatiti.gno",
  amount = 15000,
  trustScore = 742,
  receiptId = "1,284",
  confirmed = false,
  method = "Cash, customer-confirmed",
  block = "12,114,357",
  variant = "phone",
}: ReceiptCardProps) {
  if (variant === "compact") {
    return (
      <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
              w
            </div>
            <span className="text-sm font-semibold text-ink">
              Receipt #{receiptId}
            </span>
          </div>
          {confirmed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 size={12} /> Confirmed
            </span>
          )}
        </div>
        <div className="mt-4 text-3xl font-bold tracking-tight text-ink">
          {naira(amount).replace("NGN", "₦")}
        </div>
        <div className="mt-1 text-sm text-muted">{usdApprox(amount)}</div>
        <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
          <div className="flex justify-between">
            <span className="text-muted">Shop</span>
            <span className="font-medium text-ink">{shopName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Evidence</span>
            <span className="font-medium text-ink">{method}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Block</span>
            <span className="font-medium text-ink">{block}</span>
          </div>
        </div>
      </div>
    );
  }

  // Phone mockup style (hero)
  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      {/* Phone frame */}
      <div className="overflow-hidden rounded-[2.25rem] border-[6px] border-slate-800 bg-white shadow-elevated">
        {/* Notch */}
        <div className="flex justify-center bg-slate-800 pt-2 pb-1">
          <div className="h-5 w-24 rounded-full bg-slate-900" />
        </div>

        <div className="px-5 pb-6 pt-5">
          <p className="text-center text-sm text-muted">Did you pay</p>
          <p className="mt-1 text-center text-base font-semibold text-ink">
            {shopName}
          </p>
          <div className="mt-2 flex justify-center">
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
              Trust score {trustScore}
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="text-3xl font-bold tracking-tight text-ink">
              {naira(amount).replace("NGN", "₦")}
            </div>
            <div className="mt-1 text-sm text-muted">{usdApprox(amount)}</div>
          </div>

          <div className="mt-6 space-y-2">
            <button className="w-full rounded-xl bg-brand py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark">
              Yes, I paid
            </button>
            <button className="w-full rounded-xl py-2.5 text-sm font-medium text-muted hover:bg-slate-50">
              No, I didn&apos;t
            </button>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            No app. No wallet. No fee.
          </p>
        </div>
      </div>

      {/* Floating confirmed receipt */}
      {confirmed && (
        <div className="absolute -bottom-4 -right-6 w-[200px] rounded-2xl border border-border bg-white p-4 shadow-elevated">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="grid h-5 w-5 place-items-center rounded bg-brand text-[10px] font-bold text-white">
                w
              </div>
              <span className="text-xs font-semibold">Receipt #{receiptId}</span>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              Confirmed
            </span>
          </div>
          <div className="mt-3 text-xl font-bold">{usdApprox(amount).replace("about ", "")}</div>
          <div className="mt-3 space-y-1 text-[10px]">
            <div className="flex justify-between">
              <span className="text-muted">Shop</span>
              <span>{shopName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Evidence</span>
              <span>Cash, confirmed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Block</span>
              <span>{block}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
