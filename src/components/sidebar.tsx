"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  BadgeCheck,
  LayoutDashboard,
  Settings,
  Store,
  Wallet,
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/sales", label: "Sales & receipts", icon: ArrowLeftRight },
  { href: "/credit", label: "Credit profile", icon: BadgeCheck },
  { href: "/loans", label: "Working capital", icon: Wallet },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border bg-white px-5 py-7 lg:flex lg:flex-col">
      <Link href="/" className="mb-10 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-lg font-bold text-white">
          w
        </div>
        <div>
          <div className="text-xl font-bold tracking-tight text-ink">witty</div>
          <div className="text-xs text-muted">Every sale becomes credit.</div>
        </div>
      </Link>

      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
        Workspace
      </div>

      <nav className="space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                active
                  ? "bg-brand-light text-brand"
                  : "text-muted hover:bg-canvas hover:text-ink"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl bg-canvas p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
          <Store size={16} /> Adeola Mini Mart
        </div>
        <p className="text-xs leading-5 text-muted">
          Merchant workspace · Demo mode
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted">
          <Settings size={14} /> Settings
        </div>
      </div>
    </aside>
  );
}
