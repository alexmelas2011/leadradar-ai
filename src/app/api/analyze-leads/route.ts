import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { keywords, companyDescription } = body;

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY non configurata" },
        { status: 500 }
      );
    }

    const prompt = `Sei un assistente AI di Lead Generation per social (X/Twitter).
Azienda: "${companyDescription || "Servizi digitali"}"
Parole chiave: "${keywords || "clienti, preventivo, consiglio"}"

Genera 3 scenari realistici di potenziali clienti su X/Twitter in italiano coerenti con queste parole chiave.
Rispondi SOLO con un JSON valido così:
{
  "leads": [
    {
      "username": "@utente_reale",
      "post": "Richiesta realistica di un cliente che cerca questo servizio",
      "intentScore": 92,
      "explanation": "Motivo per cui è pronto a comprare",
      "draftReply": "Risposta naturale e convincente pronta da inviare"
    }
  ],
  "message": "Analisi AI completata"
}`;

    const response = await fetch("https://groq.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const firstChoice = data.choices ? data.choices.at(0) : null;
    const content = firstChoice?.message?.content || "{}";
    const parsed = JSON.parse(content);

    return NextResponse.json({
      leads: parsed.leads || [],
      message: parsed.message || "Analisi AI completata",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Errore analisi AI" },
      { status: 500 }
    );
  }
}
