import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/reveal-observer";
import { site, socials } from "@/content/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: {
    default: "Arya — Build from zero",
    template: "%s · Arya",
  },
  description:
    "Portofolio Arya Septian Anggara: LLM dari nol, agent skills, catatan keputusan, dan evidence AI/ML. Blueprint 2027.",
  applicationName: "Arya — Build from zero",
  keywords: [
    "LLM",
    "AI/ML engineer",
    "pretraining",
    "tokenizer",
    "SFT",
    "Indonesian NLP",
    "agent skills",
    "Kawi",
    "agent-playbook",
    "Jekoor",
  ],
  authors: [{ name: "Arya Septian Anggara" }],
  creator: "Arya Septian Anggara",
  publisher: "Arya Septian Anggara",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Arya — Build from zero",
    title: "Arya — Build from zero",
    description:
      "LLM dari nol, agent skills, catatan keputusan, dan evidence AI/ML. Blueprint 2027.",
    url: "https://aryaseptian.my.id/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arya — Build from zero / blueprint portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya — Build from zero",
    description:
      "LLM dari nol, agent skills, catatan keputusan, dan evidence AI/ML.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arya Septian Anggara",
  description:
    "LLM builder dan independent researcher yang membangun model bahasa kecil dari nol, sistem retrieval/agent, dan dokumentasi keputusan.",
  url: "https://aryaseptian.my.id/",
  jobTitle: "LLM builder / AI-ML engineer",
  email: site.email,
  sameAs: socials.map((social) => social.href),
  knowsAbout: [
    "Pretraining",
    "Tokenizer",
    "SFT",
    "Agent skills",
    "Retrieval",
    "AI/ML engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('motion-ready')",
          }}
        />
        <div className="bg-fx" aria-hidden="true">
          <div className="bg-grid" />
          <div className="bg-aurora bg-aurora--one" />
          <div className="bg-aurora bg-aurora--two" />
          <div className="bg-perspective">
            <div className="bg-perspective-grid" />
          </div>
          <div className="bg-scan" />
        </div>
        <RevealObserver />
        <a id="top" href="#main" className="skip-link">
          Lewat ke konten
        </a>
        <SiteHeader />
        <RevealObserver />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}