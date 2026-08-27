"use client";

import { useEffect, useState } from "react";

export function ContactForm({ to }: { to: string }) {
  const [nextUrl, setNextUrl] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    setNextUrl(`${window.location.origin}${base}/kontak?sent=1`);
    setSent(new URLSearchParams(window.location.search).get("sent") === "1");
  }, []);

  return (
    <form
      action={`https://formsubmit.co/${encodeURIComponent(to)}`}
      method="POST"
      onSubmit={() => setLoading(true)}
      className="kawaii-card space-y-4 rounded-blob p-6"
    >
      <input type="hidden" name="_subject" value="Pesan baru dari portofolio Ciaa" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      {nextUrl ? <input type="hidden" name="_next" value={nextUrl} /> : null}
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <label className="block text-sm font-bold">
        Nama
        <input name="name" required className="mt-1" placeholder="Nama kamu" />
      </label>
      <label className="block text-sm font-bold">
        Email
        <input name="email" type="email" required className="mt-1" placeholder="email@kamu.com" />
      </label>
      <label className="block text-sm font-bold">
        Pesan
        <textarea name="message" required rows={5} className="mt-1" placeholder="Halo, aku tertarik..." />
      </label>
      <button disabled={loading} className="kawaii-btn w-full">
        {loading ? "Mengirim..." : "Kirim pesan"}
      </button>
      {sent ? (
        <p className="text-center text-sm font-semibold text-[var(--theme-accent)]">
          Pesanmu sudah terkirim ke email Ciaa.
        </p>
      ) : null}
    </form>
  );
}
