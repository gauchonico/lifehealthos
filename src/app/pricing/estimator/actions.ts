"use server";

import { sendLeadEmail } from "@/lib/resend";
import { estimatorSolutions, scaleFields } from "@/lib/estimatorData";

export type EstimatorSubmission = {
  contactName: string;
  contactOrganization: string;
  contactEmail: string;
  contactPhone: string;
  country: string;
  currency: string;
  orgType: string;
  orgTypeSecondary: string;
  orgTypesAdditional: string[];
  scale: Record<string, string>;
  capabilities: string[];
  deployment: string;
  // Honeypot: hidden from people, bots tend to fill it in.
  website?: string;
};

const clean = (v: unknown, max = 300) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const cleanList = (v: unknown) => (Array.isArray(v) ? v.map((x) => clean(x, 100)).filter(Boolean).slice(0, 30) : []);
const solutionName = (slug: string) => estimatorSolutions.find((s) => s.slug === slug)?.name || slug;

export async function submitEstimator(raw: EstimatorSubmission): Promise<{ ok: boolean; error?: string }> {
  // Silently "succeed" for bots so they don't retry.
  if (clean(raw?.website)) return { ok: true };

  const name = clean(raw.contactName, 120);
  const organization = clean(raw.contactOrganization, 160);
  const email = clean(raw.contactEmail, 200);
  if (!name || !organization || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please provide your name, organization and a valid email." };
  }

  const orgType = clean(raw.orgType, 60);
  const scale = raw.scale && typeof raw.scale === "object" ? raw.scale : {};
  const scaleLines = (scaleFields[orgType as keyof typeof scaleFields] || [])
    .map((f) => ({ label: f.label, value: clean(scale[f.key], 40) }))
    .filter((r) => r.value);

  const rows = [
    { label: "Name", value: name },
    { label: "Organization", value: organization },
    { label: "Email", value: email },
    { label: "Phone", value: clean(raw.contactPhone, 60) },
    { label: "Country", value: clean(raw.country, 80) },
    { label: "Preferred currency", value: clean(raw.currency, 10) },
    { label: "Primary org type", value: solutionName(orgType) },
    { label: "Secondary org type", value: raw.orgTypeSecondary ? solutionName(clean(raw.orgTypeSecondary, 60)) : "" },
    { label: "Additional org types", value: cleanList(raw.orgTypesAdditional).map(solutionName).join(", ") },
    ...scaleLines.map((r) => ({ label: `Scale: ${r.label}`, value: r.value })),
    { label: "Capabilities", value: cleanList(raw.capabilities).join(", ") },
    { label: "Deployment", value: clean(raw.deployment, 60) },
    { label: "Recommended platforms", value: (estimatorSolutions.find((s) => s.slug === orgType)?.includedPlatforms || []).join(", ") },
    { label: "Submitted at", value: new Date().toISOString() },
  ];

  try {
    await sendLeadEmail({
      heading: "New pricing estimator request",
      source: "pricing estimator",
      subject: `Pricing estimate request: ${organization} (${name})`,
      replyTo: email,
      rows,
    });
    return { ok: true };
  } catch (e) {
    console.error("[estimator] email send failed", e);
    return { ok: false, error: "We couldn't send your request. Please try again or contact us directly." };
  }
}
