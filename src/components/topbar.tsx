"use client";

import { Bell, ChevronDown, Menu } from "lucide-react";

export function Topbar({ title = "Merchant overview" }: { title?: string }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="flex h-[72px] items-center justify-between border-b border-border bg-white px-5 md:px-8">
      <div className="flex items-center gap-3">
        <Menu className="text-muted lg:hidden" size={20} />
        <div>
          <div className="text-sm font-semibold text-ink">{title}</div>
          <div className="text-xs text-muted">{today}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          aria-label="Notifications"
          className="relative rounded-xl border border-border p-2 text-muted hover:bg-canvas"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange-500" />
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-border px-2 py-1.5 hover:bg-canvas">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-brand-light text-xs font-bold text-brand">
            AM
          </div>
          <span className="hidden text-left sm:block">
            <span className="block text-xs font-semibold text-ink">
              Adeola Martins
            </span>
            <span className="block text-[10px] text-muted">Merchant</span>
          </span>
          <ChevronDown size={14} className="text-muted" />
        </button>
      </div>
    </header>
  );
}
