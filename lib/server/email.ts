/**
 * Transactional email: HTML in the site's look, with a plain-text alternative. The server renders
 * every message from lib/email/templates.ts (no public send endpoint, so no open relay).
 *
 * Delivery, first one configured wins:
 *   SMTP_HOST       any SMTP server, e.g. a Gmail account with an App Password (staging: sends as
 *                   that address to anyone, no domain needed; ~500 recipients a day)
 *   RESEND_API_KEY  Resend, from EMAIL_FROM on Saudade's verified domain (launch)
 *   neither         recorded in email_log as `provider = 'log'`, not delivered
 * The body is never stored: it carries a private link or an activation code.
 */
import "server-only";
import { createTransport } from "nodemailer";
import { withoutHtml, type EmailDraft } from "@/lib/email/templates";
import type { EmailMessage } from "@/lib/services/types";
import { isoReq, sql } from "./db";
import { env } from "./env";

export interface Delivery {
  provider: "smtp" | "resend" | "log";
  status: "sent" | "failed";
  providerId: string | null;
  error: string | null;
}

const failed = (provider: Delivery["provider"], e: unknown): Delivery => ({
  provider,
  status: "failed",
  providerId: null,
  error: `${provider}: ${e instanceof Error ? e.message : String(e)}`.slice(0, 500),
});

/** Hand one message to the configured provider. Never throws; never logs the message body. */
export async function deliver(draft: EmailDraft): Promise<Delivery> {
  const message = { from: env.emailFrom(), to: draft.to, subject: draft.subject, html: draft.html, text: draft.text };

  const smtp = env.smtp();
  if (smtp) {
    try {
      const info = await createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: smtp.user ? { user: smtp.user, pass: smtp.pass ?? "" } : undefined,
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      }).sendMail(message);
      if (info.rejected.length) return failed("smtp", new Error(`rejected ${info.rejected.join(", ")}: ${info.response}`));
      return { provider: "smtp", status: "sent", providerId: info.messageId ?? null, error: null };
    } catch (e) {
      return failed("smtp", e);
    }
  }

  const key = env.resendApiKey();
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ ...message, to: [message.to] }),
        signal: AbortSignal.timeout(10_000),
      });
      const body = (await res.json().catch(() => null)) as { id?: string; message?: string } | null;
      if (res.ok) return { provider: "resend", status: "sent", providerId: body?.id ?? null, error: null };
      return failed("resend", new Error(`${res.status} ${body?.message ?? ""}`));
    } catch (e) {
      return failed("resend", e);
    }
  }

  return { provider: "log", status: "sent", providerId: null, error: null };
}

export async function sendEmail(draft: EmailDraft, unitId: string | null): Promise<EmailMessage> {
  const d = await deliver(draft);
  const [row] = await sql()<{ id: string; created_at: Date }[]>`
    insert into email_log (unit_id, template, to_email, subject, provider, provider_message_id, status, error, sent_at)
    values (${unitId}, ${draft.template}, ${draft.to}, ${draft.subject}, ${d.provider}, ${d.providerId}, ${d.status}, ${d.error},
            ${d.status === "sent" ? new Date() : null})
    returning id, created_at`;
  if (d.status === "failed") console.error(`[email] ${draft.template} failed: ${d.error}`);
  return { ...withoutHtml(draft), id: row.id, sentAt: isoReq(row.created_at) };
}
