import { ContactForm } from "@/components/ContactForm";
import { getSite } from "@/lib/store";

export default async function KontakPage() {
  const site = await getSite();
  return (
    <div className="page-pad">
      <p className="page-kicker sticker mx-auto w-fit">Let&apos;s talk</p>
      <h1 className="page-title">Yuk berkolaborasi</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-[var(--theme-muted)]">
        Punya proyek, kolaborasi, atau sekadar ingin menyapa? Kirim pesan, langsung masuk ke email Ciaa.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <div className="kawaii-card rounded-[28px] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">Email</p>
            <p className="mt-1 font-semibold">{site.email || "belum diisi"}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">Lokasi</p>
            <p className="mt-1 font-semibold">{site.location || "Indonesia"}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">Ketersediaan</p>
            <p className="mt-1 font-semibold">Terbuka untuk peluang baru</p>
            {site.instagram && (
              <>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">Instagram</p>
                <p className="mt-1 font-semibold">{site.instagram}</p>
              </>
            )}
            {site.tiktok && (
              <>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">TikTok</p>
                <p className="mt-1 font-semibold">{site.tiktok}</p>
              </>
            )}
            {site.github && (
              <>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--theme-accent)]">GitHub</p>
                <p className="mt-1 font-semibold">{site.github}</p>
              </>
            )}
          </div>
          <div className="kawaii-card rounded-[28px] p-5">
            <p className="font-display text-lg font-semibold text-[var(--theme-accent)]">Bidang</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--theme-muted)]">{site.tagline}</p>
          </div>
        </div>
        <ContactForm to={site.email || "suciana.work@gmail.com"} />
      </div>
    </div>
  );
}
