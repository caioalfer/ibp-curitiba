// Links que vêm do painel ou do Sanity. Sem dependências: usado no servidor, no site e na pré-visualização.

// Domínio que não existe: serve só para descobrir se um caminho continua dentro do site.
const DENTRO = "https://interno.invalid";

/**
 * Devolve o link se for http(s) ou uma página do site ("/capela"); qualquer outra coisa vira undefined.
 * Barra javascript:, data: e endereços que parecem internos mas saem do site ("//outro.com", "/\outro.com").
 * O site confere ao mostrar, porque uma gravação direta pela API do Sanity não passa pela validação do painel.
 */
export function linkSeguro(valor: unknown): string | undefined {
  if (typeof valor !== "string") return undefined;
  const link = valor.trim();
  if (!link) return undefined;
  try {
    if (link.startsWith("/")) return new URL(link, DENTRO).origin === DENTRO ? link : undefined;
    const url = new URL(link);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** Link para outro site abre em nova aba. */
export const abrirFora = (link: string) =>
  /^https?:\/\//.test(link) ? { target: "_blank", rel: "noopener noreferrer" } : {};
