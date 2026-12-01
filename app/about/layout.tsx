import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About Mohamed Dacar",
  description: profile.fullBio,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${profile.name} | ${profile.role}`,
    description: profile.fullBio,
    url: `${profile.siteUrl}/about`,
    images: [
      {
        url: "/images/mohamed-dacar-suit.jpg",
        width: 819,
        height: 1024,
        alt: `${profile.name} — ${profile.role} in ${profile.location}`,
      },
    ],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/about/#profilepage`,
      url: `${profile.siteUrl}/about`,
      name: `About ${profile.name} — ${profile.role}`,
      description: profile.fullBio,
      isPartOf: {
        "@id": `${profile.siteUrl}/#website`,
      },
      mainEntity: {
        "@id": `${profile.siteUrl}/#person`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${profile.siteUrl}/about/#faq`,
      mainEntity: profile.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
