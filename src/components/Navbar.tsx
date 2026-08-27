"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";

const links = [
  { href: "/", label: "Home", icon: "/nav/home.png", alt: "Ikon rumah pastel" },
  { href: "/tentang", label: "About", icon: "/nav/about.png", alt: "Ikon karakter lucu" },
  { href: "/project", label: "Project", icon: "/nav/project.png", alt: "Ikon notes dan pensil" },
  { href: "/sertifikat", label: "Certificates", icon: "/nav/certificates.png", alt: "Ikon buku catatan" },
  { href: "/kontak", label: "Contact", icon: "/nav/contact.png", alt: "Ikon balon chat hati" },
];

export function Navbar({ brand, photo }: { brand: string; photo?: string }) {
  const path = usePathname();
  if (path.startsWith("/sakura")) return null;

  return (
    <header className="site-header">
      <div className="header-banner">
        {photo ? (
          <Image
            src={withBase(photo)}
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="header-banner-photo"
            priority
            unoptimized
          />
        ) : null}
        <div className="header-banner-veil" aria-hidden />
        <Link href="/" className="header-logo" aria-label={`${brand} — beranda`}>
          <svg className="header-logo-heart" viewBox="0 0 120 104" aria-hidden>
            <path
              d="M60 100C24 74 4 56 4 34.5C4 17 17.5 4 34 4c10 0 19 5.5 26 15C67 9.5 76 4 86 4c16.5 0 30 13 30 30.5C116 56 96 74 60 100z"
              fill="#ffd7e7"
              stroke="#ff9dc4"
              strokeWidth="6"
            />
          </svg>
          <span className="header-logo-text">{brand}</span>
        </Link>
      </div>

      <nav className="nav-strip" aria-label="Navigasi utama">
        <ul className="nav-strip-row">
          {links.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-img-item ${active ? "is-active" : ""}`}
                >
                  <span className="nav-img-shell">
                    <Image src={withBase(l.icon)} alt={l.alt} width={96} height={96} className="nav-img" unoptimized />
                  </span>
                  <span className="nav-img-label">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="lace-bottom" aria-hidden />
      </nav>
    </header>
  );
}
