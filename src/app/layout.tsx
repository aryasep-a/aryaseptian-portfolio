import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LenisProvider } from "@/components/lenis-provider";
import { PageTransition } from "@/components/page-transition";
import { site } from "@/content/site";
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
    default: "Arya Septian Anggara — Build from zero",
    template: "%s",
  },
  description:
    "Arya Septian Anggara — AI/ML engineer & developer dari Indonesia. Membangun LLM kecil dari nol: korpus, tokenizer, pretraining, SFT, dan evaluasi. Proyek: Kawi-100M, Jekoor 80M, jekoor-pipeline.",
  applicationName: "Arya",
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
    siteName: "Arya Septian Anggara — Build from zero",
    title: "Arya Septian Anggara — Build from zero",
    description:
      "Arya Septian Anggara — AI/ML engineer & developer dari Indonesia. Membangun LLM kecil dari nol: korpus, tokenizer, pretraining, SFT, dan evaluasi. Proyek: Kawi-100M, Jekoor 80M, jekoor-pipeline.",
    url: "https://aryaseptian.my.id/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arya Septian Anggara — Build from zero / blueprint portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Build from zero",
    description:
      "Arya Septian Anggara — AI/ML engineer & developer dari Indonesia. Membangun LLM kecil dari nol: korpus, tokenizer, pretraining, SFT, dan evaluasi. Proyek: Kawi-100M, Jekoor 80M, jekoor-pipeline.",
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
    "Arya Septian Anggara is an AI/ML engineer from Indonesia building small language models from scratch, including Kawi and Jekoor.",
  url: "https://aryaseptian.my.id/",
  jobTitle: "AI/ML Engineer",
  email: site.email,
  sameAs: [
    "https://github.com/aryasep-a",
    "https://huggingface.co/aryasptn-a",
    "https://github.com/Jekoor",
    "https://huggingface.co/Jekoor",
    "https://huggingface.co/KawiLM",
  ],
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
      <body id="top">
        <LenisProvider>
          <a href="#main" className="skip-link">
            Langsung ke konten
          </a>
          <SiteHeader />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </LenisProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}