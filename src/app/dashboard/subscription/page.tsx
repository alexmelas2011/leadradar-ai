export default function SubscriptionPage() {
  const stripePaymentLink = "https://buy.stripe.com/test_fZudRa3uHfur5t2gz297G00";

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Abbonamento</h1>
      <p className="text-slate-600 mb-8">Gestisci il tuo piano e la fatturazione di LeadRadar AI.</p>

      <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-xl shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Piano Pro</h2>
            <p className="text-slate-500 text-sm">Lead illimitati e risposte AI istantanee</p>
          </div>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            Attivo
          </span>
        </div>

        <div className="text-3xl font-bold text-slate-900 mb-6">
          499 € <span className="text-sm font-normal text-slate-500">/ mese</span>
        </div>

        <a
          href={stripePaymentLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
        >
          Attiva o Gestisci Abbonamento
        </a>
      </div>
    </div>
  );
}
