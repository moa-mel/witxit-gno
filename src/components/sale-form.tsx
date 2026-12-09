"use client";

import { FormEvent, useState } from "react";
import { X } from "lucide-react";
import type { PaymentMethod } from "@/types";

export function SaleForm({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (sale: {
    amount: number;
    method: PaymentMethod;
    customer: string;
    description: string;
  }) => void;
}) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("CASH");
  const [customer, setCustomer] = useState("");
  const [description, setDescription] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0 || !customer.trim()) return;
    onSubmit({
      amount: numericAmount,
      method,
      customer: customer.trim(),
      description: description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <form
        onSubmit={submit}
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-elevated"
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink">Record a sale</h2>
            <p className="mt-1 text-sm text-muted">
              Create a receipt for your customer to confirm.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl p-2 text-muted hover:bg-canvas"
          >
            <X size={19} />
          </button>
        </div>

        <label className="mb-2 block text-sm font-semibold text-ink">
          Sale amount (NGN)
        </label>
        <div className="mb-5 flex items-center rounded-xl border border-border px-4 focus-within:border-brand">
          <span className="text-muted">₦</span>
          <input
            required
            min="1"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="15,000"
            className="w-full border-0 bg-transparent px-3 py-3 outline-none"
          />
        </div>

        <label className="mb-2 block text-sm font-semibold text-ink">
          Description
        </label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Groceries, household supplies"
          className="mb-5 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand"
        />

        <label className="mb-2 block text-sm font-semibold text-ink">
          Customer wallet address
        </label>
        <input
          required
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Customer's wallet address"
          className="mb-5 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand"
        />

        <label className="mb-2 block text-sm font-semibold text-ink">
          Payment method
        </label>
        <div className="mb-6 grid grid-cols-2 gap-3">
          {(["CASH", "DIGITAL"] as const).map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => setMethod(value)}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                method === value
                  ? "border-brand bg-brand-light text-brand"
                  : "border-border text-muted hover:bg-canvas"
              }`}
            >
              {value === "CASH" ? "Cash" : "Digital"}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-canvas p-3 text-xs leading-5 text-muted">
          Demo mode: this form creates a local preview receipt. It does not
          submit a blockchain transaction yet.
        </div>

        <button
          type="submit"
          className="mt-5 w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Create receipt
        </button>
      </form>
    </div>
  );
}
