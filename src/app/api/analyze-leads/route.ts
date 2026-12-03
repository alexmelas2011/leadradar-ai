import { NextResponse } from "next/server";

async function runGroq(searchKw: string, desc: string) {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "GROQ_API_KEY non trovata su Vercel" },
      { status: 500 }
    );
  }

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
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    }),
  });

  const rawText = await groqRes.text();
  if (!rawText) {
    return NextResponse.json(
      { error: `Groq ha risposto vuoto (HTTP ${groqRes.status})` },
      { status: 500 }
    );
  }

  const groqData = JSON.parse(rawText);
  if (!groqRes.ok) {
    return NextResponse.json(
      { error: groqData?.error?.message || `Errore Groq HTTP ${groqRes.status}` },
      { status: 500 }
    );
  }

  const content = groqData.choices?.[0]?.message?.content || '{"leads":[]}';
  const parsed = JSON.parse(content);
  return NextResponse.json({ leads: parsed.leads || [] });
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchKw = searchParams.get("keyword") || "";
    const desc = searchParams.get("desc") || searchKw;
    return await runGroq(searchKw, desc);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Errore interno";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const searchKw = body.keyword || "";
    const desc = body.businessDescription || searchKw;
    return await runGroq(searchKw, desc);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Errore interno";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
