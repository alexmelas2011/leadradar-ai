import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navbar */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">LR</div>
              <span className="text-xl font-semibold text-slate-900">LeadRadar AI</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="#pricing" className="text-slate-600 hover:text-slate-900">Prezzi</Link>
              <Link href="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                Accedi alla Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
          Trova clienti pronti a comprare<br />
          <span className="text-indigo-600">prima della tua concorrenza</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          LeadRadar AI monitora in tempo reale le discussioni su X (Twitter) e sul web, filtra il rumore e genera risposte commerciali personalizzate per te.
        </p>
        <Link href="/dashboard" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-lg hover:shadow-xl transition">
          Inizia la prova gratuita
        </Link>
      </section>

      {/* Come funziona */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Come funziona</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Configura la tua campagna", desc: "Inserisci parole chiave e una descrizione del tuo business. L'AI capisce cosa cerchi." },
            { step: "2", title: "Monitoraggio 24/7", desc: "L'AI scansiona X e il web in tempo reale e filtra solo chi sta cercando un fornitore." },
            { step: "3", title: "Ricevi lead e risposte", desc: "Ottieni il lead con punteggio di intento e una bozza di risposta pronta da inviare." },
          ].map((item) => (
            <div key={item.step} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold mb-4">{item.step}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-slate-50">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Piani mensili</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { name: "Starter", price: "199€", features: ["5 keyword", "Monitoraggio base", "Feed lead in tempo reale"], popular: false },
            { name: "Pro", price: "499€", features: ["20 keyword", "Export CSV", "Bozze AI avanzate", "Supporto prioritario"], popular: true },
            { name: "Agency", price: "999€", features: ["Keyword illimitate", "Multi-account", "API access", "Account manager"], popular: false },
          ].map((plan) => (
            <div key={plan.name} className={`bg-white p-8 rounded-2xl border ${plan.popular ? "border-indigo-600 ring-2 ring-indigo-600" : "border-slate-200"} shadow-sm relative`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">Più popolare</div>}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold mb-6">{plan.price}<span className="text-lg font-normal text-slate-500">/mese</span></div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-700">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
           <Link href="/dashboard" className="block text-center 
    bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                Inizia ora
              </Link>

            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} LeadRadar AI. Tutti i diritti riservati.
      </footer>
    </div>
  );
}
