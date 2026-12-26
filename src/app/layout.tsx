import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: {
    default: "Arya — LLM builder from zero",
    template: "%s · Arya",
  },
  description:
    "Portofolio Arya Septian Anggara: model bahasa kecil yang dibangun dari nol, catatan keputusan, dan sistem kerja untuk AI agent.",
  applicationName: "Arya — LLM builder from zero",
  keywords: [
    "LLM",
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
      "Model bahasa kecil dari nol, catatan keputusan, dan sistem kerja untuk AI agent.",
    url: "https://aryaseptian.my.id/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Arya — LLM builder from zero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya — LLM builder from zero",
    description:
      "Model bahasa kecil dari nol, catatan keputusan, dan sistem kerja untuk AI agent.",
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
    "LLM builder dan independent researcher yang membangun model bahasa kecil dari nol.",
  url: "https://aryaseptian.my.id/",
  jobTitle: "LLM builder / independent researcher",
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
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} h-full`}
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