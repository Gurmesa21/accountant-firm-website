import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { getAssetSrc, siteData } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B132B",
};

export const metadata: Metadata = {
  title: {
    default: `${siteData.brand.name} | ${siteData.brand.tagline}`,
    template: `%s | ${siteData.brand.name}`,
  },
  description: siteData.home.hero.description,
  openGraph: {
    type: "website",
    locale: "en_ET",
    siteName: siteData.brand.name,
    title: siteData.brand.name,
    description: siteData.brand.tagline,
    images: [{ url: getAssetSrc("officeInterior"), width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: siteData.brand.name,
    description: siteData.home.hero.description,
    telephone: siteData.brand.contact.phone,
    email: siteData.brand.contact.email,
    areaServed: siteData.brand.country,
    currenciesAccepted: siteData.brand.currency,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteData.brand.contact.address,
      addressLocality: siteData.brand.city,
      addressCountry: "ET",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0B132B]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
