import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const headingFont = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
});

const serifFont = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  subsets: ["latin"],
});

const sansFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Mohamed Dacar is a Somali AI Engineer Specialist, Software Engineer, Data Analyst, and Technology Content Creator based in Mogadishu, Somalia. Explore his AI products, prompt library, and Somali tech education.",
  keywords: [
    "Mohamed Dacar",
    "Moha Dacar",
    "Mohamed Dacar Mohumed",
    "mohadacar.dev",
    "AI Engineer Specialist Somalia",
    "Content Creator Mogadishu Somalia",
    "Software Engineer Mogadishu Somalia",
    "Applied AI Engineer",
    "Data Analyst Somalia",
    "Somali Tech Content Creator",
    "YouTube mohameddacar0",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description: profile.shortBio,
    firstName: profile.givenName,
    lastName: profile.familyName,
    username: "mohameddacar0",
    images: [
      {
        url: "/images/mohamed-dacar-suit.jpg",
        width: 819,
        height: 1024,
        alt: `${profile.name} — ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.shortBio,
    images: ["/images/mohamed-dacar-suit.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: profile.name,
      alternateName: "mohadacar.dev",
      description: profile.shortBio,
      inLanguage: ["en", "so"],
      publisher: {
        "@id": `${profile.siteUrl}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#profilepage`,
      url: profile.siteUrl,
      name: `${profile.name} | ${profile.role}`,
      description: profile.fullBio,
      isPartOf: {
        "@id": `${profile.siteUrl}/#website`,
      },
      mainEntity: {
        "@id": `${profile.siteUrl}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      givenName: profile.givenName,
      familyName: profile.familyName,
      alternateName: profile.alternateNames,
      url: profile.siteUrl,
      mainEntityOfPage: {
        "@id": `${profile.siteUrl}/#profilepage`,
      },
      image: [
        {
          "@type": "ImageObject",
          "@id": `${profile.siteUrl}/#portrait`,
          url: profile.portraitImage,
          contentUrl: profile.portraitImage,
          width: 819,
          height: 1024,
          caption: `${profile.name} — ${profile.role} in ${profile.location}`,
        },
        {
          "@type": "ImageObject",
          url: `${profile.siteUrl}/images/dacar.png`,
          contentUrl: `${profile.siteUrl}/images/dacar.png`,
          width: 1122,
          height: 1402,
          caption: `${profile.name} — Somali AI Engineer Specialist & Content Creator`,
        },
      ],
      jobTitle: profile.role,
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "AI Engineer Specialist",
          occupationLocation: { "@type": "City", name: profile.city },
        },
        {
          "@type": "Occupation",
          name: "Software Engineer",
          occupationLocation: { "@type": "City", name: profile.city },
        },
        {
          "@type": "Occupation",
          name: "Technology Content Creator",
          occupationLocation: { "@type": "City", name: profile.city },
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: profile.almaMater,
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: profile.degree,
      },
      description: profile.fullBio,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: profile.countryCode,
      },
      nationality: {
        "@type": "Country",
        name: profile.country,
      },
      knowsLanguage: ["Somali", "English"],
      knowsAbout: profile.knowsAbout,
      sameAs: profile.sameAs,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${serifFont.variable} ${sansFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <head>
        {profile.sameAs.map((url) => (
          <link key={url} rel="me" href={url} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-primary font-sans">{children}</body>
    </html>
  );
}
