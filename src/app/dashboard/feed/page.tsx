"use client";

import { useState } from "react";

type Lead = {
  id: number | string;
  username: string;
  post: string;
  intentScore: number;
  explanation: string;
  draftReply: string;
};

const initialLeads: Lead[] = [
  {
    id: 1,
    username: "@marco_ecommerce",
    post: "Qualcuno conosce un'agenzia SEO seria per un e-commerce B2B? Budget pronto per partire subito.",
    intentScore: 95,
    explanation: "Utente sta cercando attivamente un fornitore con budget già stanziato.",
    draftReply:
      "Ciao Marco! Seguiamo proprio e-commerce B2B su SEO tecnica e contenuti ad alta conversione. Se vuoi ti mando 2 casi studio simili in DM!",
  },
];

export default function FeedPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [keyword, setKeyword] = useState("");
  const [businessDesc, setBusinessDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<number | string | null>(null);

  const handleGenerateLeads = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        keyword: keyword.trim(),
        desc: businessDesc.trim() || keyword.trim(),
      });

      const res = await fetch(`/api/analyze-leads?${params.toString()}`, {
        method: "GET",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Errore durante l'analisi AI");
      }

      const rawList = Array.isArray(data.leads) ? data.leads : [];

      if (rawList.length > 0) {
        const formatted: Lead[] = rawList.map((item: Record<string, unknown>, idx: number) => ({
          id: `${Date.now()}-${idx}`,
          username: String(item.username || `@cliente_${idx + 1}`),
          post: String(item.post || ""),
          intentScore: Number(item.intentScore || 90),
          explanation: String(item.explanation || "Alta intenzione d'acquisto rilevata dall'AI."),
          draftReply: String(item.draftReply || ""),
        }));
        setLeads(formatted);
      } else {
        setError("Nessun risultato generato. Prova con un'altra parola chiave!");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Errore di connessione con l'AI";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: number | string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Feed Lead AI</h1>
        <p className="text-slate-600">
          Inserisci cosa offri e una parola chiave: l&apos;Intelligenza Artificiale simula potenziali clienti interessati e scrive le risposte per te.
        </p>
      </div>

      <form
        onSubmit={handleGenerateLeads}
        className="bg-white rounded-xl border border-slate-200 p-6 mb-8 shadow-sm space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Parola chiave da cercare *
            </label>
            <input
              type="text"
              required
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Es. cerco web designer, agenzia marketing..."
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              La tua attività (opzionale)
            </label>
            <input
              type="text"
              value={businessDesc}
              onChange={(e) => setBusinessDesc(e.target.value)}
              placeholder="Es. Creazione siti web e e-commerce"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition cursor-pointer"
        >
          {loading ? "Analisi AI in corso..." : "✨ Genera Lead e Risposte con AI"}
        </button>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
            {error}
          </p>
        )}
      </form>

      <div className="space-y-6">
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-blue-600">{lead.username}</span>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                Intent Score: {lead.intentScore}%
              </span>
            </div>

            <p className="text-slate-800 text-base mb-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
              &ldquo;{lead.post}&rdquo;
            </p>

            <p className="text-xs text-slate-500 mb-4">
              <strong>Analisi AI:</strong> {lead.explanation}
            </p>

            <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-blue-800 uppercase">
                  Bozza risposta pronta
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(lead.id, lead.draftReply)}
                  className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md font-medium transition"
                >
                  {copiedId === lead.id ? "✓ Copiata!" : "Copia risposta"}
                </button>
              </div>
              <p className="text-sm text-slate-700">{lead.draftReply}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
