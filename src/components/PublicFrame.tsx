"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { themeFromPath } from "@/lib/theme";

export function PublicFrame({
  name,
  nickname,
  photo,
  children,
}: {
  name: string;
  nickname?: string;
  photo?: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const theme = themeFromPath(path);
  const brand = nickname || name;

  if (path.startsWith("/sakura")) {
    return (
      <div data-theme="admin" className="gingham flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  return (
    <div data-theme={theme} className="page-shell flex min-h-screen flex-col">
      <Navbar brand={brand} photo={photo} />
      <main className="flex-1">{children}</main>
      <Footer name={brand} />
    </div>
  );
}
