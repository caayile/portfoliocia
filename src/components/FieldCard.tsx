import Link from "next/link";
import type { FieldItem } from "@/lib/types";

const tilts = ["-2.4deg", "1.8deg", "-1.2deg", "2.2deg", "-1.8deg"];

export function FieldCard({ field, featured = false, index = 0 }: { field: FieldItem; featured?: boolean; index?: number }) {
  return (
    <Link
      href={`/bidang/${field.slug}`}
      className={`polaroid group block p-3 ${featured ? "md:col-span-2" : ""}`}
      style={{ ["--tilt" as string]: tilts[index % tilts.length] }}
    >
      <div className="grid aspect-[4/3] place-items-center rounded-xl" style={{ background: "var(--theme-check)" }}>
        <span className="font-serif text-4xl font-bold italic text-white">{field.title.split(" ")[0]}</span>
      </div>
      <p className="mt-3 text-center font-script text-2xl" style={{ color: "var(--theme-accent)" }}>
        {field.title.toLowerCase()}
      </p>
      <p className="mt-1 text-center text-sm" style={{ color: "var(--theme-muted)" }}>
        {field.short}
      </p>
    </Link>
  );
}
