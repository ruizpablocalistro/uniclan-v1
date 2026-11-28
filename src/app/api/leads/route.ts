import { NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  phone?: string;
  city?: string;
  interest?: string;
  lgpdAccepted?: boolean;
  companyWebsite?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    // Proteção silenciosa anti-bot (honeypot preenchido retorna ok sem processar)
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = body.name?.trim() || "";
    const phoneDigits = (body.phone || "").replace(/\D/g, "");
    const city = body.city?.trim() || "";
    const interest = body.interest?.trim() || "";

    if (name.length < 3) {
      return NextResponse.json(
        { error: "Informe seu nome completo." },
        { status: 400 }
      );
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      return NextResponse.json(
        { error: "Informe um telefone ou WhatsApp válido com DDD." },
        { status: 400 }
      );
    }

    if (!body.lgpdAccepted) {
      return NextResponse.json(
        { error: "É necessário concordar com a Política de Privacidade." },
        { status: 400 }
      );
    }

    const leadRecord = {
      name,
      phone: body.phone?.trim(),
      phoneDigits,
      city,
      interest,
      receivedAt: new Date().toISOString(),
    };

    // Integração opcional com CRM/Webhook caso configurado em ambiente
    const webhookUrl = process.env.LEADS_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      }).catch(() => null);
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Solicitação recebida com sucesso.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Não foi possível processar os dados enviados." },
      { status: 400 }
    );
  }
}
