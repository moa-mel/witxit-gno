"use client";

import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { TrustScoreCard } from "@/components/trust-score-card";

export default function CreditPage() {
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar title="Credit profile" />
        <div className="mx-auto max-w-4xl px-5 py-8 md:px-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> Back to overview
          </Link>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="rounded-3xl border border-border bg-white p-8 shadow-soft">
              <h1 className="text-2xl font-bold text-ink">Credit profile</h1>
              <p className="mt-2 text-sm text-muted">
                Transparent merchant activity metrics derived from
                customer-confirmed sales on Gno.land.
              </p>

              <div className="mt-8 rounded-2xl bg-canvas p-6">
                <div className="text-sm text-muted">Profile status</div>
                <div className="mt-2 text-3xl font-bold text-ink">
                  Building history
                </div>
                <p className="mt-2 text-sm text-muted">
                  Your score will be calculated from customer-confirmed sales
                  activity, not merchant-entered totals alone.
                </p>
              </div>

              <div className="mt-6 flex gap-3 rounded-xl border border-border p-4 text-sm leading-6 text-muted">
                <Info size={18} className="mt-0.5 shrink-0 text-brand" />
                Witty&apos;s activity profile is an informational signal. It is
                not a guarantee of repayment, a formal credit rating, or an
                automated lending decision.
              </div>
            </div>

            <TrustScoreCard
              score={0}
              shopName="Adeola Mini Mart"
              customers={0}
              returnRate={0}
              cryptoPct={0}
              distinctPct={0}
              returningPct={0}
              consistencyPct={0}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
