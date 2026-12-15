"use server";

import { sendLeadEmail } from "@/lib/resend";

export type ContactSubmission = {
  name: string;
  title: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  organization_type: string;
  message: string;
  // Honeypot: hidden from people, bots tend to fill it in.
  website?: string;
};

const ORG_TYPE_LABELS: Record<string, string> = {
  hospital: "Hospital or Health System",
  clinic: "Clinic or Primary Care",
  laboratory: "Laboratory or Diagnostics",
  research: "Clinical Research Organization",
  government: "Ministry of Health or Government",
  insurance: "Insurance or Payer",
  home_healthcare: "Home Healthcare",
  nursing_home: "Nursing Home",
  community: "Community Health",
  employer: "Employer",
  other: "Other",
};

const clean = (v: unknown, max = 300) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export async function submitContact(raw: ContactSubmission): Promise<{ ok: boolean; error?: string }> {
  // Silently "succeed" for bots so they don't retry.
  if (clean(raw?.website)) return { ok: true };

  const name = clean(raw.name, 120);
  const organization = clean(raw.organization, 160);
  const email = clean(raw.email, 200);
  if (!name || !organization || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please provide your name, organization and a valid email." };
  }

  const orgType = clean(raw.organization_type, 40);
  // Keep line breaks in the message; the email template escapes HTML.
  const message = String(raw.message ?? "").trim().slice(0, 5000);

  try {
    await sendLeadEmail({
      heading: "New contact form inquiry",
      source: "contact form",
      subject: `Website inquiry: ${organization} (${name})`,
      replyTo: email,
      rows: [
        { label: "Name", value: name },
        { label: "Job title", value: clean(raw.title, 120) },
        { label: "Organization", value: organization },
        { label: "Email", value: email },
        { label: "Phone", value: clean(raw.phone, 60) },
        { label: "Country", value: clean(raw.country, 80) },
        { label: "Organization type", value: ORG_TYPE_LABELS[orgType] || orgType },
        { label: "Message", value: message },
        { label: "Submitted at", value: new Date().toISOString() },
      ],
    });
    return { ok: true };
  } catch (e) {
    console.error("[contact] email send failed", e);
    return { ok: false, error: "We couldn't send your message. Please try again or email info@lifehealth.global." };
  }
}
