"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const quick = [
  { href: "/tentang", label: "About" },
  { href: "/project", label: "Project" },
  { href: "/sertifikat", label: "Certificates" },
  { href: "/kontak", label: "Contact" },
];

export function Footer({ name }: { name: string }) {
  const path = usePathname();
  if (path.startsWith("/sakura")) return null;

  return (
    <footer className="site-footer">
      <div className="lace-top" aria-hidden />
      <div className="site-footer-body">
        <p className="footer-hearts" aria-hidden>
          ♡ ♡ ♡
        </p>
        <nav className="footer-links" aria-label="Navigasi footer">
          {quick.map((q) => (
            <Link key={q.href} href={q.href} className="footer-link">
              {q.label}
            </Link>
          ))}
        </nav>
        <p className="footer-credit">
          © {new Date().getFullYear()} {name} <span aria-hidden>♡</span> portofolio
        </p>
      </div>
      <Link
        href="/sakura"
        aria-label="admin"
        className="absolute bottom-3 right-4 h-3 w-3 rounded-full bg-white opacity-[0.35] hover:opacity-80"
      />
    </footer>
  );
}
