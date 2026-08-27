import { revalidatePath } from "next/cache";
import { getCertificates, saveCertificates } from "@/lib/store";
import { isLoggedIn } from "@/lib/auth";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET() {
  return NextResponse.json(await getCertificates());
}

export async function POST(req: Request) {
  if (!(await isLoggedIn())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json();
  const list = await getCertificates();
  const cert = {
    id: randomUUID(),
    title: String(body.title || "").trim(),
    issuer: String(body.issuer || "").trim(),
    date: String(body.date || new Date().toISOString().slice(0, 10)),
    category: String(body.category || "").trim(),
    image: String(body.image || ""),
    description: String(body.description || ""),
  };
  if (!cert.title || !cert.issuer) {
    return NextResponse.json({ error: "judul dan penerbit wajib" }, { status: 400 });
  }
  list.unshift(cert);
  await saveCertificates(list);
  revalidatePath("/sertifikat");
  revalidatePath("/");
  revalidatePath("/bidang");
  return NextResponse.json(cert);
}
