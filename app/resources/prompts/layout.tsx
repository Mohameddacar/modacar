import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Prompt Library",
  description: `Interactive AI & Data Analysis Prompt Library curated by ${profile.name}. Dynamic templates for Business Intelligence, SQL, and AI Agents.`,
  alternates: {
    canonical: "/resources/prompts",
  },
  openGraph: {
    title: `Prompt Library | ${profile.name}`,
    description: `Battle-tested dynamic prompts for data analysis, Power BI business intelligence, code, and AI workflows by ${profile.name}.`,
    url: `${profile.siteUrl}/resources/prompts`,
  },
};

export default function PromptsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

