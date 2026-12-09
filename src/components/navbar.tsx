"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-base font-bold text-white">
            w
          </div>
          <span className="text-lg font-bold tracking-tight text-ink">
            Witty
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          <a href="#how-it-works" className="hover:text-ink">
            How it works
          </a>
          <a href="#for-merchants" className="hover:text-ink">
            Merchants
          </a>
          <a href="#for-lenders" className="hover:text-ink">
            Lenders
          </a>
          <Link href="/dashboard" className="hover:text-ink">
            Dashboard
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-slate-50"
          >
            Sign in
          </Link>
          <Link
            href="/onboard"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            Open a shop
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-muted md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium">
            <a href="#how-it-works" onClick={() => setOpen(false)}>
              How it works
            </a>
            <a href="#for-merchants" onClick={() => setOpen(false)}>
              Merchants
            </a>
            <a href="#for-lenders" onClick={() => setOpen(false)}>
              Lenders
            </a>
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
            <Link
              href="/onboard"
              className="mt-2 rounded-full bg-ink px-5 py-3 text-center font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Open a shop
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
