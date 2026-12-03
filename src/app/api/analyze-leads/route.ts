import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { keyword, keywords, businessDescription, companyDescription } = body;

    const searchKw =
      keyword || (Array.isArray(keywords) ? keywords.join(", ") : keywords) || "";
    const desc = businessDescription || companyDescription || searchKw;

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY non configurata su Vercel" },
        { status: 500 }
      );
    }

    const prompt = `Sei un assistente commerciale B2B/B2C esperto in lead generation.
Parola chiave cercata: "${searchKw}".
Attività del cliente: "${desc}".

Genera 3 esempi realistici in italiano di potenziali clienti che sui social (X/Twitter, LinkedIn, forum) stanno cercando esattamente quel servizio o prodotto, con relativa bozza di risposta persuasiva.
Rispondi SOLO con un oggetto JSON valido con questa struttura esatta:
{
  "leads": [
    {
      "username": "@nome_utente",
      "post": "Testo realistico del post del potenziale cliente in italiano",
      "intentScore": 92,
      "explanation": "Breve spiegazione del perché è un buon lead",
      "draftReply": "Bozza di risposta commerciale cordiale, naturale e persuasiva in italiano"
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

    const groqData = await groqRes.json();

    if (!groqRes.ok) {
      return NextResponse.json(
        { error: groqData?.error?.message || "Errore nella chiamata a Groq AI" },
        { status: 500 }
      );
    }

    const content = groqData.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(content);

    return NextResponse.json({ leads: parsed.leads || [] });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Errore analisi AI";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
