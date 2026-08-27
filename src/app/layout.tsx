import { Playfair_Display, Great_Vibes, Nunito, Pacifico, Fredoka, Chewy } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { PublicFrame } from "@/components/PublicFrame";
import { withBase } from "@/lib/paths";
import { getSite } from "@/lib/store";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const script = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-script",
  weight: "400",
});

const bubble = Fredoka({
  subsets: ["latin"],
  variable: "--font-bubble",
  weight: ["500", "600", "700"],
});

const fat = Chewy({
  subsets: ["latin"],
  variable: "--font-fat",
  weight: "400",
});

const logo = Pacifico({
  subsets: ["latin"],
  variable: "--font-logo",
  weight: "400",
});

const body = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: `${site.nickname || site.name} · Portofolio`,
    description: site.bio || "Portofolio.",
    icons: { icon: withBase("/favicon.svg") },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang="id">
      <body className={`${serif.variable} ${script.variable} ${body.variable} ${bubble.variable} ${logo.variable} ${fat.variable} font-body antialiased`}>
        <div className="min-h-screen">
          <PublicFrame name={site.name} nickname={site.nickname} photo={site.photo}>
            {children}
          </PublicFrame>
        </div>
      </body>
    </html>
  );
}
