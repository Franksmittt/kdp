import { z } from "zod";
import { BUSINESS } from "@/config/site";

export const JOB_TYPES = ["exterior", "empty", "complex"] as const;
export type JobType = (typeof JOB_TYPES)[number];

export const JOB_LABEL: Record<JobType, string> = {
  exterior: "House exterior / roof / boundary wall",
  empty: "Vacant unit or new build",
  complex: "Complex / estate / body corporate",
};

export const SUBURBS = [
  "Noordheuwel",
  "Rangeview",
  "Kenmare",
  "Monument",
  "Chancliff Ridge",
  "Homes Haven",
  "Featherbrooke Estate",
  "Krugersdorp North",
  "Krugersdorp West",
  "Mindalore",
  "Dan Pienaarville",
  "Rant en Dal",
  "Pinehaven",
  "Silverfields",
  "Muldersdrift",
  "Other West Rand",
] as const;

const leadSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().min(10).max(30),
    email: z.string().trim().max(120).optional().default(""),
    suburb: z.string().trim().min(2).max(80),
    jobType: z.enum(JOB_TYPES),
    scopes: z.array(z.string().trim().min(1).max(80)).max(8).optional().default([]),
    notes: z.string().trim().max(2000).optional().default(""),
    role: z.string().trim().max(80).optional().default(""),
    emptyConfirmed: z.boolean().optional().default(false),
    hp: z.string().max(200).optional().default(""),
  })
  .superRefine((value, ctx) => {
    const digits = value.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Enter a phone number Rico can WhatsApp.",
      });
    }
    if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Enter a valid email address.",
      });
    }
    if (value.jobType === "empty" && !value.emptyConfirmed) {
      ctx.addIssue({
        code: "custom",
        path: ["emptyConfirmed"],
        message: "Confirm the property will be completely empty.",
      });
    }
  });

export type LeadInput = z.infer<typeof leadSchema>;

export function parseLead(input: unknown) {
  return leadSchema.safeParse(input);
}

export function leadPlainText(lead: LeadInput) {
  const lines = [
    "New quote request — Krugersdorp Painters website",
    `Job: ${JOB_LABEL[lead.jobType]}`,
    `Name: ${lead.name}`,
    lead.role ? `Role: ${lead.role}` : "",
    `Phone: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : "Email: not supplied",
    `Suburb: ${lead.suburb}`,
    lead.scopes.length ? `Scope: ${lead.scopes.join(", ")}` : "",
    lead.jobType === "empty"
      ? "Empty property confirmed: yes"
      : "",
    lead.notes ? `Notes: ${lead.notes}.` : "",
  ];
  return lines.filter(Boolean).join("\n");
}

export function whatsappUrlForLead(lead: LeadInput) {
  const text = [
    `Hi Rico, I need a quote. ${JOB_LABEL[lead.jobType]}.`,
    `Name: ${lead.name}.`,
    `Suburb: ${lead.suburb}.`,
    lead.scopes.length ? `Scope: ${lead.scopes.join(", ")}.` : "",
    lead.notes ? `Notes: ${lead.notes}.` : "",
    "I can send photos on this chat.",
  ]
    .filter(Boolean)
    .join(" ");
  return `${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function whatsappHref(text: string) {
  return `${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

const hits = new Map<string, number[]>();

export function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
