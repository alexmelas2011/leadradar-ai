export default function SubscriptionPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Abbonamento</h1>
      <p className="text-slate-600 mb-8">Gestisci il tuo piano LeadRadar AI.</p>

      <div className="bg-white rounded-xl border p-8 max-w-md">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-semibold">Piano Pro</h2>
            <p className="text-slate-500">20 keyword • Export CSV</p>
          </div>
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Attivo</span>
        </div>
        <div className="text-3xl font-bold mb-6">499€<span className="text-base font-normal text-slate-500">/mese</span></div>
        <button className="w-full py-3 border border-slate-300 rounded-lg hover:bg-slate-50 font-medium">
          Gestisci abbonamento
        </button>
      </div>
    </div>
  );
}
