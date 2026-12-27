import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { preload } from "react-dom";
import "./fonts.css";
import "./globals.css";
import { SiteNav, SiteFooter, SitePageNav } from "@/components/SiteChrome";
import HireModal from "@/components/HireModal";
import HelpModal from "@/components/HelpModal";
import ScrollReveals from "@/components/ScrollReveals";

/* Geist is the only text face. The reference sets everything in one family
   (Euclid Circular A, which is licensed) at just three weights — 400, 500
   and 700 — so those are the three loaded here. There is no serif: the
   italic accent the hero used has been folded into this family.
   The files are ours: see fonts.css. These two are on every page. */
const FONTS = ["/fonts/geist-latin.woff2", "/fonts/geist-mono-latin.woff2"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Rivago Infotech — Global Staffing & Recruitment",
  description:
    "Rivago Infotech is a global staffing firm placing senior talent across technology, finance, healthcare, legal and more — direct hire, contract and executive search in the US, Canada, the UAE and India.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "Rivago Infotech",
    title: "Rivago Infotech — Global Staffing & Recruitment",
    description:
      "Rivago Infotech is a global staffing firm placing senior talent across technology, finance, healthcare, legal and more — direct hire, contract and executive search in the US, Canada, the UAE and India.",
    url: "/",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rivago Infotech — Global Staffing & Recruitment",
    description:
      "Rivago Infotech is a global staffing firm placing senior talent across technology, finance, healthcare, legal and more — direct hire, contract and executive search in the US, Canada, the UAE and India.",
    images: ["/assets/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  FONTS.forEach((f) => preload(f, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));
  return (
    /* data-scroll-behavior tells Next that <html> scrolls smoothly, so it
       switches that off while changing page. Without it every link glided
       towards the top of the new page, ScrollTrigger.refresh() (ScrollReveals)
       cut in part-way, and the page opened stuck where the last one had been
       scrolled to. */
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteNav />
        {children}
        <HireModal />
        <SiteFooter />
        <HelpModal />
        <SitePageNav />
        <ScrollReveals />
      </body>
    </html>
  );
}
