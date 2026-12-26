import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const archiveSans = Archivo({
  subsets: ["latin"],
  variable: "--font-archive-sans",
  display: "swap",
});

const archiveMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-archive-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: {
    default: "Arya — LLM builder from zero",
    template: "%s · Arya",
  },
  description:
    "Portofolio Arya Septian Anggara: LLM dari nol, sistem retrieval/agent, catatan keputusan, dan evidence AI/ML.",
  applicationName: "Arya — LLM builder from zero",
  keywords: [
    "LLM",
    "AI/ML engineer",
    "retrieval",
    "RAG",
    "Indonesian NLP",
    "pretraining",
    "tokenizer",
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
    siteName: "Arya — LLM builder from zero",
    title: "Arya — LLM builder from zero",
    description:
      "LLM dari nol, sistem retrieval/agent, catatan keputusan, dan evidence AI/ML.",
    url: "https://aryaseptian.my.id/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arya — LLM builder from zero / archive console",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya — LLM builder from zero",
    description:
      "LLM dari nol, sistem retrieval/agent, catatan keputusan, dan evidence AI/ML.",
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
  knowsAbout: [
    "LLM pretraining",
    "Retrieval / RAG",
    "AI agents",
    "Tokenizer",
    "MLOps",
    "Kaggle",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
  },
  sameAs: [
    "https://github.com/aryasep-a",
    "https://huggingface.co/aryasptn-a",
    "https://huggingface.co/KawiLM",
    "https://huggingface.co/Jekoor",
    "https://www.reddit.com/u/aryasep-a",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${archiveSans.variable} ${archiveMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <a href="#main" className="skip-link">
          Langsung ke isi
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}