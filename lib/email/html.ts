/**
 * The HTML body of every Suente email: the site's look on paper (D-093). Vintage Paper ground, the
 * primary wordmark, a paper card edged with the checkered postcard border and the submark seal,
 * stamped capitals with a handwritten word, and the Burgundy Ink button (styles/tokens.css).
 *
 * Email-safe on purpose: tables and inline styles (Gmail strips most <style>), PNG images instead
 * of SVG (public/email/, drawn by scripts/email-assets.mjs), and web fonts with solid fallbacks
 * (Apple Mail shows the open stand-ins IM Fell English SC and Nothing You Could Do; Gmail and Outlook
 * show Georgia and the system script). Every message also carries the plain-text version (templates.ts).
 */

export interface EmailContent {
  /** Inbox preview line (hidden in the body). */
  preheader: string;
  /** Small tracked capitals above the headline, like the site's postal labels. */
  eyebrow: string;
  /** Block capitals… */
  heading: string;
  /** …and the handwritten word that finishes it, as on the site ("Claim your envelope."). */
  script: string;
  paragraphs: string[];
  code?: string;
  buttons: { label: string; href: string }[];
  /** Shown under the button: the raw link, for when the button doesn't work. */
  fallbackLink?: string;
  /** A boxed tip (the voice-recording note). */
  note?: string;
  /** Why they got this email; small print under the card. */
  footer: string;
}

