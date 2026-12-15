import { Resend } from "resend";

// Defaults to Resend's shared test sender so this works with zero DNS setup.
// Swap in a verified sending domain (e.g. workspace@lifehealth.global) once
// one's set up in the Resend dashboard, via WORKSPACE_EMAIL_FROM.
const FROM_ADDRESS = process.env.WORKSPACE_EMAIL_FROM || "LifeHealth Workspace <onboarding@resend.dev>";

export async function sendWorkspaceAccessEmail(email: string, password: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: FROM_ADDRESS,
    to: email,
    subject: "Your LifeHealth Workspace access code",
    text: `Here's your one-time workspace password: ${password}\n\nEnter it along with your email at the workspace login page. It expires in 30 minutes.\n\nIf you didn't request this, you can ignore this email.`,
    html: `
      <p>Here's your one-time workspace password:</p>
      <p style="font-size:20px;font-weight:700;font-family:monospace;letter-spacing:0.5px;">${password}</p>
      <p>Enter it along with your email at the workspace login page. It expires in <strong>30 minutes</strong>.</p>
      <p style="color:#6b7280;font-size:13px;">If you didn't request this, you can ignore this email.</p>
    `,
  });
}

// ---------------------------------------------------------------------------
// Website leads: pricing estimator (/pricing/estimator) and contact form (/contact)
// ---------------------------------------------------------------------------

const LEADS_FROM_ADDRESS =
  process.env.LEADS_EMAIL_FROM || "LifeHealth Website <website@lhn.lifehealth.global>";

export type LeadEmailRow = { label: string; value: string };

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Emails a lead to info@lifehealth.global and admin@ctiafrica.com (override with ESTIMATOR_NOTIFY_TO, comma-separated).
 * Reply-To is set to the visitor so "Reply" in the inbox goes straight to them.
 */
export async function sendLeadEmail(opts: {
  heading: string;
  source: string;
  subject: string;
  replyTo: string;
  rows: LeadEmailRow[];
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");
  const to = (process.env.ESTIMATOR_NOTIFY_TO || "info@lifehealth.global,admin@ctiafrica.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const text = opts.rows.map((r) => `${r.label}: ${r.value || "—"}`).join("\n");
  const html = `
    <h2 style="font-family:sans-serif;color:#16332a;margin:0 0 12px;">${escapeHtml(opts.heading)}</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;">
      ${opts.rows
        .map(
          (r) => `<tr>
            <td style="padding:6px 16px 6px 0;color:#6b7280;vertical-align:top;white-space:nowrap;">${escapeHtml(r.label)}</td>
            <td style="padding:6px 0;color:#111827;white-space:pre-wrap;">${escapeHtml(r.value || "—")}</td>
          </tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:sans-serif;font-size:12px;color:#9ca3af;margin-top:20px;">Sent from the ${escapeHtml(opts.source)} on lifehealth.global. Reply to this email to respond to the requester.</p>
  `;

  const { error } = await new Resend(apiKey).emails.send({
    from: LEADS_FROM_ADDRESS,
    to,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text,
    html,
  });
  if (error) throw new Error(error.message);
}
