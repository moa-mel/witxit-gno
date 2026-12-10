
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Wallet } from "lucide-react";

import { useWallet } from "@/components/wallet-provider";
import { callGnoFunction } from "@/lib/wallet";
import { getMerchant, isMerchant, REALM_PATH } from "@/lib/gno";

export default function OnboardPage() {
  const router = useRouter();
  const { account, connect, connecting } = useWallet();

  const [displayName, setDisplayName] = useState("");
  const [shopName, setShopName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleConnect() {
    setError("");

    try {
      await connect();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not connect wallet."
      );
    }
  }

  async function handleRegister() {
    if (!displayName.trim() || !shopName.trim()) {
      setError("Enter your name and shop name.");
      return;
    }

    if (!account?.address) {
      setError("Connect your Adena wallet first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Prevent a second registration for the same wallet.
      const alreadyRegistered = await isMerchant(account.address);

      if (alreadyRegistered) {
        // The wallet already owns a merchant profile.
        await getMerchant(account.address);
        router.push("/dashboard");
        return;
      }

      // The contract signature is:
      // RegisterMerchant(displayName string, shopName string)
      const txHash = await callGnoFunction(
        account.address,
        REALM_PATH,
        "RegisterMerchant",
        [displayName.trim(), shopName.trim()]
      );

      if (!txHash) {
        throw new Error("The wallet did not return a transaction hash.");
      }

      // Verify that the registration is visible on-chain.
      let registered = false;

      for (let attempt = 0; attempt < 8; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 1500));

        try {
          registered = await isMerchant(account.address);

          if (registered) break;
        } catch {
          // Retry briefly while the transaction is being committed.
        }
      }

      if (!registered) {
        throw new Error(
          `Transaction submitted (${txHash}), but merchant registration could not yet be verified. Check the transaction before retrying.`
        );
      }

      await getMerchant(account.address);

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Merchant registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back
          </Link>

          <span className="font-bold text-ink">Witty</span>
          <span className="w-10" />
        </div>
      </header>

      <section className="mx-auto max-w-lg px-5 py-12">
        <div className="mb-8">
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
            Merchant registration
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink">
            Open your Witty shop
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Connect your Adena wallet and register your merchant profile
            directly on Gno.land.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
          <div className="mb-5">
            <h2 className="font-semibold text-ink">Your wallet</h2>

            {account ? (
              <div className="mt-3 rounded-xl bg-brand-light p-4">
                <div className="text-xs font-medium text-brand">
                  Connected wallet
                </div>

                <div className="mt-1 break-all text-sm font-semibold text-ink">
                  {account.address}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConnect}
                disabled={connecting}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-ink hover:bg-canvas disabled:opacity-50"
              >
                <Wallet size={17} />
                {connecting ? "Connecting..." : "Connect Adena wallet"}
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Your name
              </label>

              <input
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="e.g. Olaitan Akano"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Shop name
              </label>

              <input
                value={shopName}
                onChange={(event) => setShopName(event.target.value)}
                placeholder="e.g. Adeola Mini Mart"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleRegister}
            disabled={
              loading ||
              !account ||
              !displayName.trim() ||
              !shopName.trim()
            }
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Registering on Gno..." : "Register my shop"}
            {!loading && <ArrowRight size={16} />}
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-muted">
            Your wallet will ask you to approve the registration transaction.
            Your merchant profile is not created until the transaction is
            accepted and verified.
          </p>
        </div>
      </section>
    </main>
  );
}