/** The brand palette (styles/tokens.css): email clients can't read CSS variables. */
const C = {
  linen: "#f6e8df", // Vintage Paper
  paper: "#f4f0e1", // the note-chip cream
  card: "#fcf6f1",
  edge: "#c9a596",
  ink: "#5f1723", // Burgundy Ink
  inkSoft: "#7a3a43",
  inkFaded: "#835158",
  red: "#5f1723", // the button: Burgundy Ink
  navy: "#3d5a94", // links: deep Faded Blue
  cobalt: "#acc0eb", // the card's print shadow: Faded Blue, the checkered edge's pair (D-094)
  ochre: "#f3cf70", // Golden Love
  terracotta: "#a3442a",
};
const FONT = {
  display: "'Gryphius MVB','IM Fell English SC',Georgia,'Times New Roman',serif",
  ui: "FreeSerif,Georgia,'Times New Roman',serif",
  hand: "'Emmascript MVB Std','Nothing You Could Do','Segoe Script','Bradley Hand',cursive",
};

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function button(b: { label: string; href: string }, first: boolean): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:${first ? 28 : 12}px 0 0">
  <tr><td bgcolor="${C.red}" style="background:${C.red};border:2px solid ${C.ink};border-radius:3px;box-shadow:3px 3px 0 ${C.cobalt}">
    <a href="${esc(b.href)}" target="_blank" style="display:inline-block;padding:14px 30px;font:700 17px/1.2 ${FONT.ui};color:${C.linen};text-decoration:none;border-radius:3px">${esc(b.label)}&nbsp;&rarr;</a>
  </td></tr></table>`;
}

/** The whole HTML document. `origin` is the site the images and the logo link come from. */
export function renderEmailHtml(c: EmailContent, opts: { subject: string; origin: string; supportEmail: string }): string {
  const img = (file: string) => `${opts.origin}/email/${file}`;
  const p = (text: string) => `<p style="margin:16px 0 0;font:400 17px/1.6 ${FONT.ui};color:${C.inkSoft}">${esc(text)}</p>`;

  const code = c.code
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 0">
  <tr><td align="center" bgcolor="${C.paper}" style="background:${C.paper};border:2px dashed ${C.edge};border-radius:10px;padding:16px 12px">
    <div style="font:700 12px/1.4 ${FONT.ui};letter-spacing:0.18em;text-transform:uppercase;color:${C.inkFaded}">Your code</div>
    <div style="margin-top:6px;font:700 32px/1.2 ${FONT.ui};letter-spacing:0.16em;color:${C.ink}">${esc(c.code)}</div>
  </td></tr></table>`
    : "";

  const fallback = c.fallbackLink
    ? `<p style="margin:18px 0 0;font:400 13px/1.55 ${FONT.ui};color:${C.inkFaded}">Button not working? Copy this into your browser:<br>
  <a href="${esc(c.fallbackLink)}" target="_blank" style="color:${C.navy};word-break:break-all">${esc(c.fallbackLink)}</a></p>`
    : "";

  const note = c.note
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 0">
  <tr><td bgcolor="${C.paper}" style="background:${C.paper};border-left:4px solid ${C.ochre};padding:12px 16px;font:400 14px/1.55 ${FONT.ui};color:${C.inkSoft}">
    <strong style="font-weight:700;color:${C.ink}">Tip:</strong> ${esc(c.note)}
  </td></tr></table>`
    : "";

  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(opts.subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=IM+Fell+English+SC&family=Nothing+You+Could+Do&display=swap" rel="stylesheet">
<style>
  body{margin:0;padding:0;-webkit-text-size-adjust:100%}
  @media (max-width:600px){.sd-pad{padding:28px 22px 26px !important}.sd-h1{font-size:28px !important}.sd-mark{width:56px !important;height:56px !important}}
</style>
</head>
<body style="margin:0;padding:0;background:${C.linen}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${esc(c.preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.linen}" style="background:${C.linen}">
<tr><td align="center" style="padding:32px 12px 40px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
    <tr><td align="center" style="padding:0 0 22px">
      <a href="${esc(opts.origin)}" target="_blank" style="text-decoration:none"><img src="${img("logo.png")}" width="170" height="34" alt="Suente" style="display:block;border:0;width:170px;height:34px;max-width:100%;font:400 30px/34px ${FONT.display};color:${C.ink}"></a>
    </td></tr>
    <tr><td bgcolor="${C.card}" style="background:${C.card};border:2px solid ${C.ink};border-radius:6px;box-shadow:6px 6px 0 ${C.cobalt}">
      <div style="height:8px;line-height:8px;font-size:0;background:${C.ink};border-radius:4px 4px 0 0"><img src="${img("airmail.png")}" width="100%" height="8" alt="" style="display:block;border:0;width:100%;max-width:100%;height:8px;border-radius:4px 4px 0 0"></div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="sd-pad" style="padding:34px 40px 32px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td valign="top" style="padding-top:6px;font:700 12px/1.4 ${FONT.ui};letter-spacing:0.18em;text-transform:uppercase;color:${C.inkFaded}">${esc(c.eyebrow)}</td>
          <td valign="top" align="right" width="72"><img class="sd-mark" src="${img("postmark.png")}" width="72" height="72" alt="" style="display:block;border:0;width:72px;height:72px"></td>
        </tr></table>
        <h1 class="sd-h1" style="margin:4px 0 0;font:400 34px/1.08 ${FONT.display};text-transform:uppercase;color:${C.ink}">${esc(c.heading)} <span style="font-family:${FONT.hand};font-size:0.95em;text-transform:none;color:${C.ink};white-space:nowrap">${esc(c.script)}</span></h1>
        ${c.paragraphs.map(p).join("\n        ")}
        ${code}
        ${c.buttons.map((b, i) => button(b, i === 0)).join("\n")}
        ${fallback}
        ${note}
      </td></tr></table>
    </td></tr>
    <tr><td align="center" style="padding:26px 12px 0;font:400 13px/1.6 ${FONT.ui};color:${C.inkFaded}">
      ${esc(c.footer)}<br>
      Questions? Write to <a href="mailto:${esc(opts.supportEmail)}" style="color:${C.navy}">${esc(opts.supportEmail)}</a>.<br>
      <span style="font-family:${FONT.hand};font-size:20px;color:${C.inkSoft}">With love, Suente</span>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}
