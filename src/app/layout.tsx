import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: 'swap',
});

const SITE_URL = "https://aldogiuliani.it";
const SITE_TITLE = "Aldo Giuliani Photography | Luxury Wedding & Reportage";
const SITE_DESCRIPTION =
  "Servizi fotografici di lusso per matrimoni ed eventi. Lo stile inconfondibile di Aldo Giuliani tra reportage e alta moda.";

export const metadata: Metadata = {
  // Base per risolvere gli URL relativi di canonical / Open Graph
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: "fotografo matrimoni, luxury wedding, reportage, Aldo Giuliani, fotografia di lusso",
  // Le pagine che non definiscono un proprio canonical ereditano "/" solo per
  // la home; le altre rotte lo dichiarano nel proprio metadata.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_URL,
    siteName: "Aldo Giuliani Photography",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aldo Giuliani Photography – reportage matrimoniale in bianco e nero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

import { Navbar } from "@/components/Navbar";
import JsonLdSeo from "@/components/JsonLdSeo";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="h-full" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} h-full min-h-full flex flex-col font-sans antialiased bg-[var(--background)] text-[var(--foreground)]`} suppressHydrationWarning>
        {/* ── JSON-LD Structured Data (Schema.org) ─────────────────────────
             Server Component puro: nessun JavaScript nel bundle client.
             Posizionato come primo figlio di <body> per essere parsato
             immediatamente dai crawler (Googlebot, Bingbot, ecc.).
             Non interagisce con il ciclo di hydration di React perché
             <script> è un nodo DOM statico, non un componente interattivo.
        ─────────────────────────────────────────────────────────────────── */}
        <JsonLdSeo />
        {/* iubenda Privacy Controls and Cookie Solution - caricato prima di qualsiasi interazione */}
        <Script
          src="https://embeds.iubenda.com/widgets/d87794d5-2888-498a-abd6-cc2d5e8578cb.js"
          strategy="afterInteractive"
          suppressHydrationWarning
        />
        <Navbar />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
