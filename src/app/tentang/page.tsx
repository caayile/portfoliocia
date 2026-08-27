import { AboutScrapbook } from "@/components/AboutScrapbook";
import { getCertificates, getSite } from "@/lib/store";

export default async function TentangPage() {
  const [site, certificates] = await Promise.all([getSite(), getCertificates()]);
  return <AboutScrapbook site={site} certificates={certificates} />;
}
