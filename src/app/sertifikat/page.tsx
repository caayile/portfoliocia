import { CertificateGallery } from "@/components/CertificateGallery";
import { getCertificates, getSite } from "@/lib/store";

export default async function SertifikatPage() {
  const site = await getSite();
  const certificates = await getCertificates();
  return <CertificateGallery certificates={certificates} fields={site.fields} />;
}
