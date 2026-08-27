import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { ToolTrain } from "@/components/ToolOrbit";
import { Wave } from "@/components/Wave";
import { withBase } from "@/lib/paths";
import { getSite } from "@/lib/store";

export default async function HomePage() {
  const site = await getSite();
  const cvName = `CV-${site.name.replace(/\s+/g, "-")}`;
  const cvHref = withBase(site.cv);

  return (
    <div>
      <HomeHero nickname={site.nickname || "Ciaa"} tools={site.tools} />

      <div className="relative z-20 -mt-4 flex flex-wrap justify-center gap-3 px-4 pb-6">
        {site.cv ? (
          <>
            <a href={cvHref} target="_blank" rel="noreferrer" className="cv-btn bg-[#ff7eb3] text-white shadow-[0_5px_0_#ee6a9f]">
              Lihat CV
            </a>
            <a href={cvHref} download={cvName} className="cv-btn border-2 border-[#ff7eb3] bg-white text-[#ee6a9f]">
              Unduh CV
            </a>
          </>
        ) : (
          <>
            <span className="cv-btn cursor-not-allowed bg-[#ffc4d8] text-white">Lihat CV</span>
            <span className="cv-btn cursor-not-allowed border-2 border-[#ffc4d8] bg-white text-[#d48aa6]">
              Unduh CV
            </span>
          </>
        )}
      </div>

      <Wave fill="#fff7fb" />

      <section className="bg-[#fff7fb] px-4 py-10 sm:px-8 lg:px-12">
        <ToolTrain tools={site.tools} />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {site.fields.map((f) => (
            <Link
              key={f.slug}
              href={`/bidang/${f.slug}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#ee6a9f] shadow-sm ring-1 ring-[#ffb4cc]"
            >
              {f.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
