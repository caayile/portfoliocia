import { checkPassword, setSessionCookie } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { password } = await req.json();
  if (!checkPassword(String(password || ""))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  await setSessionCookie();
  return NextResponse.json({ ok: true });
}
