"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Smartphone, Wallet } from "lucide-react";

export default function OnboardPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [method, setMethod] = useState<"phone" | "wallet" | null>(null);
  const [shopName, setShopName] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");

  const canContinueStep1 = method !== null;
  const canOpen =
    shopName.trim().length >= 2 && category.trim().length > 0;

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top bar */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> Back
          </Link>
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
              w
            </div>
            <span className="text-sm font-semibold text-ink">Witty</span>
          </div>
          <div className="w-12" />
        </div>
      </header>

      <main className="mx-auto max-w-lg px-5 py-10">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-medium text-muted">
            <span>Step {step} of 2</span>
            <span className="rounded-full bg-brand-light px-2.5 py-1 text-brand">
              Secured on Gno.land
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: step === 1 ? "50%" : "100%" }}
            />
          </div>
        </div>

        {step === 1 && (
          <>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Open your Witty shop
            </h1>
            <p className="mt-2 text-muted">
              Free, under a minute, and no crypto needed to start recording
              sales.
            </p>

            <p className="mt-8 text-sm font-semibold text-ink">
              How do you want to sign in?
            </p>

            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={() => setMethod("phone")}
                className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition ${
                  method === "phone"
                    ? "border-brand bg-brand-light/50 ring-2 ring-brand/20"
                    : "border-border bg-white hover:border-slate-300"
                }`}
              >
                <div
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                    method === "phone"
                      ? "bg-brand text-white"
                      : "bg-slate-100 text-muted"
                  }`}
                >
                  <Smartphone size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink">Use this phone</div>
                  <div className="mt-0.5 text-sm text-muted">
                    No wallet, no fees
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    A secure key is created on this phone. Witty pays the
                    network fees for you.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMethod("wallet")}
                className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition ${
                  method === "wallet"
                    ? "border-brand bg-brand-light/50 ring-2 ring-brand/20"
                    : "border-border bg-white hover:border-slate-300"
                }`}
              >
                <div
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                    method === "wallet"
                      ? "bg-brand text-white"
                      : "bg-slate-100 text-muted"
                  }`}
                >
                  <Wallet size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink">Connect wallet</div>
                  <div className="mt-0.5 text-sm text-muted">Adena / Gno wallet</div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Best if you also want to receive on-chain payments and link
                    a Gno name.
                  </p>
                </div>
              </button>
            </div>

            <button
              type="button"
              disabled={!canContinueStep1}
              onClick={() => setStep(2)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-semibold text-white transition enabled:hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue <ArrowRight size={16} />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft size={15} /> Back
            </button>

            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Tell us about your shop
            </h1>
            <p className="mt-2 text-muted">
              Your shop name and city are public on Gno.land. Leave out personal
              details.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Shop name
                </label>
                <input
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="e.g. Adeola Mini Mart"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  What do you sell?
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
                >
                  <option value="">Select a category</option>
                  <option value="groceries">Groceries & provisions</option>
                  <option value="fashion">Fashion & tailoring</option>
                  <option value="phones">Phones & accessories</option>
                  <option value="pharmacy">Pharmacy & health</option>
                  <option value="salon">Salon & beauty</option>
                  <option value="food">Food & restaurant</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  City (optional)
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Lagos"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
                />
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              Once your shop is open, you type sale amounts on the Sell screen.
              Customers confirm with one tap. No app download required for them.
            </p>

            <Link
              href="/dashboard"
              className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition ${
                canOpen
                  ? "bg-brand hover:bg-brand-dark"
                  : "pointer-events-none bg-brand/40"
              }`}
            >
              Open my shop <ArrowRight size={16} />
            </Link>
          </>
        )}
      </main>
    </div>
  );
}
