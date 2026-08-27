import { ProjectLibrary } from "@/components/ProjectLibrary";
import { getSite } from "@/lib/store";

export default async function ProjectPage() {
  const site = await getSite();
  return <ProjectLibrary projects={site.projects || []} />;
}
