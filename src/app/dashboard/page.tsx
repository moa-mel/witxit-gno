"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Plus,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { SaleForm } from "@/components/sale-form";
import { useSales } from "@/hooks/use-sales";
import { naira } from "@/lib/demo-data";

function Metric({
  label,
  value,
  note,
  icon: Icon,
  positive,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Wallet;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="rounded-xl bg-brand-light p-2 text-brand">
          <Icon size={18} />
        </span>
      </div>
      <div className="text-2xl font-bold tracking-tight text-ink">{value}</div>
      <div className="mt-2 flex items-center gap-1 text-xs text-muted">
        {positive ? (
          <ArrowUpRight size={14} className="text-brand" />
        ) : (
          <ArrowDownRight size={14} />
        )}{" "}
        {note}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { sales, addSale, confirmSale, metrics } = useSales();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar />
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Merchant
                account active
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-ink">
                Good morning, Adeola
              </h1>
              <p className="mt-2 text-sm text-muted">
                Here&apos;s what&apos;s happening with your business today.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/credit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink hover:bg-canvas"
              >
                Credit profile
              </Link>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
              >
                <Plus size={17} /> Record a sale
              </button>
            </div>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric
              label="Confirmed sales"
              value={naira(metrics.total)}
              note="Across demo receipts"
              icon={Banknote}
              positive
            />
            <Metric
              label="Confirmed transactions"
              value={String(metrics.count)}
              note="Customer-confirmed receipts"
              icon={ReceiptText}
              positive
            />
            <Metric
              label="Awaiting confirmation"
              value={String(metrics.pending)}
              note="Receipts to be co-signed"
              icon={ShieldCheck}
            />
            <Metric
              label="Average sale"
              value={naira(metrics.average)}
              note="Confirmed transactions"
              icon={Wallet}
            />
          </section>

          <section className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft md:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-ink">Sales activity</h2>
                  <p className="mt-1 text-xs text-muted">
                    Your recent recorded transactions
                  </p>
                </div>
                <span className="rounded-lg bg-canvas px-3 py-2 text-xs font-medium text-muted">
                  Recent
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs text-muted">
                      <th className="pb-3 font-medium">Receipt</th>
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Payment</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map((sale) => (
                      <tr
                        key={sale.id}
                        className="border-b border-border/60 last:border-0"
                      >
                        <td className="py-4">
                          <div className="font-semibold text-ink">{sale.id}</div>
                          <div className="mt-1 text-[11px] text-muted">
                            {sale.description}
                          </div>
                        </td>
                        <td className="py-4 text-xs text-muted">
                          {sale.customer}
                        </td>
                        <td className="py-4">
                          <span className="rounded-lg bg-canvas px-2 py-1 text-[11px]">
                            {sale.method}
                          </span>
                        </td>
                        <td className="py-4 font-semibold text-ink">
                          {naira(sale.amount)}
                        </td>
                        <td className="py-4">
                          {sale.status === "CONFIRMED" ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                              <BadgeCheck size={14} /> Confirmed
                            </span>
                          ) : (
                            <button
                              onClick={() => confirmSale(sale.id)}
                              className="rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700 hover:bg-amber-100"
                            >
                              Demo: confirm
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[11px] leading-5 text-muted">
                Demo data only. The “Demo: confirm” action simulates confirmation
                and is not customer authentication.
              </p>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl bg-[#0F3D2A] p-6 text-white shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/70">
                    Witty credit profile
                  </span>
                  <ShieldCheck size={20} className="text-emerald-300" />
                </div>
                <div className="mt-6 text-4xl font-bold">Building</div>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Your confirmed sales are creating a verifiable business
                  history.
                </p>
                <div className="mt-6 rounded-xl bg-white/10 p-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Confirmed receipts</span>
                    <span>{metrics.count}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-emerald-300"
                      style={{
                        width: `${Math.min(metrics.count * 10, 100)}%`,
                      }}
                    />
                  </div>
                  <div className="mt-2 text-[10px] text-white/55">
                    Illustrative activity indicator, not a credit score.
                  </div>
                </div>
                <Link
                  href="/credit"
                  className="mt-5 inline-flex text-sm font-semibold text-emerald-200 hover:underline"
                >
                  View credit profile →
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
                <div className="flex items-center gap-2">
                  <div className="rounded-xl bg-brand-light p-2 text-brand">
                    <Wallet size={17} />
                  </div>
                  <h3 className="font-bold text-ink">Working capital</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Build a consistent, customer-confirmed sales history before
                  requesting working capital.
                </p>
                <Link
                  href="/loans"
                  className="mt-4 inline-flex rounded-xl border border-border px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas"
                >
                  Explore working capital
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      {showForm && (
        <SaleForm
          onClose={() => setShowForm(false)}
          onSubmit={(sale) => {
            addSale(sale);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
