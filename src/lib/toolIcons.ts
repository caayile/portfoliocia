import type { ToolItem } from "@/lib/types";

const BY_ID: Record<string, string> = {
  html: "/tools/html5.svg",
  css: "/tools/css.svg",
  js: "/tools/javascript.svg",
  javascript: "/tools/javascript.svg",
  react: "/tools/react.svg",
  "react-js": "/tools/react.svg",
  nextjs: "/tools/nextdotjs.svg",
  tailwind: "/tools/tailwindcss.svg",
  figma: "/tools/figma.svg",
  canva: "/tools/canva.svg",
  photoshop: "/tools/adobephotoshop.svg",
  premiere: "/tools/adobepremierepro.svg",
  capcut: "/tools/capcut.svg",
  excel: "/tools/microsoftexcel.svg",
  word: "/tools/microsoftword.svg",
  git: "/tools/git.svg",
  vscode: "/tools/visualstudiocode.svg",
  github: "/tools/github.svg",
  nodejs: "/tools/nodedotjs.svg",
  "node-js": "/tools/nodedotjs.svg",
  laravel: "/tools/laravel.svg",
  php: "/tools/php.svg",
  blade: "/tools/blade.svg",
  bun: "/tools/bun.svg",
  postgresql: "/tools/postgresql.svg",
  laragon: "/tools/laragon.svg",
  dart: "/tools/dart.svg",
  flutter: "/tools/flutter.svg",
  "android-studio": "/tools/androidstudio.svg",
  unity: "/tools/unity.svg",
  csharp: "/tools/csharp.svg",
  cplusplus: "/tools/cplusplus.svg",
  bootstrap: "/tools/bootstrap.svg",
};

const BY_SLUG: Record<string, string> = {
  html5: "/tools/html5.svg",
  css3: "/tools/css.svg",
  css: "/tools/css.svg",
  javascript: "/tools/javascript.svg",
  react: "/tools/react.svg",
  nextdotjs: "/tools/nextdotjs.svg",
  tailwindcss: "/tools/tailwindcss.svg",
  figma: "/tools/figma.svg",
  canva: "/tools/canva.svg",
  adobephotoshop: "/tools/adobephotoshop.svg",
  adobepremierepro: "/tools/adobepremierepro.svg",
  capcut: "/tools/capcut.svg",
  microsoftexcel: "/tools/microsoftexcel.svg",
  microsoftword: "/tools/microsoftword.svg",
  git: "/tools/git.svg",
  visualstudiocode: "/tools/visualstudiocode.svg",
  github: "/tools/github.svg",
  nodedotjs: "/tools/nodedotjs.svg",
  laravel: "/tools/laravel.svg",
  php: "/tools/php.svg",
  bun: "/tools/bun.svg",
  postgresql: "/tools/postgresql.svg",
  laragon: "/tools/laragon.svg",
  dart: "/tools/dart.svg",
  flutter: "/tools/flutter.svg",
  androidstudio: "/tools/androidstudio.svg",
  unity: "/tools/unity.svg",
  csharp: "/tools/csharp.svg",
  cplusplus: "/tools/cplusplus.svg",
  bootstrap: "/tools/bootstrap.svg",
};

function slugFromName(value: string) {
  const raw = value.trim().toLowerCase();
  if (raw === "c#" || raw === "c sharp") return "csharp";
  if (raw === "c++") return "cplusplus";
  if (raw === "node js" || raw === "nodejs") return "nodejs";
  if (raw === "react js" || raw === "reactjs") return "react-js";
  if (raw === "vs code" || raw === "vscode") return "vscode";
  if (raw === "next.js" || raw === "nextjs") return "nextjs";
  if (raw === "android studio") return "android-studio";
  return raw.replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function resolveToolIcon(tool: Pick<ToolItem, "id" | "name" | "icon">) {
  const icon = (tool.icon || "").trim();
  if (icon.startsWith("/tools/")) return icon;
  if (icon.startsWith("/uploads/")) return icon;

  const fromId = BY_ID[tool.id] || BY_ID[slugFromName(tool.name)];
  if (fromId) return fromId;

  const simple = icon.match(/simpleicons\.org\/([^/?#]+)/i)?.[1];
  if (simple && BY_SLUG[simple.toLowerCase()]) return BY_SLUG[simple.toLowerCase()];

  const localName = icon.match(/\/tools\/([^/?#]+)/i)?.[1];
  if (localName) return `/tools/${localName}`;

  return icon || fromId || "";
}

export function withLocalToolIcons(tools: ToolItem[]): ToolItem[] {
  return tools.map((tool) => ({ ...tool, icon: resolveToolIcon(tool) }));
}
