import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: `Software systems, applied AI products, and full-stack platforms built by ${profile.name} (${profile.role}).`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects | ${profile.name}`,
    description: `Software systems, applied AI products, and full-stack platforms built by ${profile.name}.`,
    url: `${profile.siteUrl}/projects`,
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

