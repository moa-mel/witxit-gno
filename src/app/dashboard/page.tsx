
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  BadgeCheck,
  ReceiptText,
  ShieldCheck,
  Wallet,
  RefreshCw,
} from "lucide-react";

import { useWallet } from "@/components/wallet-provider";
import { useSales } from "@/hooks/use-sales";
import { formatCurrency } from "@/lib/demo-data";

function Metric({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Wallet;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="rounded-xl bg-brand-light p-2 text-brand">
          <Icon size={18} />
        </span>
      </div>

      <div className="text-2xl font-bold tracking-tight text-ink">
        {value}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { account, connect, connecting } = useWallet();

  const {
    merchant,
    sales,
    loading,
    error,
    refresh,
    metrics,
  } = useSales(account?.address);

  const [walletError, setWalletError] = useState("");

  async function handleConnect() {
    setWalletError("");

    try {
      await connect();
    } catch (err) {
      setWalletError(
        err instanceof Error ? err.message : "Wallet connection failed."
      );
    }
  }

  if (!account) {
    return (
      <main className="grid min-h-screen place-items-center bg-canvas px-5">
        <div className="w-full max-w-md rounded-3xl border border-border bg-white p-8 text-center shadow-soft">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand">
            <Wallet size={25} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-ink">
            Connect your merchant wallet
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Connect the Adena wallet you used to register your Witty shop.
            Your merchant profile and receipts will be loaded from Gno.
          </p>

          {walletError && (
            <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {walletError}
            </p>
          )}

          <button
            type="button"
            onClick={handleConnect}
            disabled={connecting}
            className="mt-6 w-full rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {connecting ? "Connecting..." : "Connect Adena"}
          </button>
        </div>
      </main>
    );
  }

  if (loading && !merchant) {
    return (
      <main className="grid min-h-screen place-items-center bg-canvas">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-brand" size={26} />
          <p className="mt-4 text-sm text-muted">
            Loading your merchant profile from Gno...
          </p>
        </div>
      </main>
    );
  }

  if (error && !merchant) {
    return (
      <main className="grid min-h-screen place-items-center bg-canvas px-5">
        <div className="w-full max-w-md rounded-2xl border border-border bg-white p-7">
          <h1 className="text-xl font-bold text-ink">
            Could not load your shop
          </h1>

          <p className="mt-3 break-words text-sm leading-6 text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!merchant) {
    return (
      <main className="grid min-h-screen place-items-center bg-canvas px-5">
        <div className="w-full max-w-md rounded-3xl border border-border bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-ink">
            No merchant profile found
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted">
            This wallet does not appear to have a registered Witty merchant
            profile on the configured Gno realm.
          </p>

          <Link
            href="/onboard"
            className="mt-6 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white"
          >
            Register your shop
          </Link>
        </div>
      </main>
    );
  }

  const currency = sales[0]?.currency || "NGN";

  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="text-xl font-bold text-ink">
            witty
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted sm:block">
              {account.address}
            </span>

            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-sm font-semibold text-ink hover:bg-canvas"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              On-chain merchant
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-ink">
              Welcome, {merchant.DisplayName}
            </h1>

            <p className="mt-2 text-sm text-muted">
              Here is the latest activity for {merchant.ShopName}.
            </p>
          </div>

          <Link
            href="/sales"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            <ReceiptText size={17} />
            Sales & receipts
          </Link>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric
            label="Confirmed sales"
            value={formatCurrency(metrics.total, currency)}
            icon={Banknote}
          />

          <Metric
            label="Confirmed receipts"
            value={String(metrics.count)}
            icon={BadgeCheck}
          />

          <Metric
            label="Awaiting confirmation"
            value={String(metrics.pending)}
            icon={ShieldCheck}
          />

          <Metric
            label="Average confirmed sale"
            value={formatCurrency(metrics.average, currency)}
            icon={Wallet}
          />
        </section>

        <section className="mt-6 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-ink">Sales activity</h2>
                <p className="mt-1 text-xs text-muted">
                  Receipts retrieved from your Witty Gno realm
                </p>
              </div>

              <span className="rounded-lg bg-canvas px-3 py-2 text-xs text-muted">
                {sales.length} receipts
              </span>
            </div>

            {error && (
              <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {sales.length === 0 ? (
              <div className="rounded-2xl bg-canvas px-5 py-12 text-center">
                <ReceiptText
                  size={30}
                  className="mx-auto text-muted"
                />

                <h3 className="mt-4 font-semibold text-ink">
                  No sales recorded yet
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Your receipts will appear here after they are recorded
                  on-chain.
                </p>

                <Link
                  href="/sales"
                  className="mt-5 inline-flex rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Go to sales
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[570px] text-left text-sm">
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
                          <div className="font-semibold text-ink">
                            {sale.id}
                          </div>
                          <div className="mt-1 text-[11px] text-muted">
                            {sale.description}
                          </div>
                          <div className="mt-1 text-[10px] text-muted">
                            {sale.createdAt}
                          </div>
                        </td>

                        <td className="py-4 text-xs text-muted">
                          <span className="break-all">
                            {sale.customer}
                          </span>
                        </td>

                        <td className="py-4">
                          <span className="rounded-lg bg-canvas px-2 py-1 text-[11px]">
                            {sale.method}
                          </span>
                        </td>

                        <td className="py-4 font-semibold text-ink">
                          {formatCurrency(sale.amount, sale.currency)}
                        </td>

                        <td className="py-4">
                          {sale.status === "CONFIRMED" ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                              <BadgeCheck size={14} />
                              Confirmed
                            </span>
                          ) : (
                            <span className="rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700">
                              Awaiting confirmation
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl bg-[#0F3D2A] p-6 text-white shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/70">
                  Merchant profile
                </span>
                <ShieldCheck size={20} className="text-emerald-300" />
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                {merchant.ShopName}
              </h2>

              <p className="mt-2 break-all text-xs text-white/60">
                {merchant.Address}
              </p>

              <div className="mt-6 border-t border-white/15 pt-4">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Account status</span>
                  <span>{merchant.Active ? "Active" : "Inactive"}</span>
                </div>

                <div className="mt-3 flex justify-between text-xs">
                  <span className="text-white/70">Registered at block</span>
                  <span>{merchant.CreatedAtHeight}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h3 className="font-bold text-ink">Your credit history</h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                Your customer-confirmed sales build your merchant activity
                history.
              </p>

              <Link
                href="/credit"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                View credit profile <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
