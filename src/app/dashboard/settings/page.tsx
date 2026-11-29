"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [form, setForm] = useState({
    companyName: "Agenzia SEO Pro",
    whatWeSell: "Agenzia SEO specializzata in e-commerce Shopify e WooCommerce",
    idealTarget: "Founder e marketing manager di e-commerce con fatturato >500k€",
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Impostazioni Profilo Aziendale</h1>
      <p className="text-slate-600 mb-8">Queste informazioni aiutano l'AI a generare risposte più personalizzate.</p>

      <div className="bg-white rounded-xl border p-6 max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nome Azienda</label>
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Cosa vende</label>
          <textarea
            value={form.whatWeSell}
            onChange={(e) => setForm({ ...form, whatWeSell: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Target ideale</label>
          <textarea
            value={form.idealTarget}
            onChange={(e) => setForm({ ...form, idealTarget: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
          />
        </div>
        <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
          Salva modifiche
        </button>
      </div>
    </div>
  );
}
