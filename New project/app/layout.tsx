import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "One Planet Market | Ethical Marketplace for Global Makers",
    template: "%s | One Planet Market"
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "ethical marketplace",
    "sustainable products",
    "artisan platform",
    "fair trade technology",
    "responsible sourcing"
  ],
  openGraph: {
    title: "One Planet Market",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "One Planet Market",
    description: siteConfig.description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-brand-cream text-brand-ink antialiased">
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(188,142,94,0.18),_transparent_28%),radial-gradient(circle_at_80%_10%,_rgba(64,88,73,0.16),_transparent_24%),linear-gradient(180deg,_#f5efe5_0%,_#f7f2ea_36%,_#f8f4ed_100%)]" />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
