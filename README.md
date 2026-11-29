# LeadRadar AI - MVP

Piattaforma SaaS B2B per Lead Generation in tempo reale basata su AI (Grok/xAI).

## Funzionalità implementate

- **Landing Page** ad alta conversione con Hero, Come funziona (3 step) e Pricing (Starter / Pro / Agency)
- **Dashboard** con sidebar di navigazione
- **Feed Lead** con schede mock (intento, spiegazione, bozza risposta modificabile + copia)
- **Campagne & Keyword** (aggiungi/rimuovi)
- **Impostazioni Profilo Aziendale**
- **Abbonamento**
- **API Route** `/api/analyze-leads` predisposta per integrazione con API xAI/Grok (attualmente mock)

## Tecnologie

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript

## Avvio locale

```bash
cd leadradar-ai
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000)

- Landing: `/`
- Dashboard: `/dashboard` (redirect al Feed)

## Note

- Dati completamente mock per test visivo immediato
- Per produzione: aggiungere autenticazione (es. Supabase Auth), database, e chiamate reali all'API di xAI
- Variabile d'ambiente consigliata: `XAI_API_KEY`

Stile moderno ispirato a Linear / Stripe.
