import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { getCertificates, getMessages, getSite } from "@/lib/store";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!(await isLoggedIn())) redirect("/sakura");
  const [site, certificates, messages] = await Promise.all([getSite(), getCertificates(), getMessages()]);
  return <AdminDashboard site={site} certificates={certificates} messages={messages} />;
}
