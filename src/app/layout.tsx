import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import InitialLoadOverlay from "@/components/layout/InitialLoadOverlay";
import { Toaster } from "@/components/ui/toaster";
import PostHogProvider from "@/components/PostHogProvider";
import { client } from "@/sanity/client";
import { allSolutionsQuery } from "@/sanity/queries";
import JsonLd from "@/components/seo/JsonLd";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LifeHealth — One Healthcare Operating System. Unlimited Solutions.",
    template: "%s | LifeHealth",
  },
  description:
    "A unified digital health platform connecting patients, providers, laboratories, researchers, healthcare organizations, payers, and governments to deliver better healthcare outcomes.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "LifeHealth — One Healthcare Operating System",
    description:
      "A unified digital health platform connecting patients, providers, laboratories, researchers, and governments to deliver better healthcare outcomes.",
    type: "website",
    url: siteUrl,
    siteName: "LifeHealth",
  },
  twitter: {
    card: "summary",
    title: "LifeHealth — One Healthcare Operating System",
    description:
      "A unified digital health platform connecting patients, providers, laboratories, researchers, and governments.",
  },
};

const LOGO_URL = "https://media.base44.com/images/public/6a554b016ff6fa6eb6e63b81/0b5f49e26_LHlogowtag-Copy.jpg";

const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "LifeHealth",
    url: siteUrl,
    logo: LOGO_URL,
    email: "info@lifehealth.global",
    parentOrganization: { "@type": "Organization", name: "CTI Africa LLC" },
    sameAs: [
      "https://www.linkedin.com/company/76553520",
      "https://x.com/LifeHealth4W",
      "https://www.instagram.com/lifehealth4w/",
      "https://www.youtube.com/@CTIAFRICA",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "LifeHealth",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` },
  },
];

type NavSolution = { name: string; slug: string };

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const solutions = await client.fetch<NavSolution[]>(allSolutionsQuery);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={siteJsonLd} />
        <PostHogProvider>
          <InitialLoadOverlay />
          <SiteChrome solutions={solutions}>{children}</SiteChrome>
          <Toaster />
        </PostHogProvider>
      </body>
    </html>
  );
}
