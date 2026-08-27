"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ToolIcon } from "@/components/ToolIcon";
import { withBase } from "@/lib/paths";
import type { Certificate, SiteData } from "@/lib/types";
import type { ReactNode } from "react";

const fade = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 },
};

function Floaty({
  children,
  className = "",
  y = 10,
  x = 4,
  rotate = 2.5,
  duration = 4.8,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  rotate?: number;
  duration?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -y, 0, y * 0.45, 0],
        x: [0, x, 0, -x * 0.7, 0],
        rotate: [0, rotate, 0, -rotate * 0.7, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

function qrSrc(data: string) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=${encodeURIComponent(data)}`;
}

function socialUrl(kind: "instagram" | "tiktok" | "github", value: string) {
  if (!value) return "";
  if (value.startsWith("http")) return value;
  if (kind === "instagram") return `https://instagram.com/${value.replace("@", "")}`;
  if (kind === "tiktok") return `https://www.tiktok.com/@${value.replace("@", "")}`;
  return `https://github.com/${value.replace("@", "")}`;
}

export function AboutScrapbook({ site, certificates }: { site: SiteData; certificates: Certificate[] }) {
  const firstName = site.name.split(" ")[0] || site.name;
  const ig = socialUrl("instagram", site.instagram);
  const gh = socialUrl("github", site.github);
  const tt = socialUrl("tiktok", site.tiktok);
  const software = site.tools.slice(0, 12);
  const certs = certificates.slice(0, 5);
  const tagColors = ["#cde7ff", "#fff3a8", "#ffd0a8", "#d5f3c8", "#f7c8e0"];

  return (
    <div className="scrapbook-desk px-3 pb-12 pt-4 sm:px-6 lg:px-10">
      <motion.div
        className="notebook-page relative mx-auto max-w-6xl overflow-visible px-5 pb-10 pt-14 sm:px-10 sm:pb-12 sm:pt-16 lg:px-14"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <Floaty className="pointer-events-none absolute right-[18%] top-8 hidden sm:block" y={14} rotate={16} duration={4.2} delay={0.5}>
          <Star className="h-8 w-8 text-[#ffd36a]" />
        </Floaty>
        <Floaty className="pointer-events-none absolute bottom-24 left-[12%] hidden sm:block" y={10} rotate={-12} duration={5.1} delay={1}>
          <Star className="h-6 w-6 text-[#ee6a9f]" />
        </Floaty>
        <Floaty className="pointer-events-none absolute bottom-10 right-[28%] hidden sm:block" y={12} rotate={10} duration={3.8} delay={0.2}>
          <Star className="h-5 w-5 text-[#7db8cc]" />
        </Floaty>
        <div className="relative grid items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <motion.div variants={fade} className="relative mx-auto w-full max-w-[280px]">
            {ig && (
              <Floaty className="absolute -left-3 -top-10 z-20 w-[92px] sm:-left-8" y={8} x={5} rotate={4} duration={5.2} delay={0.2}>
                <div className="relative -rotate-12 rounded-md bg-white p-1.5 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrSrc(ig)} alt="QR Instagram" className="h-full w-full" />
                  <PushPin className="absolute -right-2 -top-3 h-7 w-7" />
                </div>
              </Floaty>
            )}
            {tt && (
              <Floaty className="absolute -right-2 top-8 z-20 w-[78px] sm:-right-7" y={11} x={-4} rotate={-3} duration={4.6} delay={0.6}>
                <div className="rotate-6 rounded-md bg-white p-1.5 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrSrc(tt)} alt="QR TikTok" className="h-full w-full" />
                </div>
              </Floaty>
            )}

            <Floaty y={7} x={3} rotate={1.8} duration={5.6}>
              <div className="polaroid-clip relative z-[1] rotate-[-3deg]">
                <BinderClip className="absolute left-1/2 top-[-18px] z-10 h-10 w-16 -translate-x-1/2" />
                <div className="washi absolute -left-4 top-8 z-10 h-5 w-16 -rotate-12" />
                {site.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={withBase(site.photo)} alt={site.name} className="aspect-[4/5] w-full object-cover" />
                ) : (
                  <div className="grid aspect-[4/5] place-items-center bg-[#ffe4ef] font-bubble text-6xl font-bold text-white">
                    {(site.nickname || firstName).slice(0, 1)}
                  </div>
                )}
              </div>
            </Floaty>

            {ig && (
              <p className="mt-3 -rotate-2 text-center font-script text-2xl text-[#ee6a9f]">My Instagram</p>
            )}
            {gh && (
              <Floaty className="relative mt-4 ml-auto w-[88px]" y={9} x={-3} rotate={3} duration={4.4} delay={0.4}>
                <div className="relative -rotate-3 rounded-sm bg-[#eaf3ff] p-1.5 shadow">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qrSrc(gh)} alt="QR GitHub" className="w-full" />
                  <span className="mt-1 block text-center text-[10px] font-bold tracking-wide text-[#6a3348]">GitHub</span>
                  <Floaty className="absolute -right-5 bottom-1" y={5} rotate={12} duration={3.2} delay={0.8}>
                    <Star className="h-6 w-6 text-[#7db8cc]" />
                  </Floaty>
                </div>
              </Floaty>
            )}
          </motion.div>

          <motion.div variants={fade} className="relative pt-2 lg:pr-[240px]">
            <p className="font-script text-4xl text-[#7db8cc] sm:text-5xl">Hi, I&apos;m</p>
            <h1 className="font-bubble text-5xl font-bold uppercase leading-[0.9] text-[#6a3348] sm:text-7xl">
              {firstName}
            </h1>
            <Floaty className="inline-block" y={6} rotate={10} duration={3.4}>
              <Star className="my-1 h-7 w-7 text-[#ffd36a]" />
            </Floaty>
            <p className="font-script text-3xl text-[#7db8cc] sm:text-4xl">You can call me</p>
            <p className="font-logo text-5xl leading-none text-[#ee6a9f] sm:text-7xl">{site.nickname || firstName}</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#6a3348] sm:text-base">
              {site.about}{" "}
              <span className="font-bold">{site.greeting}</span>
              {site.tagline ? `. ${site.tagline}.` : "."}
            </p>

            <Floaty className="relative mt-8 w-full max-w-sm lg:absolute lg:-right-8 lg:top-2 lg:mt-0 lg:w-[220px]" y={12} x={6} rotate={2.2} duration={5.4} delay={0.3}>
              <div className="rotate-3 rounded-[6px] bg-[#ffe58a] px-5 py-4 shadow-[8px_12px_0_rgba(196,92,122,0.12)] lg:rotate-[8deg]">
                <p className="font-script text-2xl text-[#c45c7a]">Let&apos;s contact!</p>
                <Squiggle className="mb-2 h-4 w-16 text-[#ee6a9f]" />
                {site.email && <p className="text-xs font-bold text-[#6a3348]">{site.email}</p>}
                {site.instagram && <p className="mt-1 text-xs font-bold text-[#6a3348]">@{site.instagram.replace("@", "")}</p>}
                {site.location && <p className="mt-1 text-xs font-bold text-[#6a3348]">{site.location}</p>}
                <Link href="/kontak" className="mt-3 inline-block text-xs font-extrabold uppercase tracking-wider text-[#c45c7a]">
                  Kirim pesan
                </Link>
              </div>
            </Floaty>
          </motion.div>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div variants={fade} className="space-y-8">
            <Floaty y={8} rotate={1.4} duration={6.2} delay={0.15}>
              <div className="sticky-note relative rotate-[-2deg] px-5 py-5 sm:px-7">
                <span className="scrap-pill">EXPERIENCE</span>
                <ul className="mt-4 space-y-4">
                  {(site.experience || []).map((item) => (
                    <li key={item.id}>
                      <p className="font-bubble text-sm font-bold uppercase text-[#6a3348]">{item.org}</p>
                      <p className="text-xs font-extrabold text-[#c45c7a]">
                        {item.role} · {item.period}
                      </p>
                      {item.description ? (
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#a05d76]">{item.description}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Floaty>

            {(site.internships || []).length > 0 && (
              <Floaty y={7} rotate={-1.2} duration={5.8} delay={0.35}>
                <div className="sticky-note sticky-note-mint relative rotate-[2deg] px-5 py-5 sm:px-7">
                  <span className="scrap-pill" style={{ background: "#cde7ff", borderColor: "#c45c7a" }}>
                    INTERNSHIP
                  </span>
                  <ul className="mt-4 space-y-4">
                    {(site.internships || []).map((item) => (
                      <li key={item.id}>
                        <p className="font-bubble text-sm font-bold uppercase text-[#6a3348]">{item.org}</p>
                        <p className="text-xs font-extrabold text-[#c45c7a]">
                          {item.role}
                          {item.period ? ` · ${item.period}` : ""}
                        </p>
                        {item.description ? (
                          <p className="mt-1 text-xs font-semibold leading-relaxed text-[#a05d76]">
                            {item.description}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </Floaty>
            )}
          </motion.div>

          <motion.div variants={fade} className="pt-2">
            <span className="scrap-pill" style={{ background: "#ffd0a8", borderColor: "#7db8cc", color: "#c45c7a" }}>
              EDUCATION
            </span>
            <div className="mt-4 space-y-3">
              {site.education.map((item) => (
                <div key={item.id}>
                  <p className="font-bubble text-base font-bold uppercase text-[#6a3348]">{item.school}</p>
                  <p className="text-sm font-semibold text-[#a05d76]">
                    {item.period} · {item.major}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.fields.map((field, i) => (
                <Floaty key={field.slug} y={6 + (i % 3)} rotate={i % 2 === 0 ? 3 : -3} duration={3.8 + i * 0.35} delay={i * 0.12}>
                  <Link
                    href={`/bidang/${field.slug}`}
                    className="torn-tag transition hover:-translate-y-1"
                    style={{ background: tagColors[i % tagColors.length], transform: `rotate(${i % 2 === 0 ? -2 : 3}deg)` }}
                  >
                    {field.title.toUpperCase()}
                  </Link>
                </Floaty>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
          <motion.div variants={fade}>
            <span className="scrap-pill" style={{ background: "#cde7ff", borderColor: "#c45c7a" }}>
              CERTIFICATION
            </span>
            <ul className="mt-4 space-y-2">
              {certs.map((cert) => (
                <li key={cert.id} className="text-sm font-semibold text-[#6a3348]">
                  {cert.title}
                  <span className="block text-xs font-bold text-[#a05d76]">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date.slice(0, 4)}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/sertifikat" className="mt-3 inline-block text-xs font-extrabold uppercase tracking-wider text-[#c45c7a]">
              Lihat semua sertifikat
            </Link>
          </motion.div>

          <motion.div variants={fade}>
            <span className="scrap-pill" style={{ background: "#d5f3c8", borderColor: "#c45c7a" }}>
              SOFTWARES
            </span>
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
              {software.map((tool, i) => (
                <Floaty key={tool.id} y={5 + (i % 4)} rotate={i % 2 === 0 ? 4 : -4} duration={3.6 + (i % 5) * 0.4} delay={i * 0.08}>
                  <div
                    className="grid aspect-square place-items-center rounded-2xl bg-[#ee6a9f] shadow-[3px_4px_0_rgba(196,92,122,0.25)] transition hover:-translate-y-1 hover:shadow-[4px_8px_0_rgba(196,92,122,0.2)]"
                    title={tool.name}
                  >
                    <ToolIcon tool={tool} size={28} className="rounded-md bg-white" />
                  </div>
                </Floaty>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function PushPin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden>
      <ellipse cx="16" cy="10" rx="9" ry="8" fill="#e24b4b" />
      <ellipse cx="13" cy="7" rx="3" ry="2.2" fill="#ffd0d0" />
      <rect x="14.5" y="16" width="3" height="18" rx="1" fill="#c9d0d6" />
      <polygon points="14.5,34 17.5,34 16,40" fill="#9aa3ab" />
    </svg>
  );
}

function BinderClip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      <rect x="18" y="10" width="28" height="18" rx="3" fill="#d5dbe0" stroke="#9aa3ab" strokeWidth="2" />
      <rect x="22" y="4" width="20" height="10" rx="2" fill="#eef1f4" stroke="#9aa3ab" strokeWidth="2" />
      <path d="M24 28v8M40 28v8" stroke="#9aa3ab" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 3l2.2 6.4H21l-5.3 3.9 2 6.2L12 16.4 6.3 19.5l2-6.2L3 9.4h6.8L12 3z" />
    </svg>
  );
}

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 16" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M2 10c8-10 16 10 24 0s16 10 24 0 16 10 24 0" strokeLinecap="round" />
    </svg>
  );
}
