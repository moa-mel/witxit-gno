import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CheckCircle2,
  FileText,
  Shield,
  Smartphone,
  Store,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ReceiptCard } from "@/components/receipt-card";
import { TrustScoreCard } from "@/components/trust-score-card";
import { WorkingCapitalCard } from "@/components/working-capital-card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:items-center md:px-8 md:pt-24 lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Built on Gno.land · Hackathon MVP
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Every sale
              <br />
              becomes <span className="text-brand">credit.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Small shops make sales all day and still can&apos;t borrow, because
              nobody can see those sales. Witty records every one, cash
              included, as a receipt the customer co-signs on Gno.land. That
              record becomes a score lenders can check, and working capital that
              pays itself back from the next sales.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/onboard"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
              >
                Open a shop, free <ArrowRight size={16} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-slate-50"
              >
                See how it works
              </a>
            </div>

            <p className="mt-5 text-sm text-muted">
              No wallet needed for customers. One-tap confirmation.{" "}
              <Link href="/onboard" className="font-medium text-brand hover:underline">
                Try it in 3 minutes
              </Link>
            </p>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <ReceiptCard confirmed />
          </div>
        </div>

        {/* Marquee strip */}
        <div className="border-y border-border bg-white/60 py-3">
          <div className="flex animate-none justify-center gap-8 overflow-hidden text-xs font-medium text-muted">
            {[
              "Gno.land",
              "Customer-confirmed",
              "Cash + digital",
              "Open score",
              "Working capital",
              "ISO-ready exports",
              "Merchant-first",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-brand/60" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── One simple flow ──────────────────────────────────── */}
      <section id="how-it-works" className="section-gradient py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              One simple flow for the whole shop
            </h2>
            <p className="mt-4 text-muted">
              Take money however customers pay, prove every sale, and turn that
              proof into capital.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Record cash */}
            <div className="rounded-3xl border border-border bg-white p-6 shadow-soft">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand">
                <Smartphone size={20} />
              </div>
              <h3 className="text-lg font-bold text-ink">
                Record cash sales the customer confirms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Type the amount in naira, cedis or shillings. Your customer
                scans and taps once. The receipt is on-chain in seconds.
              </p>
              <div className="mt-6">
                <ReceiptCard variant="compact" confirmed amount={15000} />
              </div>
            </div>

            {/* Accept digital */}
            <div className="rounded-3xl border border-border bg-white p-6 shadow-soft">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand">
                <Wallet size={20} />
              </div>
              <h3 className="text-lg font-bold text-ink">
                Accept digital payments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Paid on-chain? It records against the merchant profile
                automatically and counts more heavily toward the score.
              </p>
              <div className="mt-6 rounded-2xl border border-border bg-slate-50 p-5">
                <div className="text-xs text-muted">Paying</div>
                <div className="mt-1 font-semibold text-ink">Kemi Fabrics</div>
                <div className="mt-4 text-2xl font-bold text-ink">$24.00</div>
                <div className="mt-1 text-xs text-muted">via Gno.land</div>
                <button className="mt-4 w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white">
                  Pay
                </button>
              </div>
            </div>

            {/* Capital */}
            <div className="rounded-3xl border border-border bg-white p-6 shadow-soft">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand">
                <Banknote size={20} />
              </div>
              <h3 className="text-lg font-bold text-ink">
                Capital that repays itself
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                While an advance is open, a fixed share of every new sale flows
                back to the pool automatically.
              </p>
              <div className="mt-6">
                <WorkingCapitalCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Statements + Score ───────────────────────────────── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand">
              <FileText size={20} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Statements banks already read
            </h2>
            <p className="mt-3 text-muted">
              Download CSV or structured exports. Each entry carries its
              Gno.land transaction hash so anyone can recheck the source.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-slate-950 p-5 font-mono text-xs text-emerald-300">
              <div className="text-slate-400">{"<Ntry>"}</div>
              <div className="pl-3">
                {'<Amt Ccy="USD">24.00</Amt>'}
              </div>
              <div className="pl-3">{"<Sts>BOOK</Sts>"}</div>
              <div className="pl-3">
                {"<AcctSvcrRef>0x87a4…e860</AcctSvcrRef>"}
              </div>
              <div className="text-slate-400">{"</Ntry>"}</div>
            </div>
          </div>

          <div>
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand">
              <Shield size={20} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              A score anyone can recheck
            </h2>
            <p className="mt-3 text-muted">
              Open formula, on-chain inputs, a weekly hash checkpoint. Lenders
              don&apos;t have to trust us.
            </p>
            <div className="mt-6">
              <TrustScoreCard />
            </div>
          </div>
        </div>
      </section>

      {/* ── Three steps ──────────────────────────────────────── */}
      <section className="section-gradient py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Three steps from first sale to first advance
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Build a record",
                body: "Every sale, cash or digital, becomes a receipt the customer confirmed. All of them are recorded on Gno.land.",
              },
              {
                step: "02",
                title: "Earn a score",
                body: "An open formula weighs sales, distinct customers, regulars and consistency. Fake customers buy very little.",
              },
              {
                step: "03",
                title: "Take an advance",
                body: "Sized from confirmed activity and paid back automatically from a share of each new sale. Each repaid loan improves your limit.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-border bg-white p-7 shadow-soft"
              >
                <div className="text-sm font-bold text-brand">{item.step}</div>
                <h3 className="mt-3 text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For merchants / lenders ──────────────────────────── */}
      <section id="for-merchants" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
          <div className="rounded-3xl border border-border bg-canvas p-8 shadow-soft">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
              <Store size={22} />
            </div>
            <h3 className="text-2xl font-bold text-ink">For merchants</h3>
            <p className="mt-2 text-muted">
              Your sales already prove you&apos;re good for it. Stalls, salons,
              tailors, pharmacies and phone shops use Witty to make every sale
              count toward capital.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "Record cash + digital sales in seconds",
                "Customer one-tap confirmation",
                "Transparent activity metrics",
                "Working capital that auto-repays",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/onboard"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Open your shop <ArrowRight size={15} />
            </Link>
          </div>

          <div id="for-lenders" className="rounded-3xl border border-border bg-canvas p-8 shadow-soft">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
              <BadgeCheck size={22} />
            </div>
            <h3 className="text-2xl font-bold text-ink">For lenders</h3>
            <p className="mt-2 text-muted">
              Underwrite on evidence you can check yourself. Microfinance banks,
              cooperatives and on-chain lenders can read the same proof, straight
              from the chain.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "Open, recomputable trust score",
                "On-chain receipt history",
                "Weekly hash checkpoints",
                "CSV / structured exports",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-slate-50"
            >
              View sample profile <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="bg-ink py-20 text-white md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to turn your sales into credit?
          </h2>
          <p className="mt-4 text-white/70">
            Open a shop in under a minute. No wallet required for customers, no
            paperwork, no fee to record sales.
          </p>
          <Link
            href="/onboard"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Open a shop, free <ArrowRight size={16} />
          </Link>
          <p className="mt-6 text-xs text-white/50">
            Running on Gno.land · Customer-confirmed sales records · Working
            capital that repays itself
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-border bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted md:flex-row md:px-8">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
              w
            </div>
            <span className="font-semibold text-ink">Witty</span>
          </div>
          <p>© 2026 Witty · Built on Gno.land · Hackathon MVP</p>
          <div className="flex gap-5">
            <Link href="/dashboard" className="hover:text-ink">
              Dashboard
            </Link>
            <a
              href="https://github.com/moa-mel/witxit-gno"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
