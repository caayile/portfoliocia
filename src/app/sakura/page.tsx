"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function HiddenLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") || "");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) router.push("/sakura/dashboard");
    else setError("Password belum tepat.");
  }

  return (
    <div className="mx-auto grid min-h-[80vh] w-[min(420px,calc(100%-1.5rem))] place-items-center pt-10">
      <form onSubmit={onSubmit} className="kawaii-card w-full rounded-[28px] p-8 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#ee6e9a]">Admin</h1>
        <p className="mt-2 text-sm text-[#c45c7a]">Hanya pemilik portofolio yang boleh masuk.</p>
        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          className="mt-6 text-center"
          autoComplete="current-password"
        />
        <button disabled={loading} className="kawaii-btn mt-4 w-full">
          {loading ? "Membuka..." : "Masuk"}
        </button>
        {error && <p className="mt-3 text-sm font-semibold text-[#ee6e9a]">{error}</p>}
      </form>
    </div>
  );
}
