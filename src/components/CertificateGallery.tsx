"use client";

import { MediaPreview, isPdfUrl } from "@/components/MediaPreview";
import type { Certificate, FieldItem } from "@/lib/types";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";

function categoryLabel(value: string, fields: FieldItem[]) {
  const field = fields.find((f) => f.slug === value || f.title.toLowerCase() === value.toLowerCase());
  return field?.title || value;
}

function formatDate(value: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function Floaty({
  children,
  className = "",
  y = 8,
  rotate = 2,
  duration = 5,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  rotate?: number;
  duration?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -y, 0, y * 0.4, 0], rotate: [0, rotate, 0, -rotate * 0.6, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function CertificateGallery({
  certificates,
  fields,
}: {
  certificates: Certificate[];
  fields: FieldItem[];
}) {
  const [filter, setFilter] = useState("semua");
  const [open, setOpen] = useState<Certificate | null>(null);
  const categories = useMemo(() => {
    const set = new Set<string>();
    certificates.forEach((c) => {
      if (c.category?.trim()) set.add(c.category.trim());
    });
    return Array.from(set);
  }, [certificates]);
  const filtered = useMemo(
    () => (filter === "semua" ? certificates : certificates.filter((c) => c.category === filter)),
    [certificates, filter]
  );

  return (
    <div className="journal-wrap journal-bows relative min-h-[80vh] overflow-hidden">
      <div className="journal-scallop" />
      <Stamp className="pointer-events-none absolute left-3 top-10 z-10 hidden w-20 rotate-[-12deg] sm:block" />
      <HeartSticker className="pointer-events-none absolute right-8 top-24 z-10 hidden w-16 rotate-12 sm:block" />
      <WaxSeal className="pointer-events-none absolute bottom-28 left-6 z-10 hidden w-16 sm:block" />
      <SideRibbon />

      <div className="relative z-[2] px-4 py-8 sm:px-8 lg:px-12">
        <p className="text-center font-serif text-xs uppercase tracking-[0.35em] text-[#c45c7a]">ciaa journal</p>
        <h1 className="journal-title mt-1 text-center text-5xl sm:text-7xl">Sertifikat</h1>
        <div className="mx-auto mt-4 max-w-md rounded-md border border-[#f0c0d0] bg-white/80 px-4 py-2 text-center shadow-sm">
          <p className="font-serif text-sm italic text-[#8a3d5c]">
            Kumpulan pencapaian, menempel seperti kenangan di halaman jurnal.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setFilter("semua")}
            className="ticket-chip px-3 py-1 text-xs font-bold uppercase tracking-wide"
            style={filter === "semua" ? { background: "#e56a98", color: "#fff", borderColor: "#c94e80" } : { color: "#c45c7a" }}
          >
            Semua
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="ticket-chip px-3 py-1 text-xs font-bold uppercase tracking-wide"
              style={
                filter === cat
                  ? { background: "#e56a98", color: "#fff", borderColor: "#c94e80" }
                  : { color: "#c45c7a" }
              }
            >
              {categoryLabel(cat, fields)}
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-10">
          {filtered.map((cert, i) => (
            <Floaty
              key={cert.id}
              y={6 + (i % 4)}
              rotate={i % 2 === 0 ? 2.2 : -2.2}
              duration={4.6 + (i % 5) * 0.35}
              delay={i * 0.08}
              className="w-[230px] sm:w-[250px]"
            >
              <button
                onClick={() => setOpen(cert)}
                className="polaroid-cert block w-full text-left transition hover:-translate-y-1"
                style={{ transform: `rotate(${i % 2 === 0 ? -3 : 3}deg)` }}
              >
                <div className="polaroid-shot relative h-44">
                  {cert.image ? (
                    <MediaPreview src={cert.image} alt={cert.title} className="h-full w-full" />
                  ) : (
                    <div className="grid h-full place-items-center font-script text-2xl text-[#e56a98]">Sertifikat</div>
                  )}
                  {cert.image && isPdfUrl(cert.image) && (
                    <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#e56a98]">
                      PDF
                    </span>
                  )}
                </div>
                <p className="mt-3 px-1 font-serif text-sm font-bold leading-snug text-white">{cert.title}</p>
                <p className="px-1 text-[11px] font-semibold text-white/80">
                  {cert.issuer} · {formatDate(cert.date)}
                </p>
              </button>
            </Floaty>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center font-serif italic text-[#b56b86]">Belum ada sertifikat di kategori ini.</p>
        )}
      </div>

      <div className="journal-scallop-bottom" />

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#6a3348]/40 p-4" onClick={() => setOpen(null)}>
          <div
            className="polaroid-cert max-h-[90vh] w-full max-w-lg overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 px-1">
              <div>
                <h3 className="font-serif text-xl font-bold text-white">{open.title}</h3>
                <p className="text-xs font-semibold text-white/80">
                  {open.issuer} · {open.date}
                  {open.category ? ` · ${categoryLabel(open.category, fields)}` : ""}
                </p>
              </div>
              <button onClick={() => setOpen(null)} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#c45c7a]">
                Tutup
              </button>
            </div>
            {open.image ? (
              <div className="polaroid-shot mt-3">
                <MediaPreview src={open.image} alt={open.title} className="max-h-[55vh] w-full" contain />
                {isPdfUrl(open.image) && (
                  <a href={open.image} target="_blank" rel="noreferrer" className="block px-3 py-2 text-sm font-bold text-[#c45c7a]">
                    Buka PDF lengkap
                  </a>
                )}
              </div>
            ) : (
              <div className="polaroid-shot mt-3 grid h-40 place-items-center font-script text-2xl text-[#e56a98]">Sertifikat</div>
            )}
            {open.description && <p className="mt-3 px-1 text-sm text-white">{open.description}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 90" className={className} aria-hidden>
      <rect x="4" y="4" width="72" height="82" rx="4" fill="#fff" stroke="#e56a98" strokeWidth="3" strokeDasharray="4 3" />
      <circle cx="40" cy="38" r="16" fill="#ffd0e0" />
      <path d="M40 26c6 8 14 10 14 18 0 8-6 14-14 14s-14-6-14-14c0-8 8-10 14-18z" fill="#e56a98" />
      <text x="40" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#c45c7a">
        50
      </text>
    </svg>
  );
}

function HeartSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 58" className={className} aria-hidden>
      <path
        d="M32 52S8 36 8 22c0-8 6-14 14-14 5 0 8 2 10 6 2-4 5-6 10-6 8 0 14 6 14 14 0 14-24 30-24 30z"
        fill="#f48fb1"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden>
      <circle cx="36" cy="36" r="32" fill="#e56a98" />
      <circle cx="36" cy="36" r="24" fill="#c94e80" />
      <path fill="#ffd0e0" d="M36 34c-5-8-14-9-17-4 4 2 8 4 10 9 3-2 5-5 7-5zm0 0c5-8 14-9 17-4-4 2-8 4-10 9-3-2-5-5-7-5z" />
      <circle cx="36" cy="36" r="5" fill="#ffe9f2" />
    </svg>
  );
}

function SideRibbon() {
  return (
    <div className="pointer-events-none absolute right-0 top-0 z-[1] hidden h-full w-16 bg-gradient-to-b from-[#ff9ec0] to-[#e56a98] sm:block">
      <div className="absolute left-1/2 top-24 h-10 w-14 -translate-x-1/2 rounded-full bg-[#c8e86a] shadow" />
      <div className="absolute left-1/2 top-1/2 h-10 w-14 -translate-x-1/2 rounded-full bg-[#c8e86a] shadow" />
      <div className="absolute bottom-24 left-1/2 h-10 w-14 -translate-x-1/2 rounded-full bg-[#c8e86a] shadow" />
    </div>
  );
}
