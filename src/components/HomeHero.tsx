"use client";

import { ToolIcon } from "@/components/ToolIcon";
import type { ToolItem } from "@/lib/types";
import { motion } from "framer-motion";
import { useMemo } from "react";

const spots = [
  { left: "6%", top: "10%" },
  { left: "86%", top: "8%" },
  { left: "8%", top: "30%" },
  { left: "88%", top: "26%" },
  { left: "10%", top: "52%" },
  { left: "86%", top: "50%" },
  { left: "7%", top: "74%" },
  { left: "84%", top: "72%" },
  { left: "20%", top: "6%" },
  { left: "74%", top: "5%" },
  { left: "22%", top: "86%" },
  { left: "72%", top: "88%" },
  { left: "16%", top: "18%" },
  { left: "80%", top: "16%" },
  { left: "16%", top: "64%" },
  { left: "78%", top: "62%" },
  { left: "28%", top: "10%" },
  { left: "66%", top: "9%" },
  { left: "30%", top: "80%" },
  { left: "64%", top: "78%" },
  { left: "5%", top: "42%" },
  { left: "91%", top: "40%" },
  { left: "24%", top: "38%" },
  { left: "72%", top: "36%" },
  { left: "20%", top: "56%" },
  { left: "76%", top: "54%" },
  { left: "36%", top: "90%" },
  { left: "58%", top: "92%" },
  { left: "40%", top: "7%" },
  { left: "54%", top: "6%" },
  { left: "42%", top: "84%" },
];

function PosterWord({ text }: { text: string }) {
  return (
    <span className="poster-word">
      <span className="poster-back" aria-hidden>
        {text}
      </span>
      <span className="poster-mid" aria-hidden>
        {text}
      </span>
      <span className="poster-fill">{text}</span>
    </span>
  );
}

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.8 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" />
    </svg>
  );
}

function Bow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 44" className={className} aria-hidden>
      <path fill="#c8e86a" d="M40 22c-8-16-28-18-34-8 8 4 14 8 18 16 6-4 12-8 16-8z" />
      <path fill="#d4f07a" d="M40 22c8-16 28-18 34-8-8 4-14 8-18 16-6-4-12-8-16-8z" />
      <circle cx="40" cy="24" r="7" fill="#ffe36a" />
    </svg>
  );
}

export function HomeHero({
  nickname,
  tools,
}: {
  nickname: string;
  tools: ToolItem[];
}) {
  const floaters = useMemo(
    () => tools.map((tool, i) => ({ tool, ...spots[i % spots.length] })),
    [tools]
  );

  const curtainMotion = {
    width: ["52%", "13%", "13%", "52%"],
  };
  const curtainTransition = {
    duration: 8,
    times: [0, 0.22, 0.78, 1],
    repeat: Infinity,
    ease: "easeInOut" as const,
    repeatDelay: 0.8,
  };

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[linear-gradient(180deg,#eaf4ff_0%,#fff_18%,#fff_78%,#ffe9f2_100%)] px-4 pb-20 pt-4 sm:px-8">
      <motion.div
        className="hero-curtain hero-curtain-left"
        initial={{ width: "52%" }}
        animate={curtainMotion}
        transition={curtainTransition}
      >
        <Bow className="absolute bottom-[18%] right-1 h-9 w-14 sm:h-12 sm:w-20" />
      </motion.div>
      <motion.div
        className="hero-curtain hero-curtain-right"
        initial={{ width: "52%" }}
        animate={curtainMotion}
        transition={curtainTransition}
      >
        <Bow className="absolute bottom-[18%] left-1 h-9 w-14 sm:h-12 sm:w-20" />
      </motion.div>
      <div className="pointer-events-none absolute left-1/2 top-2 z-[7] h-16 w-28 -translate-x-1/2 rounded-full bg-[#ffe9a0] opacity-70 blur-2xl sm:h-24 sm:w-40" />

      <Star className="floaty pointer-events-none absolute left-[22%] top-[14%] z-10 h-6 w-6 text-[#ffe36a]" />
      <Star className="floaty pointer-events-none absolute right-[24%] top-[18%] z-10 h-5 w-5 text-[#d7c4ff]" />
      <Star className="floaty pointer-events-none absolute left-[18%] bottom-[22%] z-10 h-7 w-7 text-[#ffb0d6]" />
      <Star className="floaty pointer-events-none absolute right-[16%] bottom-[26%] z-10 h-6 w-6 text-[#ffe36a]" />

      {floaters.map(({ tool, left, top }, i) => (
        <div
          key={`${tool.id}-${i}`}
          className={`absolute z-10 h-11 w-11 sm:h-14 sm:w-14 ${i > 9 ? "hidden sm:block" : ""} ${i > 17 ? "sm:hidden lg:block" : ""}`}
          style={{ left, top }}
          title={tool.name}
        >
          <div
            className="floaty h-full w-full rounded-2xl border-2 border-white bg-white/90 shadow-[0_8px_18px_rgba(238,110,154,0.16)]"
            style={{
              animationDelay: `${i * 0.16}s`,
              animationDuration: `${3.5 + (i % 6) * 0.4}s`,
            }}
          >
            <div className="grid h-full w-full place-items-center">
              <ToolIcon tool={tool} size={32} className="rounded-xl bg-transparent" />
            </div>
          </div>
        </div>
      ))}

      <div className="relative z-20 mx-auto flex min-h-[74vh] max-w-5xl flex-col items-center justify-center px-[14%] text-center sm:px-8">
        <h1 className="flex flex-col items-center">
          <span className="-rotate-6">
            <PosterWord text="portfolio" />
          </span>
          <span className="-mt-3 rotate-6 sm:-mt-5">
            <PosterWord text="ciaa" />
          </span>
        </h1>
        <p className="mt-6 max-w-md font-bubble text-sm font-semibold uppercase tracking-[0.18em] text-[#7a3d6a] sm:text-base">
          {nickname}
        </p>
      </div>
    </section>
  );
}
