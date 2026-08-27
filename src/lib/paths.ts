export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string) {
  if (!path) return path;
  if (/^(https?:|data:|mailto:|tel:)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
