"use client";

import { withBase } from "@/lib/paths";
import { resolveToolIcon } from "@/lib/toolIcons";
import type { ToolItem } from "@/lib/types";
import { useEffect, useState } from "react";

export function ToolIcon({
  tool,
  size = 32,
  className = "",
}: {
  tool: Pick<ToolItem, "id" | "name" | "icon">;
  size?: number;
  className?: string;
}) {
  const src = withBase(resolveToolIcon(tool));
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-[#fff3f8] ${className}`}
      style={{ width: size, height: size }}
      title={tool.name}
    >
      {(!src || failed || !loaded) && (
        <span className="font-display text-xs font-bold text-[#ee6e9a]">{tool.name.slice(0, 1)}</span>
      )}
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          className={`absolute inset-0 h-full w-full object-contain p-0.5 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
