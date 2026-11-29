"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard/feed", label: "Feed Lead in tempo reale", icon: "📡" },
  { href: "/dashboard/campaigns", label: "Campagne & Keyword", icon: "🎯" },
  { href: "/dashboard/settings", label: "Impostazioni Profilo Aziendale", icon: "🏢" },
  { href: "/dashboard/subscription", label: "Abbonamento", icon: "💳" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">LR</div>
          <span className="font-semibold text-lg">LeadRadar AI</span>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
              pathname === item.href
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t text-xs text-slate-500">
        MVP • Dati mock
      </div>
    </aside>
  );
}
