import Link from "next/link";
import { notFound } from "next/navigation";
import { CertificateCard } from "@/components/CertificateCard";
import { getCertificates, getSite } from "@/lib/store";

export async function generateStaticParams() {
  const site = await getSite();
  return site.fields.map((field) => ({ slug: field.slug }));
}

export default async function BidangDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const site = await getSite();
  const field = site.fields.find((f) => f.slug === slug);
  if (!field) notFound();
  const certs = (await getCertificates()).filter((c) => {
    const cat = c.category.trim().toLowerCase();
    return cat === field.slug || cat === field.title.toLowerCase();
  });

  return (
    <div className="page-pad">
      <Link href="/tentang" className="mx-auto block w-fit text-sm font-bold text-[var(--theme-accent)]">
        Kembali ke tentang
      </Link>
      <div className="mt-4 text-center">
        <p className="sticker mx-auto w-fit">Bidang</p>
        <h1 className="page-title">{field.title}</h1>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-[var(--theme-muted)]">{field.description}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="kawaii-card rounded-[28px] p-5">
          <h2 className="font-display text-xl font-semibold">Skill</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {field.skills.map((s) => (
              <span key={s} className="rounded-full bg-[var(--theme-paper)] px-3 py-1 text-sm font-bold text-[var(--theme-accent)]">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="kawaii-card rounded-[28px] p-5">
          <h2 className="font-display text-xl font-semibold">Yang biasanya dikerjakan</h2>
          <ul className="mt-3 space-y-2 text-[var(--theme-ink)]">
            {field.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--theme-accent)]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Sertifikat di bidang ini</h2>
        {certs.length === 0 ? (
          <p className="mt-3 text-[var(--theme-muted)]">Belum ada sertifikat di sini.</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {certs.map((cert) => (
              <CertificateCard key={cert.id} cert={cert} fieldTitle={field.title} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
