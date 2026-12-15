import type { MetadataRoute } from "next";
import { getArquivo, getCapela } from "@/lib/conteudo";
import { ENDERECO_SITE } from "@/lib/endereco";

export const revalidate = 300;

const PAGINAS = ["", "/horarios", "/avisos", "/noticias", "/artigos", "/doacoes", "/sobre"];

/** Páginas do site para os buscadores. O conteúdo de exemplo fica de fora. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [artigos, noticias, capela] = await Promise.all([getArquivo("artigo", 0), getArquivo("noticia", 0), getCapela()]);
  const publicacoes = [
    ...artigos.map((p) => ({ ...p, base: "/artigos" })),
    ...noticias.map((p) => ({ ...p, base: "/noticias" })),
  ].filter((p) => !p.exemplo);

  return [
    ...[...PAGINAS, ...(capela.ativa ? ["/capela"] : [])].map((pagina) => ({ url: `${ENDERECO_SITE}${pagina}` })),
    ...publicacoes.map((p) => ({ url: `${ENDERECO_SITE}${p.base}/${p.slug}`, lastModified: p.data })),
  ];
}
