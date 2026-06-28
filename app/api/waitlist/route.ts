import { NextResponse } from "next/server";

const WEBHOOK_URL = "https://maker.ga360.com.br/webhook-test/oxente-whey";

type WaitlistPayload = {
  name?: string;
  email?: string;
  phone?: string;
  optin?: boolean;
};

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidBrazilPhone(value: string) {
  const normalized = normalizePhone(value);
  const areaCode = Number(normalized.slice(0, 2));

  if (areaCode < 11 || areaCode > 99) {
    return false;
  }

  if (normalized.length === 10) {
    return /^[1-9]{2}[2-5]\d{7}$/.test(normalized);
  }

  if (normalized.length === 11) {
    return /^[1-9]{2}9\d{8}$/.test(normalized);
  }

  return false;
}

export async function POST(request: Request) {
  let body: WaitlistPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Dados invalidos." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim().toLowerCase() ?? "";
  const phone = body.phone ?? "";
  const normalizedPhone = normalizePhone(phone);

  if (name.length < 2 || !isValidEmail(email) || !isValidBrazilPhone(phone) || body.optin !== true) {
    return NextResponse.json({ message: "Verifique os dados enviados." }, { status: 400 });
  }

  const webhookResponse = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      phone,
      telefone: normalizedPhone,
      optin: true,
      source: "oxente-whey-landing",
      submittedAt: new Date().toISOString()
    })
  });

  if (!webhookResponse.ok) {
    return NextResponse.json({ message: "Webhook indisponivel." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
