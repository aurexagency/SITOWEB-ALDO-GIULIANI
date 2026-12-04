import { MetadataRoute } from "next";

// Crawler di addestramento/AI dichiarati esplicitamente. Per bloccarne uno,
// spostalo nell'elenco BLOCKED_AI_CRAWLERS. La user-agent string da sola NON è
// una garanzia (è falsificabile): per un blocco reale verifica anche IP/DNS
// inverso o usa il Vercel Firewall.
const BLOCKED_AI_CRAWLERS = ["GPTBot", "CCBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Permette a tutti i bot di scansionare il sito pubblico
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",      // Endpoint interni API (incluso /api/preventivo) – non indicizzabili
          "/_next/",    // Assets interni di Next.js – irrilevanti per i crawler
        ],
      },
      {
        // Crawler per l'addestramento dei modelli AI: le foto sono materiale
        // professionale protetto da copyright.
        userAgent: BLOCKED_AI_CRAWLERS,
        disallow: "/",
      },
    ],
    // Punta i motori di ricerca alla sitemap per la discovery automatica
    sitemap: "https://aldogiuliani.it/sitemap.xml",
  };
}
