import Link from "next/link";

export default function SubscriptionPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Piano e Accesso</h1>
      <p className="text-slate-600 mb-8">
        La piattaforma è in Accesso Anticipato 100% gratuito per tutti i primi utenti.
      </p>

      <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-xl shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Accesso Anticipato (Early Access)</h2>
            <p className="text-slate-500 text-sm">
              Tutte le funzionalità AI sbloccate gratuitamente senza carta di credito
            </p>
          </div>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            Gratis
          </span>
        </div>

        <div className="text-3xl font-bold text-slate-900 mb-6">
          0 € <span className="text-sm font-normal text-slate-500">Accesso gratuito</span>
        </div>

        <Link
          href="/dashboard"
          className="block text-center w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
        >
          Accesso già attivo — Vai alla Dashboard
        </Link>
      </div>
    </div>
  );
}
