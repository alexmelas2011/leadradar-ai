"use client";

import { useState } from "react";

export default function CampaignsPage() {
  const [keywords, setKeywords] = useState(["agenzia SEO e-commerce", "lead generation B2B", "tool monitoraggio Twitter"]);
  const [newKeyword, setNewKeyword] = useState("");

  const addKeyword = () => {
    if (newKeyword.trim()) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword("");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Campagne & Keyword</h1>
      <p className="text-slate-600 mb-8">Gestisci le parole chiave che l'AI monitora 24/7.</p>

      <div className="bg-white rounded-xl border p-6 max-w-2xl">
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            placeholder="Aggiungi una nuova keyword..."
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
            onKeyDown={(e) => e.key === "Enter" && addKeyword()}
          />
          <button onClick={addKeyword} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Aggiungi
          </button>
        </div>

        <div className="space-y-2">
          {keywords.map((kw, i) => (
            <div key={i} className="flex items-center justify-between bg-slate-50 px-4 py-3 rounded-lg">
              <span>{kw}</span>
              <button
                onClick={() => setKeywords(keywords.filter((_, idx) => idx !== i))}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Rimuovi
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
