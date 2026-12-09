"use client";

import Link from "next/link";
import { ArrowLeft, ReceiptText } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export default function SalesPage() {
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar title="Sales & receipts" />
        <div className="mx-auto max-w-3xl px-5 py-8 md:px-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> Back to overview
          </Link>

          <div className="mt-6 rounded-3xl border border-border bg-white p-8 shadow-soft">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand">
              <ReceiptText />
            </div>
            <h1 className="text-2xl font-bold text-ink">Sales & receipts</h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              The dashboard currently demonstrates receipt creation and local
              confirmation. The production flow will submit RecordSale to the
              Witty Gno realm and require the designated customer wallet to call
              ConfirmSale.
            </p>
            <div className="mt-6 rounded-2xl bg-canvas p-4 text-sm leading-6 text-muted">
              Next integration: connect the frontend to realm queries and
              transactions. Until then, no sale data is written to the
              blockchain.
            </div>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Return to dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
