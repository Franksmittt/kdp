import { NextResponse } from "next/server";
import { BUSINESS } from "@/config/site";
import {
  JOB_LABEL,
  leadPlainText,
  parseLead,
  rateLimit,
  whatsappUrlForLead,
} from "@/lib/lead";

export const runtime = "nodejs";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

async function sendEmail(subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return false;
  const to = process.env.QUOTE_TO_EMAIL?.trim() || BUSINESS.email;
  const from =
    process.env.QUOTE_FROM_EMAIL?.trim() ||
    "Krugersdorp Painters <quotes@krugersdorppainting.co.za>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo || undefined,
      subject,
      text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error(JSON.stringify({ quoteEmailFailed: true, status: response.status, detail }));
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  if (!rateLimit(clientIp(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many quote requests from this connection. Call or WhatsApp Rico on ${BUSINESS.phoneDisplay}.`,
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The form could not be read." }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Check the form and try again.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const lead = parsed.data;
  const whatsappUrl = whatsappUrlForLead(lead);

  if (lead.hp.trim()) {
    return NextResponse.json({ ok: true, emailed: false, whatsappUrl });
  }

  const text = leadPlainText(lead);
  const subject = `[New Quote] ${JOB_LABEL[lead.jobType]} — ${lead.suburb} — ${lead.name}`;

  console.info(JSON.stringify({ quoteLead: true, subject, text }));

  let emailed = false;
  try {
    emailed = await sendEmail(subject, text, lead.email || undefined);
  } catch (error) {
    console.error(JSON.stringify({ quoteEmailFailed: true, error: String(error) }));
  }

  return NextResponse.json({ ok: true, emailed, whatsappUrl });
}
