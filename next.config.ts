import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// ── Content-Security-Policy ──────────────────────────────────────────────────
// Il sito è statico (SSG): un CSP con nonce richiederebbe il rendering
// dinamico di ogni pagina (vedi docs Next.js → Content Security Policy),
// perdendo cache CDN e prestazioni. Per questo si usa la variante senza nonce:
//   - 'unsafe-inline' è un compromesso noto, necessario per gli script inline
//     di Next.js e per iubenda. Mitigato da object-src/base-uri/form-action/
//     frame-ancestors restrittivi e da una allow-list di origini esterne.
//   - 'unsafe-eval' è abilitato solo in sviluppo (React lo usa per il debug).
// iubenda (cookie banner) carica risorse da più sottodomini di iubenda.com.
const IUBENDA = "https://*.iubenda.com";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${IUBENDA}`,
  `style-src 'self' 'unsafe-inline' ${IUBENDA}`,
  `img-src 'self' data: blob: ${IUBENDA}`,
  "font-src 'self' data:",
  `connect-src 'self' ${IUBENDA}${isDev ? " ws://localhost:* http://localhost:*" : ""}`,
  `frame-src ${IUBENDA}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // HSTS: aggiungere "includeSubDomains" solo dopo aver verificato che TUTTI i
  // sottodomini di aldogiuliani.it supportino HTTPS; "preload" è una decisione
  // separata (https://hstspreload.org/).
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
