import nodemailer from "nodemailer";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  to?: string;
  origin?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function smtpConfig() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  return {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    user,
    pass,
  };
}

export function emailTransportName() {
  return smtpConfig() ? "smtp" : "formsubmit";
}

async function sendViaSmtp({ name, email, message, to }: ContactPayload & { to: string }) {
  const config = smtpConfig();
  if (!config) throw new Error("SMTP belum dikonfigurasi");

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
  });

  await transporter.sendMail({
    from: `"Portofolio Ciaa" <${config.user}>`,
    to,
    replyTo: `"${name}" <${email}>`,
    subject: `Pesan portofolio dari ${name}`,
    text: `Nama: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <div style="font-family:system-ui,sans-serif;line-height:1.6">
        <h2 style="margin:0 0 12px">Pesan baru dari portofolio</h2>
        <p style="margin:0"><strong>Nama:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 12px"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <div style="white-space:pre-wrap;background:#fdf2f6;border-radius:12px;padding:14px">${escapeHtml(message)}</div>
      </div>
    `,
  });
}

async function sendViaFormSubmit({ name, email, message, to, origin }: ContactPayload & { to: string }) {
  // FormSubmit menolak request tanpa Referer/Origin karena mengiranya file HTML lokal.
  const siteOrigin = origin || process.env.SITE_URL || "http://localhost:3000";

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: siteOrigin,
      Referer: `${siteOrigin}/kontak`,
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _replyto: email,
      _subject: `Pesan portofolio dari ${name}`,
      _template: "table",
      _captcha: false,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  const success = String(data.success ?? "").toLowerCase();
  if (success === "true" || (success === "" && res.ok)) return;

  const detail = data.message || "Gagal mengirim email";
  if (/activation|activate/i.test(detail)) {
    throw new Error(
      `Email ${to} belum diaktifkan di FormSubmit. Buka inbox email tersebut dan klik tombol "Activate Form".`,
    );
  }
  throw new Error(detail);
}

export async function sendContactEmail(payload: ContactPayload) {
  const to = payload.to || process.env.CONTACT_EMAIL || "suciana.work@gmail.com";
  if (smtpConfig()) {
    await sendViaSmtp({ ...payload, to });
    return;
  }
  await sendViaFormSubmit({ ...payload, to });
}
