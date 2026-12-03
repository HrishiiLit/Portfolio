import {
  Inter,
  IBM_Plex_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SkipLink from "@/components/ui/SkipLink";
import NekoPet from "@/components/ui/NekoPet";
import { site } from "@/data/site";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "700"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-hrishiilit.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hrishikesh Patil — Developer & Competitive Programmer",
    template: "%s — Hrishikesh Patil",
  },
  description:
    "Portfolio of Hrishikesh Patil (Hrishi), a third-year Computer Science and Engineering (AI) student at KLE Technological University — developer, ICPC regional qualifier, and President of Code Club.",
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: site.name,
    title: "Hrishikesh Patil — Developer & Competitive Programmer",
    description:
      "Third-year CS (AI) student at KLE Technological University. Developer, ICPC regional qualifier, President of Code Club.",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Hrishikesh Patil — Developer & Competitive Programmer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hrishikesh Patil — Developer & Competitive Programmer",
    description:
      "Third-year CS (AI) student at KLE Technological University. Developer, ICPC regional qualifier, President of Code Club.",
    images: ["/og.svg"],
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

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <SkipLink />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <NekoPet />
      </body>
    </html>
  );
}
