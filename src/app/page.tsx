import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Navbar */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              RV
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              RadarVendite AI
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Accesso Gratis
            </Link>
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Accedi alla Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          Accesso Anticipato 100% Gratuito
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
          Trova clienti pronti a comprare con l&apos;{" "}
          <span className="text-blue-600">Intelligenza Artificiale</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Inserisci le parole chiave del tuo settore: l&apos;AI analizza le richieste dei potenziali clienti e prepara risposte persuasive pronte da inviare.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl text-lg shadow-lg shadow-blue-600/20 transition"
          >
            Inizia Gratis Ora
          </Link>
          <Link
            href="#pricing"
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold px-8 py-4 rounded-xl text-lg transition"
          >
            Scopri l&apos;Accesso Gratuito
          </Link>
        </div>
      </section>

      {/* Free Access Section */}
      <section id="pricing" className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Accesso 100% Gratuito</h2>
          <p className="text-slate-600">
            Nessun abbonamento e nessuna carta di credito richiesta durante tutto il periodo di Accesso Anticipato.
          </p>
        </div>

        <div className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-xl text-center">
          <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
            Early Access — Tutto Incluso
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-4">Piano Gratuito Completo</h3>
          <div className="text-5xl font-extrabold text-slate-900 my-6">
            0 € <span className="text-base font-normal text-slate-500">per sempre in Early Access</span>
          </div>
          <ul className="text-left max-w-md mx-auto space-y-3 text-slate-600 mb-8">
            <li>✓ Ricerca e analisi lead con Intelligenza Artificiale</li>
            <li>✓ Monitoraggio parole chiave personalizzate</li>
            <li>✓ Bozze di risposta commerciali pronte all&apos;uso</li>
            <li>✓ Nessun limite di tempo e nessun pagamento richiesto</li>
          </ul>
          <Link
            href="/dashboard"
            className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-lg transition"
          >
            Entra Gratis nella Dashboard
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} RadarVendite AI — Accesso Anticipato Gratuito
      </footer>
    </div>
  );
}
