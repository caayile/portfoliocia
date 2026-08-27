import { isLoggedIn } from "@/lib/auth";
import { addMessage, deleteMessage, getMessages, getSite, updateMessage } from "@/lib/store";
import { sendContactEmail } from "@/lib/email";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (String(body.website || "").trim()) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Lengkapi nama, email, dan pesan." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
    }
    if (name.length > 120 || email.length > 160 || message.length > 5000) {
      return NextResponse.json({ error: "Isi pesan terlalu panjang." }, { status: 400 });
    }

    const site = await getSite();
    const to = site.email || process.env.CONTACT_EMAIL || "suciana.work@gmail.com";
    const origin = req.headers.get("origin") || new URL(req.url).origin;

    let emailed = true;
    let emailError: string | undefined;
    try {
      await sendContactEmail({ name, email, message, to, origin });
    } catch (error) {
      emailed = false;
      emailError = error instanceof Error ? error.message : "Gagal kirim email";
      console.error("[kontak] gagal kirim email:", emailError);
    }

    await addMessage({ name, email, message, emailed, emailError });

    return NextResponse.json({ ok: true, emailed });
  } catch {
    return NextResponse.json({ error: "Gagal mengirim pesan. Coba lagi." }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Sesi habis. Masuk lagi lewat /sakura." }, { status: 401 });
  }
  return NextResponse.json(await getMessages());
}

export async function PATCH(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Sesi habis. Masuk lagi lewat /sakura." }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  const id = String(body.id || "");
  if (!id) return NextResponse.json({ error: "ID pesan wajib ada." }, { status: 400 });
  const updated = await updateMessage(id, { read: Boolean(body.read) });
  if (!updated) return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ ok: true, message: updated });
}

export async function DELETE(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Sesi habis. Masuk lagi lewat /sakura." }, { status: 401 });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID pesan wajib ada." }, { status: 400 });
  await deleteMessage(id);
  return NextResponse.json({ ok: true });
}
