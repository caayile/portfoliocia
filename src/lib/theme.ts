export function themeFromPath(path: string) {
  if (path.startsWith("/tentang")) return "about";
  if (path.startsWith("/sertifikat")) return "certs";
  if (path.startsWith("/kontak")) return "contact";
  if (path.startsWith("/bidang/web-programmer")) return "web";
  if (path.startsWith("/bidang/data-entry")) return "data";
  if (path.startsWith("/bidang/design")) return "design";
  if (path.startsWith("/bidang/content-creator")) return "content";
  if (path.startsWith("/bidang/editor-video")) return "video";
  if (path.startsWith("/project")) return "works";
  if (path.startsWith("/bidang")) return "works";
  if (path.startsWith("/sakura")) return "admin";
  return "home";
}
