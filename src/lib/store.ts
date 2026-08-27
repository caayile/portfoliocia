import { promises as fs } from "fs";
import { randomUUID } from "crypto";
import path from "path";
import { unstable_noStore as noStore } from "next/cache";
import type { Certificate, ContactMessage, SiteData } from "./types";

const dataDir = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(dataDir, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, value: unknown) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(path.join(dataDir, file), JSON.stringify(value, null, 2), "utf8");
}

export async function getSite(): Promise<SiteData> {
  if (process.env.GITHUB_PAGES !== "true") noStore();
  const data = await readJson<SiteData>("site.json", {
    name: "Suciana Nurika Apriliani",
    nickname: "Ciaa",
    tagline: "",
    greeting: "",
    bio: "",
    about: "",
    email: "",
    instagram: "",
    tiktok: "",
    github: "",
    location: "",
    photo: "",
    cv: "",
    fields: [],
    tools: [],
    education: [],
    experience: [],
    internships: [],
    projects: [],
  });
  return {
    ...data,
    nickname: data.nickname || "Ciaa",
    cv: data.cv || "",
    education: data.education || [],
    experience: data.experience || [],
    internships: data.internships || [],
    projects: data.projects || [],
    tools: data.tools || [],
    fields: data.fields || [],
  };
}

export async function saveSite(site: SiteData) {
  await writeJson("site.json", site);
}

export async function getCertificates(): Promise<Certificate[]> {
  if (process.env.GITHUB_PAGES !== "true") noStore();
  const list = await readJson<Certificate[]>("certificates.json", []);
  return list.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function saveCertificates(list: Certificate[]) {
  await writeJson("certificates.json", list);
}

export async function getMessages(): Promise<ContactMessage[]> {
  if (process.env.GITHUB_PAGES !== "true") noStore();
  const list = await readJson<ContactMessage[]>("messages.json", []);
  return list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addMessage(entry: Omit<ContactMessage, "id" | "createdAt" | "read">) {
  const list = await readJson<ContactMessage[]>("messages.json", []);
  const saved: ContactMessage = {
    ...entry,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
  };
  list.push(saved);
  await writeJson("messages.json", list);
  return saved;
}

export async function updateMessage(id: string, patch: Partial<ContactMessage>) {
  const list = await readJson<ContactMessage[]>("messages.json", []);
  const next = list.map((m) => (m.id === id ? { ...m, ...patch, id: m.id } : m));
  await writeJson("messages.json", next);
  return next.find((m) => m.id === id) || null;
}

export async function deleteMessage(id: string) {
  const list = await readJson<ContactMessage[]>("messages.json", []);
  await writeJson(
    "messages.json",
    list.filter((m) => m.id !== id),
  );
}