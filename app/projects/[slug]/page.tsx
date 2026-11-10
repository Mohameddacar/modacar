import { projects } from "@/data/projects";
import ClientRedirect from "./ClientRedirect";

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default function ProjectCaseStudy() {
  return <ClientRedirect />;
}
