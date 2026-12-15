import type { MetadataRoute } from "next";
import { ENDERECO_SITE } from "@/lib/endereco";

// O painel e o Studio não entram aqui de propósito: eles já são `noindex`, e o buscador precisa
// conseguir abrir a página para ler essa marca.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${ENDERECO_SITE}/sitemap.xml`,
  };
}
