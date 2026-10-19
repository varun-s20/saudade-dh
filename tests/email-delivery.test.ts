import net from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { senderLinkEmail } from "@/lib/email/templates";
import { deliver } from "@/lib/server/email";

/** A tiny SMTP server that accepts one message and remembers what it was told. */
async function smtpSink({ failAuth = false } = {}) {
  const got = { auth: "", from: "", to: [] as string[], data: "" };
  const server = net.createServer((sock) => {
    sock.setEncoding("utf8");
    let buf = "";
    let inData = false;
    const say = (line: string) => sock.write(`${line}\r\n`);
    const pump = () => {
      for (;;) {
        if (inData) {
          const end = buf.indexOf("\r\n.\r\n");
          if (end === -1) return;
          got.data = buf.slice(0, end);
          buf = buf.slice(end + 5);
          inData = false;
          say("250 2.0.0 OK queued as sink-1");
          continue;
        }
        const i = buf.indexOf("\r\n");
        if (i === -1) return;
        const line = buf.slice(0, i);
        buf = buf.slice(i + 2);
        const cmd = line.toUpperCase();
        if (cmd.startsWith("EHLO")) sock.write("250-sink\r\n250-AUTH PLAIN\r\n250 OK\r\n");
        else if (cmd.startsWith("AUTH PLAIN")) {
          got.auth = Buffer.from(line.slice(11), "base64").toString();
          say(failAuth ? "535 5.7.8 Username and Password not accepted" : "235 2.7.0 Accepted");
        } else if (cmd.startsWith("MAIL FROM")) {
          got.from = line;
          say("250 OK");
        } else if (cmd.startsWith("RCPT TO")) {
          got.to.push(line);
          say("250 OK");
        } else if (cmd === "DATA") {
          inData = true;
          say("354 End data with <CR><LF>.<CR><LF>");
        } else if (cmd === "QUIT") {
          say("221 Bye");
          sock.end();
          return;
        } else say("250 OK");
      }
    };
    say("220 sink ESMTP");
    sock.on("data", (chunk: string) => {
      buf += chunk;
      pump();
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { got, port: (server.address() as net.AddressInfo).port, close: () => new Promise((r) => server.close(r)) };
}

const KEYS = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "EMAIL_FROM", "RESEND_API_KEY"];
const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));
afterEach(() => {
  for (const k of KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

const draft = () => senderLinkEmail({ to: "friend@example.com", link: "https://saudade-dh.vercel.app/s/abc123" });

describe("email delivery over SMTP (e.g. a Gmail account with an App Password)", () => {
  it("signs in, sends as the account to anyone, HTML with a plain-text alternative", async () => {
    const sink = await smtpSink();
    Object.assign(process.env, { SMTP_HOST: "127.0.0.1", SMTP_PORT: String(sink.port), SMTP_USER: "varun4467@gmail.com", SMTP_PASS: "abcd efgh ijkl mnop" });
    delete process.env.EMAIL_FROM;
    const d = await deliver(draft());
    await sink.close();

    expect(d).toMatchObject({ provider: "smtp", status: "sent", error: null });
    // AUTH PLAIN is "\0user\0password"; the App Password's display spaces are dropped.
    expect(sink.got.auth).toBe("\0varun4467@gmail.com\0abcdefghijklmnop");
    expect(sink.got.from).toContain("<varun4467@gmail.com>");
    expect(sink.got.to).toEqual(["RCPT TO:<friend@example.com>"]);
    expect(sink.got.data).toMatch(/^From: Saudade <varun4467@gmail\.com>/m);
    expect(sink.got.data).toMatch(/^Subject: Your Saudade envelope link/m);
    expect(sink.got.data).toContain("multipart/alternative");
    expect(sink.got.data).toContain("text/html");
    expect(sink.got.data).toContain("text/plain");
  });

  it("reports a refused sign-in as a failed delivery instead of throwing", async () => {
    const sink = await smtpSink({ failAuth: true });
    Object.assign(process.env, { SMTP_HOST: "127.0.0.1", SMTP_PORT: String(sink.port), SMTP_USER: "varun4467@gmail.com", SMTP_PASS: "wrong" });
    const d = await deliver(draft());
    await sink.close();
    expect(d.provider).toBe("smtp");
    expect(d.status).toBe("failed");
    expect(d.error).toMatch(/535/);
  });

  it("logs without sending when no provider is configured", async () => {
    for (const k of KEYS) delete process.env[k];
    expect(await deliver(draft())).toEqual({ provider: "log", status: "sent", providerId: null, error: null });
  });
});
