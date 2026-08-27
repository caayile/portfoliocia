import { isLoggedIn } from "@/lib/auth";
import { getSite, saveSite } from "@/lib/store";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getSite());
}

export async function PUT(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Sesi habis. Masuk lagi lewat /sakura." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const current = await getSite();
    const next = {
      ...current,
      ...body,
      fields: Array.isArray(body.fields) ? body.fields : current.fields,
      tools: Array.isArray(body.tools) ? body.tools : current.tools,
      education: Array.isArray(body.education) ? body.education : current.education,
      experience: Array.isArray(body.experience) ? body.experience : current.experience,
      internships: Array.isArray(body.internships) ? body.internships : current.internships,
      projects: Array.isArray(body.projects) ? body.projects : current.projects,
    };
    await saveSite(next);
    revalidatePath("/", "layout");
    revalidatePath("/tentang");
    revalidatePath("/bidang");
    revalidatePath("/project");
    revalidatePath("/sertifikat");
    revalidatePath("/kontak");
    revalidatePath("/sakura/dashboard");
    return NextResponse.json({ ok: true, site: next });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal menulis data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
