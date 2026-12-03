"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard/feed", label: "Feed Lead in tempo reale", icon: "📡" },
  { href: "/dashboard/campaigns", label: "Campagne & Keyword", icon: "🎯" },
  { href: "/dashboard/settings", label: "Impostazioni Profilo Aziendale", icon: "🏢" },
  { href: "/dashboard/subscription", label: "Piano e Accesso", icon: "💳" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between p-6 border-r border-slate-800">
      <div>
        <Link href="/" className="flex items-center gap-3 mb-10">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">
            RV
          </div>
          <span className="text-xl font-bold tracking-tight">RadarVendite AI</span>
        </Link>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-slate-800 text-xs text-slate-400">
        RadarVendite AI • Early Access
      </div>
    </aside>
  );
}
