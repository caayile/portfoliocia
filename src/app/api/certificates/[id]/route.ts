import { isLoggedIn } from "@/lib/auth";
import { getCertificates, saveCertificates } from "@/lib/store";
import { NextResponse } from "next/server";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isLoggedIn())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const list = await getCertificates();
  const idx = list.findIndex((c) => c.id === id);
  if (idx === -1) return NextResponse.json({ error: "not found" }, { status: 404 });
  list[idx] = {
    ...list[idx],
    title: String(body.title ?? list[idx].title),
    issuer: String(body.issuer ?? list[idx].issuer),
    date: String(body.date ?? list[idx].date),
    category: String(body.category ?? list[idx].category),
    image: String(body.image ?? list[idx].image),
    description: String(body.description ?? list[idx].description),
  };
  await saveCertificates(list);
  return NextResponse.json(list[idx]);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isLoggedIn())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const list = await getCertificates();
  await saveCertificates(list.filter((c) => c.id !== id));
  return NextResponse.json({ ok: true });
}
