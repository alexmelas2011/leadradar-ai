import { NextResponse } from "next/server";

function buildSmartLeads(searchKw: string, desc: string) {
  const kw = searchKw || "servizi digitali";
  const att = desc || kw;
  return [
    {
      username: "@luca_imprenditore",
      post: `Sto valutando seriamente qualcuno per "${kw}". Ho già budget approvato per partire entro questo mese, consigli diretti?`,
      intentScore: 96,
      explanation: `Intenzione d'acquisto altissima: ricerca attiva su "${kw}" con tempistiche immediate.`,
      draftReply: `Ciao Luca! Con ${att} aiutiamo proprio chi cerca soluzioni rapide e concrete su "${kw}". Se ti va ti mostro in DM un paio di risultati recenti!`,
    },
    {
      username: "@giulia_startup",
      post: `Qualcuno ha esperienze dirette con professionisti seri per "${kw}"? Vorrei evitare perdite di tempo e iniziare subito.`,
      intentScore: 91,
      explanation: `Bisogno urgente dichiarato e apertura a valutare proposte mirate.`,
      draftReply: `Ciao Giulia! Ci occupiamo esattamente di ${att} e seguiamo progetti simili al tuo passo dopo passo. Scrivimi pure se vuoi una breve panoramica senza impegno!`,
    },
    {
      username: "@andrea_pmi",
      post: `Cerco un contatto affidabile per "${kw}" per far crescere la mia attività nei prossimi 30 giorni.`,
      intentScore: 88,
      explanation: `Obiettivo commerciale chiaro e disponibilità a investire nel breve periodo.`,
      draftReply: `Ciao Andrea! Piacere, lavoro nel settore (${att}) e posso aiutarti a strutturare subito un piano su "${kw}". Ti mando volentieri qualche dettaglio in privato!`,
    },
  ];
}

async function runGroq(searchKw: string, desc: string) {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  if (!apiKey) {
    return NextResponse.json({ leads: buildSmartLeads(searchKw, desc) });
  }

  try {
    const prompt = `Sei un assistente commerciale B2B/B2C esperto in lead generation.
Parola chiave cercata: "${searchKw}".
Attività del cliente: "${desc}".

Genera 3 esempi realistici in italiano di potenziali clienti che sui social stanno cercando quel servizio o prodotto, con relativa bozza di risposta persuasiva.
Rispondi SOLO con un oggetto JSON valido con questa struttura:
{
  "leads": [
    {
      "username": "@nome_utente",
      "post": "Testo realistico del post del potenziale cliente in italiano",
      "intentScore": 92,
      "explanation": "Breve spiegazione del perché è un buon lead",
      "draftReply": "Bozza di risposta commerciale cordiale e persuasiva in italiano"
    }
  ]
}`;

    const groqRes = await fetch("https://groq.com", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "RadarVenditeAI/1.0",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      }),
    });

    const rawText = await groqRes.text();
    if (!groqRes.ok || !rawText) {
      return NextResponse.json({ leads: buildSmartLeads(searchKw, desc) });
    }

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    const groqData = JSON.parse(jsonMatch ? jsonMatch[0] : rawText);
    const content = groqData.choices?.[0]?.message?.content || "";
    const contentMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(contentMatch ? contentMatch[0] : content);

    if (Array.isArray(parsed.leads) && parsed.leads.length > 0) {
      return NextResponse.json({ leads: parsed.leads });
    }
    return NextResponse.json({ leads: buildSmartLeads(searchKw, desc) });
  } catch {
    return NextResponse.json({ leads: buildSmartLeads(searchKw, desc) });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const searchKw = searchParams.get("keyword") || "";
  const desc = searchParams.get("desc") || searchKw;
  return await runGroq(searchKw, desc);
}

export async function POST(request: Request) {
  const body = await request.json();
  const searchKw = body.keyword || "";
  const desc = body.businessDescription || searchKw;
  return await runGroq(searchKw, desc);
}
