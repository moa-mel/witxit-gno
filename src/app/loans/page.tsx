"use client";

import Link from "next/link";
import { ArrowLeft, Wallet } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { WorkingCapitalCard } from "@/components/working-capital-card";

export default function LoansPage() {
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar title="Working capital" />
        <div className="mx-auto max-w-4xl px-5 py-8 md:px-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> Back to overview
          </Link>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="rounded-3xl border border-border bg-white p-8 shadow-soft">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand">
                <Wallet />
              </div>
              <h1 className="text-2xl font-bold text-ink">
                Working capital on Gno.land
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                Merchants can request a loan after building a customer-confirmed
                sales history. A lender reviews the profile, then funds the
                approved request. Repayments can be recorded against the loan
                balance.
              </p>
              <div className="mt-6 rounded-2xl border border-border bg-canvas p-5">
                <div className="font-semibold text-ink">How it works</div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>1. Build confirmed sales history</li>
                  <li>2. Request an advance sized to your activity</li>
                  <li>3. Lender reviews and funds on-chain</li>
                  <li>4. A share of new sales can auto-repay the balance</li>
                </ul>
              </div>
              <p className="mt-5 text-xs leading-5 text-muted">
                Witty does not make lending decisions automatically. A lender
                independently assesses the activity metrics and accepts the risk.
                This prototype has no collateral, liquidation, late-fee, or
                default-enforcement mechanism.
              </p>
            </div>

            <WorkingCapitalCard remaining={0} total={0} recentRepayments={[]} />
          </div>
        </div>
      </main>
    </div>
  );
}
