"use client";

import type { ToolItem } from "@/lib/types";
import { ToolIcon } from "@/components/ToolIcon";
import { withBase } from "@/lib/paths";
import { useMemo } from "react";

function ToolFace({ tool }: { tool: ToolItem }) {
  return (
    <div className="tool-chip grid h-full w-full place-items-center rounded-2xl bg-white shadow-[0_8px_20px_rgba(238,110,154,0.16)]">
      <ToolIcon tool={tool} size={36} className="rounded-xl bg-transparent" />
    </div>
  );
}

function ToolRing({
  tools,
  radius,
}: {
  tools: ToolItem[];
  radius: string;
}) {
  return (
    <div className="absolute inset-0">
      {tools.map((tool, i) => {
        const angle = (360 / Math.max(tools.length, 1)) * i;
        return (
          <div
            key={tool.id}
            className="absolute left-1/2 top-1/2 h-11 w-11 sm:h-14 sm:w-14"
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}) rotate(${-angle}deg)`,
            }}
            title={tool.name}
          >
            <div
              className="floaty h-full w-full rounded-2xl border-2 border-white"
              style={{
                animationDelay: `${i * 0.18}s`,
                animationDuration: `${3.6 + (i % 5) * 0.45}s`,
              }}
            >
              <ToolFace tool={tool} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ToolOrbit({ tools, photo, name }: { tools: ToolItem[]; photo: string; name: string }) {
  const { inner, outer } = useMemo(() => {
    const a: ToolItem[] = [];
    const b: ToolItem[] = [];
    tools.forEach((tool, i) => (i % 2 === 0 ? a : b).push(tool));
    return { inner: a, outer: b };
  }, [tools]);

  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[420px] sm:h-[560px] sm:max-w-[560px]">
      <ToolRing tools={inner} radius="clamp(108px, 32vw, 168px)" />
      <ToolRing tools={outer} radius="clamp(158px, 42vw, 238px)" />

      <div
        className="absolute left-1/2 top-1/2 z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:h-40 sm:w-40"
        style={{ background: "linear-gradient(135deg, var(--theme-check), var(--theme-accent))" }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={withBase(photo)} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center px-3 text-center">
            <p className="font-display text-sm font-bold text-white sm:text-base">{name}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MarqueeRow({ tools, direction }: { tools: ToolItem[]; direction: "left" | "right" }) {
  const loop = [...tools, ...tools, ...tools];
  return (
    <div className="train-track">
      <div className={direction === "left" ? "train-left" : "train-right"}>
        {loop.map((tool, i) => (
          <div key={`${tool.id}-${direction}-${i}`} className="train-car" title={tool.name}>
            {tool.icon ? (
              <ToolIcon tool={tool} size={28} className="rounded-md bg-transparent" />
            ) : (
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ffe4ef] text-xs font-bold text-[#ee6a9f]">
                {tool.name.slice(0, 1)}
              </span>
            )}
            <span>{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToolTrain({ tools }: { tools: ToolItem[] }) {
  if (!tools.length) return null;
  const mid = Math.ceil(tools.length / 2);
  const top = tools.slice(0, mid);
  const bottom = tools.slice(mid);
  return (
    <div className="mt-8 space-y-3">
      <MarqueeRow tools={top} direction="left" />
      <MarqueeRow tools={bottom.length ? bottom : top} direction="right" />
    </div>
  );
}
