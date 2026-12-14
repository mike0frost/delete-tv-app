import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import {
  CAMPAIGN_NAME, CONTACT_EMAIL, FILMFREEWAY_URL, INSTAGRAM_URL, ORGANIZATION_ID,
  SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEBSITE_ID,
} from "./lib/site";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `DELETE TV — Experimental Film & Video Art | ${CAMPAIGN_NAME}`,
  description: SITE_DESCRIPTION,
};

const siteGraph = [
  {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    foundingDate: "2015",
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL, FILMFREEWAY_URL],
    knowsAbout: ["Experimental film", "Video art", "AI cinema", "Moving image art"],
  },
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <JsonLd graph={siteGraph} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S99H7Z1TBE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-S99H7Z1TBE');
          `}
        </Script>
      </body>
    </html>
  );
}
