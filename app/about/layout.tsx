import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${profile.name} — ${profile.role} based in ${profile.location}. Connect on YouTube, Facebook, LinkedIn, GitHub, TikTok, and Telegram.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${profile.name} | ${profile.role}`,
    description: profile.fullBio,
    url: `${profile.siteUrl}/about`,
  },
};

const aboutProfileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${profile.siteUrl}/about/#profilepage`,
  url: `${profile.siteUrl}/about`,
  name: `About ${profile.name}`,
  description: profile.fullBio,
  isPartOf: {
    "@id": `${profile.siteUrl}/#website`,
  },
  mainEntity: {
    "@id": `${profile.siteUrl}/#person`,
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutProfileJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}

