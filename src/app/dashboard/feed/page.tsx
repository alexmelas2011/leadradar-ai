"use client";

import { useState } from "react";

const mockLeads = [
  {
    id: 1,
    username: "@marco_ecommerce",
    post: "Qualcuno conosce un'agenzia SEO seria per e-commerce Shopify? Siamo bloccati da mesi sul traffico organico.",
    intentScore: 95,
    explanation: "Utente sta cercando attivamente un fornitore di servizi SEO per il proprio e-commerce. Alto intento d'acquisto.",
    draftReply: "Ciao Marco! Siamo un'agenzia specializzata in SEO per e-commerce Shopify. Abbiamo aiutato diversi store a raddoppiare il traffico organico in 90 giorni. Ti va di fare una call veloce per vedere se possiamo aiutarti?",
    postUrl: "https://x.com/marco_ecommerce/status/123456789",
  },
  {
    id: 2,
    username: "@lucia_startup",
    post: "Cerchiamo un tool di lead generation B2B che monitori Twitter in tempo reale. Qualcuno ha esperienze?",
    intentScore: 88,
    explanation: "Richiesta esplicita di un tool di lead gen basato su social. Match perfetto con LeadRadar.",
    draftReply: "Ciao Lucia! LeadRadar AI fa esattamente questo: monitora X 24/7 e ti porta solo i lead con alto intento d'acquisto, con bozze di risposta già pronte. Vuoi che ti mostri una demo?",
    postUrl: "https://x.com/lucia_startup/status/987654321",
  },
  {
    id: 3,
    username: "@tech_founder",
    post: "Il nostro outbound è morto. Serve qualcosa che intercetti le conversazioni mentre le persone stanno cercando soluzioni.",
    intentScore: 76,
    explanation: "Frustrazione con outbound tradizionale e apertura verso inbound/social listening.",
    draftReply: "Capisco perfettamente. Molti founder stanno passando da cold outreach a intercettare le conversazioni già in corso. LeadRadar AI fa proprio questo su X. Ti mando un link per provarlo?",
    postUrl: "https://x.com/tech_founder/status/555555555",
  },
];

function IntentBadge({ score }: { score: number }) {
  const color = score >= 90 ? "bg-green-100 text-green-800" : score >= 75 ? "bg-yellow-100 text-yellow-800" : "bg-orange-100 text-orange-800";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      Intento {score >= 90 ? "Alto" : "Medio"}: {score}/100
    </span>
  );
}

export default function FeedPage() {
  const [leads, setLeads] = useState(mockLeads);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyReply = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const updateReply = (id: number, newReply: string) => {
    setLeads(leads.map(l => l.id === id ? { ...l, draftReply: newReply } : l));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Feed Lead in tempo reale</h1>
        <p className="text-slate-600 mt-1">Lead trovati dall'AI con bozze di risposta pronte.</p>
      </div>

      <div className="space-y-6">
        {leads.map((lead) => (
          <div key={lead.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="font-semibold text-slate-900">{lead.username}</span>
                <a href={lead.postUrl} target="_blank" rel="noopener noreferrer" className="ml-3 text-sm text-indigo-600 hover:underline">
                  Vedi post originale →
                </a>
              </div>
              <IntentBadge score={lead.intentScore} />
            </div>

            <p className="text-slate-700 bg-slate-50 p-4 rounded-lg mb-4 italic">"{lead.post}"</p>

            <div className="mb-4">
              <p className="text-sm font-medium text-slate-500 mb-1">Perché è un buon lead</p>
              <p className="text-slate-700">{lead.explanation}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">Bozza di risposta consigliata</p>
              <textarea
                value={lead.draftReply}
                onChange={(e) => updateReply(lead.id, e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px]"
              />
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => copyReply(lead.id, lead.draftReply)}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
                >
                  {copiedId === lead.id ? "Copiato!" : "Copia risposta"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
