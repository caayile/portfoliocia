"use client";

import Link from "next/link";
import type { Certificate } from "@/lib/types";
import { MediaPreview, isPdfUrl } from "@/components/MediaPreview";

export function CertificateCard({ cert, fieldTitle }: { cert: Certificate; fieldTitle?: string }) {
  return (
    <article className="kawaii-card overflow-hidden rounded-[28px] transition hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(238,110,154,0.16)]">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#ffd6e7] via-white to-[#fff0f5]">
        {cert.image ? (
          <MediaPreview src={cert.image} alt={cert.title} className="h-full w-full" />
        ) : (
          <div className="grid h-full place-items-center">
            <p className="font-display text-sm font-semibold tracking-wide text-[#ee6e9a]">SERTIFIKAT</p>
          </div>
        )}
        {fieldTitle && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#ee6e9a]">
            {fieldTitle}
          </span>
        )}
        {cert.image && isPdfUrl(cert.image) && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#ee6e9a]">
            PDF
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold leading-snug">{cert.title}</h3>
        <p className="mt-1 text-sm text-[#c45c7a]">
          {cert.issuer} · {formatDate(cert.date)}
        </p>
        {cert.description && <p className="mt-2 text-sm text-[#7a3d55]/80">{cert.description}</p>}
        <Link href="/sertifikat" className="mt-3 inline-block text-sm font-bold text-[#ee6e9a]">
          Lihat galeri
        </Link>
      </div>
    </article>
  );
}

function formatDate(value: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
