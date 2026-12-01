import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} (${profile.role} in ${profile.location}) via email, WhatsApp, LinkedIn, Facebook, YouTube, or GitHub.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact ${profile.name}`,
    description: `Connect with ${profile.name} for software engineering, applied AI projects, or collaborations.`,
    url: `${profile.siteUrl}/contact`,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

