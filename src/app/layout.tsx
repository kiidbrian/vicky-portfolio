import type {Metadata} from "next";
import {Literata, Public_Sans} from "next/font/google";

import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import GoogleAnalytics from "./components/analytics/GoogleAnalytics";
import VercelAnalytics from "./components/analytics/VercelAnalytics";
import CookieConsent from "./components/analytics/CookieConsent";
import {SITE} from "@/lib/site";

const literata = Literata({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-literata",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Artificial Intelligence and International Dispute Resolution`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Victoria Paintsil",
    "artificial intelligence and law",
    "AI governance",
    "international arbitration",
    "investment arbitration",
    "investor-state dispute settlement",
    "international dispute resolution",
    "Ghana",
  ],
  authors: [{name: SITE.name, url: SITE.url}],
  alternates: {canonical: "/"},
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    images: [{url: "/images/v2.jpeg", width: 771, height: 1080, alt: SITE.name}],
  },
  twitter: {
    card: "summary",
    title: SITE.name,
    description: SITE.description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Lawyer",
  description: SITE.description,
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.linkedin],
  knowsAbout: [
    "Artificial intelligence and law",
    "International arbitration",
    "Investment arbitration",
    "International dispute resolution",
  ],
  alumniOf: [
    {"@type": "CollegeOrUniversity", name: "University of Ghana School of Law"},
    {"@type": "CollegeOrUniversity", name: "SOAS University of London"},
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${literata.variable} ${publicSans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(personJsonLd)}}
        />
        <GoogleAnalytics />
        <VercelAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}
