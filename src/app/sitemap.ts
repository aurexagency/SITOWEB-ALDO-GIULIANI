import { MetadataRoute } from "next";
import { servicesSeo } from "@/config/servicesSeo";

const BASE_URL = "https://aldogiuliani.it";

// Data reale dell'ultima modifica dei contenuti: aggiornala quando cambiano
// testi o foto. Usare new Date() la farebbe cambiare a ogni build, rendendo il
// segnale inaffidabile per i motori di ricerca.
const LAST_MODIFIED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  // Rotte statiche principali
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/preventivo`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Rotte dinamiche dei servizi – generate automaticamente dalle chiavi di configurazione
  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(servicesSeo).map(
    (category) => ({
      url: `${BASE_URL}/servizi/${category}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...serviceRoutes];
}
