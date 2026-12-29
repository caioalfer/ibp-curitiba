import type { NextConfig } from "next";
import { dataset, projectId } from "./src/sanity/env";

// ---------- Cabeçalhos de segurança ----------
// A CSP é sem nonce de propósito: com nonce todas as páginas seriam montadas a cada visita, e o site é estático.
// Por isso 'unsafe-inline' em script-src (script do tema e os do próprio Next); o resto é restrito.
// Ver docs/painel-e-seguranca.md, seção 5.

const dev = process.env.NODE_ENV === "development";

const csp = (regras: Record<string, string>) =>
  Object.entries(regras)
    .map(([regra, valor]) => `${regra} ${valor}`)
    .join("; ");

const SEMPRE = {
  "object-src": "'none'",
  "base-uri": "'self'",
  "form-action": "'self'",
  "frame-ancestors": "'none'",
};

const SITE = {
  "default-src": "'self'",
  // Em desenvolvimento, o React usa eval e o Next recarrega a página por WebSocket.
  "script-src": `'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src": "'self' 'unsafe-inline'",
  "img-src": "'self' data: https://cdn.sanity.io",
  "connect-src": `'self'${dev ? " ws:" : ""}`,
  "frame-src": "https://www.youtube-nocookie.com",
  ...SEMPRE,
};

// Painel: a foto antes de enviar (blob:) e a miniatura dos vídeos.
const PAINEL = { ...SITE, "img-src": `${SITE["img-src"]} blob: https://i.ytimg.com` };

// Studio: também a API, a fonte, as imagens e os módulos do próprio Sanity.
const CDN_SANITY = "https://sanity-cdn.com https://*.sanity-cdn.com"; // o curinga não inclui o endereço principal
const STUDIO = {
  ...SITE,
  "script-src": `${SITE["script-src"]} ${CDN_SANITY}`,
  "img-src": "'self' data: blob: https:",
  "font-src": "'self' https://*.sanity.io",
  "connect-src": `${SITE["connect-src"]} https://*.sanity.io wss://*.sanity.io ${CDN_SANITY}`,
  "frame-src": "'self' https://*.sanity.io",
  "worker-src": "'self' blob:",
};

// Cache Components (padrão do create-next-app 16) fica desligado: o site usa o modelo
// de ISR com `revalidate` + tags, revalidadas pelo webhook do Sanity (src/app/api/revalidar).
const nextConfig: NextConfig = {
  // Fotos do painel: até 4 MB (MAX_FOTO). O teto da Vercel é 4,5 MB por envio; o padrão do Next, 1 MB, é pouco.
  experimental: {
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  images: {
    // Só as fotos do nosso projeto no Sanity.
    remotePatterns: projectId
      ? [{ protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${projectId}/${dataset}/**` }]
      : [],
  },
  async headers() {
    // Quando duas regras batem com o mesmo endereço, vale a última.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp(SITE) },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      {
        source: "/painel/:path*",
        headers: [{ key: "Content-Security-Policy", value: csp(PAINEL) }],
      },
      {
        source: "/studio/:path*",
        headers: [{ key: "Content-Security-Policy", value: csp(STUDIO) }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
