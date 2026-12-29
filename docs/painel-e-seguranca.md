# Plano de administração e segurança

Como o site será administrado, como será protegido e o que fazer se algo der errado. Atualizado em 2026-11-05.

**Status:** o painel `/studio` está pronto, mas desligado, porque ainda não há projeto no Sanity. Das medidas abaixo, só as marcadas com `[x]` estão aplicadas. As demais são plano.

**Em resumo:**
- O administrador usa um **painel próprio** em `/painel`, com o mesmo visual do site. O login é com Google: a senha e a verificação em duas etapas ficam com o Google, e só entram os e-mails liberados. O conteúdo continua guardado no Sanity.
- Os **dados de doação ficam no código**, fora do painel.
- **O Pix só muda pelo código**, pelo desenvolvedor, como parte do serviço de manutenção. Cada troca fica no histórico do Git (seção 3).
- O site **não coleta dados pessoais**, então o foco é impedir fraude e conteúdo falso, não vazamento.
- **Nenhuma pessoa recebe acesso ao painel antes de concluir a Fase 2.**

## 1. Decisões

| # | Decisão | Situação |
|---|---|---|
| A | Painel próprio em `/painel`, com login Google (NextAuth.js) e o conteúdo no Sanity. O Studio do Sanity fica só para o desenvolvedor, para o que muda raramente (seção 4) | Decidida em 2026-11-05 |
| B | Plano do Sanity: Free basta, porque no Sanity só entram o desenvolvedor e a chave do servidor (seção 4) | Proposta |
| C | Dados do Pix e do banco no código (`src/lib/doacao.ts`) | Aplicada em 2026-11-02; reversível |
| D | Quem publica no dia a dia: padre, secretária ou outra pessoa | **Em aberto** |
| E | Este documento e `docs/` devem ficar no repositório público? (ver "Sobre este documento") | **Em aberto** |
| F | Pix só muda pelo código, pelo desenvolvedor, no serviço de manutenção. Sem registro de auditoria próprio por enquanto (seção 3) | Decidida em 2026-11-05 |

## 2. Riscos

| Risco | Consequência | Principal proteção |
|---|---|---|
| Trocarem a chave Pix do quadro de doação | Doações desviadas | Pix só no código, alterado só pelo desenvolvedor; 2FA e proteção da `main` |
| Alguém se passar pelo Instituto e pedir ao desenvolvedor a troca do Pix | Doações desviadas | Contato pessoal do desenvolvedor com o Instituto |
| Invadirem o painel e publicarem um aviso falso, inclusive pedindo doação para outra chave | Fraude em nome do Instituto | 2FA, poucos acessos, alerta a cada publicação |
| Trocarem o WhatsApp do botão "Falar com o padre" | Fiéis falando com um golpista | As mesmas do item acima; WhatsApp pode ir para o código |
| Apagarem ou corromperem o conteúdo | Site sem conteúdo | Backup próprio |
| Horário ou local errado publicado por engano | Fiel vai ao lugar errado | Local obrigatório no painel; histórico de alterações |
| Segredo vazar (token, webhook) | Alteração não autorizada | Sem tokens de escrita permanentes; segredos só na Vercel |
| Dependência com falha conhecida | Depende da falha | Dependabot e revisão mensal |

**Limite importante:** tirar o Pix do painel protege o quadro de doação, mas quem invadir o painel ainda pode publicar um aviso com outra chave. Por isso o 2FA e os alertas continuam essenciais. A página `/doacoes` também deve dizer que aquelas são as únicas chaves oficiais.

## 3. Alterações do Pix

**Decisão (2026-11-05):** as chaves Pix e os dados bancários só mudam pelo código (`src/lib/doacao.ts`), pelo desenvolvedor, como parte do serviço de manutenção. O painel não tem esses campos.

**O registro é o histórico do Git:** cada troca vira um commit com autor, data e o que mudou, e a Vercel guarda cada publicação. Com a `main` protegida contra force-push (Fase 2), esse histórico não pode ser reescrito enquanto a proteção estiver ativa.

**Pedidos de troca:** o desenvolvedor tem contato pessoal com o Instituto e confirma os pedidos diretamente.

### Procedimento de troca
1. Confirmar o pedido diretamente com o Instituto.
2. Editar `src/lib/doacao.ts`.
3. Rodar `npm run build` e conferir `/doacoes` e `/capela` localmente.
4. Fazer o commit dizendo o que mudou e a pedido de quem. Ex.: `Pix da capela: nova chave, a pedido do Pe. Thiago`.
5. Fazer o push na `main`, conferir a publicação na Vercel e as duas páginas no ar.
6. Fazer um Pix de valor baixo pela nova chave, por mais de um banco, e conferir o nome do favorecido.
7. Avisar quem pediu que a troca está no ar.

### Alternativa avaliada e não adotada: registro de auditoria irreversível
Em 2026-11-05 avaliamos um registro de toda ação na administração que ninguém conseguisse apagar. Fica anotado para retomar se o painel ganhar mais administradores ou se o Pix voltar para o painel:
- **Captura:** webhook do Sanity em toda criação, edição e exclusão (`delta::operation()`, `before()`, `after()`, `identity()`).
- **Armazenamento:** uma rota do site grava cada evento num bucket com Object Lock em modo *compliance* (AWS S3 ou Backblaze B2), com chave só de gravação e conta em nome de alguém do Instituto.
- **Conferência periódica:** necessária porque o Sanity reenvia um webhook só duas vezes, com 30 segundos de intervalo.
- **Cloudflare R2 não serve:** quem administra o bucket pode remover a regra de bloqueio.
- **Por que construir:** os planos Free e Growth do Sanity não têm log de auditoria; é recurso do Enterprise.

## 4. Administração

### Quem acessa o quê

| Pessoa | Painel `/painel` | Sanity (Studio) | GitHub e Vercel |
|---|---|---|---|
| Desenvolvedor (Caio) | admin | Administrador | Dono |
| Segundo administrador de confiança, para não perder o acesso (sugestão: `curitibaibp@gmail.com`, com o padre) | admin | Sem acesso, ou Administrador | Sem acesso |
| Quem publica no dia a dia (a definir) | editor | Sem acesso | Sem acesso |

Regras: uma conta por pessoa, nunca compartilhada, e acesso removido no mesmo dia em que alguém deixar a função. No painel, liberar ou tirar o acesso é editar a variável `PAINEL_ACESSOS` na Vercel.

### Como o painel protege o acesso
- **Login com Google** (NextAuth.js). Não guardamos senha. Só e-mails verificados pelo Google e presentes em `PAINEL_ACESSOS` entram.
- **Sessão** num cookie HttpOnly, com o conteúdo criptografado por `NEXTAUTH_SECRET`; vale 7 dias.
- **Toda página e toda ação** do painel conferem a sessão **e** se o e-mail continua liberado (`src/lib/painel/sessao.ts`). Tirar o e-mail de `PAINEL_ACESSOS` corta o acesso na próxima ação, mesmo com sessão aberta.
- **A chave de escrita do Sanity** (`SANITY_WRITE_TOKEN`) fica só no servidor, em variável da Vercel, e só é usada depois da checagem de acesso. Nunca vai para o navegador nem para o GitHub.
- **Quem fez o quê:** como todas as gravações saem da mesma chave, cada conteúdo editado pelo painel guarda o e-mail de quem editou e quando.
- **Segredos** (`NEXTAUTH_SECRET`, `GOOGLE_CLIENT_SECRET`, `SANITY_WRITE_TOKEN`) só em `.env.local` e nas variáveis da Vercel. A lista de e-mails também fica em variável, não no código.

### Onde cada coisa é alterada

| No painel `/painel` | No Studio do Sanity (só o desenvolvedor, por enquanto) | No código (passa pelo desenvolvedor) |
|---|---|---|
| Programação semanal, com o local de cada horário | Horários padrão e locais | Chaves Pix e dados bancários |
| Avisos | Padres e texto do Sobre | Regras e aparência do site |
| Notícias e artigos | Campanha da capela: texto, resumo, fotos, mostrar ou esconder | |
| | Configurações: WhatsApp, Instagram, e-mail, foto da home | |

### Rotina do administrador

1. Toda semana, criar a programação: ela já vem preenchida com os horários padrão.
2. Escolher o local de cada horário. O painel não deixa publicar sem isso, exceto em horários cancelados.
3. Ajustar o que mudar: cancelar, acrescentar, destacar a festa do dia.
4. Publicar avisos, com data de validade. Eles saem do ar sozinhos.

### Plano do Sanity

| | Free | Sem fins lucrativos | Growth |
|---|---|---|---|
| Custo | US$ 0 | US$ 0 dentro das cotas | US$ 15 por usuário/mês |
| Papéis | Administrador e Leitor | "Espelha o Growth" | Administrador, Leitor, Editor, Desenvolvedor, Colaborador |
| Usuários | 20 | 25 | 50 |
| Histórico para revisar alterações | 3 dias | "Espelha o Growth" | 90 dias |
| Registro de atividades | Não | "Espelha o Growth" | 90 dias |

- **Com o painel próprio, o Free basta:** no Sanity só entram o desenvolvedor e a chave do servidor. Os papéis de quem publica (admin, editor) são definidos no nosso painel, não no Sanity.
- **Sem fins lucrativos:** opcional; daria 90 dias de histórico em vez de 3. Exige formulário com um Project ID válido, e a resposta leva até 14 dias úteis. A página não cita igrejas ou organizações religiosas.
- **Limites em todos esses planos:** não há permissão por tipo de conteúdo, log de auditoria completo, SSO nem backup gerenciado; isso é do Enterprise. Um Editor pode alterar qualquer documento do painel, e esconder um campo na tela não protege de verdade. Por isso existem a decisão C e as medidas de backup e alerta.

## 5. Medidas de segurança

### Contas
- [x] 2FA no GitHub (confirmado pelo desenvolvedor em 2026-12-29)
- [ ] 2FA na Vercel: ao entrar pelo terminal (2026-12-29), a própria Vercel avisou que a conta não tem 2FA e recomendou ativar em vercel.com/account/settings/authentication
- [ ] Login do Sanity do desenvolvedor por um único método (Google). A conta é ligada ao método: entrar por outro cria outra conta, sem acesso.
- [ ] Usar Google com 2FA, de preferência chave de acesso (passkey)
- [ ] Domínio próprio, quando houver: registro e DNS em conta com 2FA

### Painel `/painel`
- [x] Login só com Google e só e-mails em `PAINEL_ACESSOS` (testado em 2026-11-05 com sessões de teste: sem sessão e e-mail fora da lista são barrados)
- [x] Checagem de acesso em toda página do painel, inclusive do e-mail na lista a cada acesso
- [x] Painel fora dos buscadores (`noindex`)
- [x] Checagem de acesso e validação de tudo o que vem do navegador em toda ação de gravação (Programação, Avisos, Artigos e Notícias)
- [x] Registro de quem editou em cada conteúdo (`atualizadoPor` e `atualizadoEm` na programação, nos avisos, artigos e notícias)
- [x] Texto de artigos e notícias refeito no servidor só com o que o site mostra; links só `http`, `https` ou internos; fotos só do nosso Sanity; vídeos só do YouTube, mostrados pelo endereço sem cookies (`youtube-nocookie.com`)
- [x] Faxina de fotos sem uso (`src/lib/painel/fotos.ts`): só apaga foto sem nenhuma referência (contando rascunhos e o conteúdo do Studio), com 7 dias de carência para as que não vieram de um texto excluído; o Sanity recusa apagar foto em uso
- [x] Fotos: até 4 MB, só JPG, PNG ou WebP, conferidos pelos bytes do arquivo e não pelo nome. O recorte vindo do navegador é conferido no servidor (frações entre 0 e 0,95), e o ponto de interesse é calculado lá, não aceito pronto
- Observação: o modo "Teste" do Google **não** serve de segunda trava. Para login com Google só com nome, e-mail e foto, o Google deixa qualquer conta entrar mesmo em modo Teste. Quem barra é a nossa lista `PAINEL_ACESSOS`.

### Sanity
- [x] CORS só com os endereços exatos do site e `localhost`, sem curingas (`localhost:3000`, `localhost:3333`, `ibp-curitiba.vercel.app`)
- [ ] Um único token de escrita, só para o painel (`SANITY_WRITE_TOKEN`), guardado como segredo na Vercel; trocar se houver suspeita
- [ ] Nenhuma informação confidencial publicada no painel. O dataset é público: tudo que é publicado pode ser lido por qualquer pessoa. Rascunhos não são servidos sem login (documentação do Sanity).
- [x] O site lê o conteúdo publicado sem token
- [x] Regra do local obrigatório na programação semanal (escrita; testar quando o painel for ligado)

### Site
- [x] Sem coleta de dados pessoais do público (o painel guarda só o e-mail de quem edita)
- [x] Webhook `/api/revalidar` só aceita chamada com assinatura válida
- [x] `/studio` marcado como `noindex`
- [x] HTTPS forçado (`Strict-Transport-Security`, enviado pela Vercel)
- [x] Cabeçalhos `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`, com regras separadas para o site, o `/painel` e o `/studio` (2026-12-15, `next.config.ts`)
- [x] CSP completa do `/studio` (2026-12-15): ficou primeiro em modo só-relatório; o uso com a conta do desenvolvedor e os testes mostraram dois endereços do Sanity que faltavam (a fonte do Studio, em `*.sanity.io`, e `sanity-cdn.com`), e então passou a valer
- [x] Restringir `images.remotePatterns` ao caminho do nosso projeto no `cdn.sanity.io`
- [x] Aceitar nos links vindos do painel só `http`, `https` e links internos. A mesma conferência (`src/lib/link.ts`) roda ao gravar e ao exibir, porque a validação do Studio não cobre escrita direta pela API. Também recusa endereços que parecem internos mas saem do site (`//outro.com`, `/\outro.com`).
- [x] `robots.ts` e `sitemap.ts`. O conteúdo de exemplo fica fora do sitemap, e o painel e o Studio ficam fora dos buscadores pelo `noindex`
- [x] Frase nas páginas de doação: "estas são as únicas chaves Pix oficiais"

**Sobre a CSP:** será sem nonce, porque o guia do Next diz que nonce exige renderização dinâmica, e o site perderia as páginas estáticas. O script de tema exige `'unsafe-inline'` em `script-src`. Compensamos restringindo o resto (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, imagens só de `'self'` e `cdn.sanity.io`). Vídeos dentro dos artigos exigem `frame-src https://www.youtube-nocookie.com` no site; no painel, a miniatura do vídeo exige `img-src https://i.ytimg.com`. No site e no painel, a CSP está ativa, porque todas as páginas foram testadas no navegador sem bloqueios (2026-12-15). No `/studio`, ela também está ativa e libera só os endereços do Sanity. Se uma atualização do `sanity` quebrar algo no Studio, procurar "Content Security Policy" no console e liberar o endereço em `next.config.ts`.

### Repositório e hospedagem
- [x] `.env.local` fora do Git
- [x] Dados de doação no código, com histórico de alterações no Git
- [ ] Proteger a `main` (hoje não está protegida): sem force-push e sem apagar a branch
- [ ] Dependabot, secret scanning e push protection no GitHub
- [x] Avaliar os 3 alertas altos do `npm audit` (seção 8): ficam só no CLI do Sanity, fora do site publicado; rebaixar o `sanity` não se justifica (2026-11-16)
- [x] `next` atualizado para 16.4.6, que corrige a falha moderada GHSA-mfr8-8qww-v76h (2026-11-16, decisão 29 do [projeto.md](projeto.md))
- [ ] Segredos só nas variáveis da Vercel, nunca com prefixo `NEXT_PUBLIC_`
- [ ] Proteger os endereços de prévia na Vercel

### Backup e monitoramento
- [ ] **Backup semanal próprio** com `sanity datasets export`, por GitHub Action. O modelo está pronto em [backup-semanal.yml](backup-semanal.yml), com o passo a passo; falta criar o repositório privado e o token. O backup gerenciado do Sanity é pago e só existe em planos Enterprise.
- [ ] Guardar os backups em **repositório privado separado**, nunca neste, que é público
- [ ] **Testar a restauração** uma vez antes de confiar no backup
- ~~**Alerta por e-mail** a cada publicação ou exclusão no painel~~ Dispensado em 2026-12-29 (decisão 33 do projeto). O painel já guarda quem alterou e quando.

## 6. Fases

Cada fase só termina quando o critério dela estiver cumprido.

### Fase 1: ligar o Sanity e o login
1. ~~Revisar e publicar o que está sem commit.~~ Feito em 2026-11-02.
2. ~~Caio entra no Sanity pelo terminal, com conta com 2FA.~~ Feito em 2026-11-05: projeto **IBP Curitiba** (`xuak6t0d`), dataset `production` público.
3. Token de escrita (papel Editor), CORS e variáveis locais: feito em 2026-11-05. ~~Variáveis na Vercel e o webhook de atualização.~~ Feito em 2026-12-29: nove variáveis só em Production (segredos como *Sensitive*) e o webhook "Atualizar o site" no Sanity.
4. ~~Rodar a carga inicial (`scripts/semear.ts`).~~ Feito em 2026-11-05: 20 documentos (locais, horários padrão, padres, Sobre, capela, aviso da capela, configurações), sem exemplos nem dados bancários.
5. ~~Caio cria o cliente OAuth no Google Cloud e define `PAINEL_ACESSOS`.~~ Feito em 2026-11-05; login testado por Caio no computador. Em 2026-12-29, chave secreta nova, usada no `.env.local` e na Vercel. A antiga, que passou pelo chat, continua ativa no Google por decisão do desenvolvedor (decisão 34 do projeto); o risco é baixo porque o Google só devolve o login aos endereços cadastrados.
6. ~~Esqueleto do painel: login, proteção e tela inicial.~~ Feito em 2026-11-05.

**Pronto quando:** Caio entrar em `/painel` com o Google, no computador e no site publicado.

### Fase 1b: o painel do dia a dia
- ~~**Esta semana:** criar a semana a partir dos horários padrão; cancelar, acrescentar e remover horários; escolher o local; destacar a festa do dia.~~ Feito em 2026-11-05 (`/painel/semana`), com atalho para marcar o local de todos os horários sem local.
- ~~**Avisos:** criar, editar, tirar do ar.~~ Feito em 2026-11-05 (`/painel/avisos`).
- ~~**Notícias e artigos:** texto formatado e fotos.~~ Feito em 2026-11-06 (`/painel/artigos` e `/painel/noticias`): rascunho, publicar, descartar alterações, tirar do site e excluir.

**Pronto quando:** uma alteração feita no painel aparecer no site publicado. No computador já aparece; no site publicado, só quando o painel for ligado lá (decisão 23 do projeto).

### Fase 2: proteger
6. Ativar 2FA e as proteções do GitHub e da Vercel.
7. Aplicar cabeçalhos, CSP, validação de links, `robots` e `sitemap`.
8. Ativar o backup e testar a restauração. Os alertas por e-mail foram dispensados (decisão 33 do projeto).

**Pronto quando:** os itens da seção 5 estiverem marcados. Só então convidar outras pessoas.

### Fase 3: preparar para o administrador
9. Textos de ajuda nos campos e teste de uso no celular.
10. Liberar os e-mails de quem vai publicar.
11. ~~Guia: como publicar um aviso e como ajustar a semana.~~ Escrito em 2026-12-15: [guia-do-painel.md](guia-do-painel.md). Revisar com quem vai publicar.
12. Sessão de teste com quem vai publicar.

**Pronto quando:** essa pessoa conseguir, sem ajuda, criar um aviso, cancelar um horário e escolher o local.

### Fase 4: sair dos exemplos
13. Publicar conteúdo real e remover os exemplos.
14. Fazer um Pix de valor baixo em cada chave, por mais de um banco, e conferir o nome do favorecido.

**Pronto quando:** não houver mais selo "Exemplo" no site e os dois Pix estiverem confirmados.

## 7. Rotinas

| Quando | O quê |
|---|---|
| Toda semana (automático) | Backup do conteúdo |
| Todo mês | Revisar alertas do Dependabot; atualizar `next` e `sanity`; conferir as chaves Pix em `/doacoes` |
| A cada 3 meses | Revisar quem tem acesso e os tokens; testar a restauração do backup |
| Quando alguém sair da função | Remover o acesso no mesmo dia |
| Ao mudar uma chave Pix | Seguir o procedimento da seção 3 |

## 8. Pontos a confirmar

- **2FA no Sanity:** a única fonte encontrada é uma conversa de 2020, que diz que o 2FA fica no provedor de login. Confirmar também o que existe para login por e-mail e senha.
- **Alertas altos do `npm audit`: avaliados em 2026-11-16. Não rodam no site publicado e não justificam rebaixar o `sanity`.**
  - **Onde estão:** as três cópias vulneráveis ficam dentro do `@sanity/cli`, o comando `sanity` do terminal. `js-yaml` 3.13.1 e `smol-toml` 1.5.2 vêm do `@vercel/frameworks`, que o CLI só usa no `sanity init` para detectar o framework, lendo arquivos do próprio projeto. `undici` 7.29.1 vem do `@module-federation/dts-plugin`, via `@sanity/workbench-cli`.
  - **O site não é afetado:** a cópia do `undici` usada pelo site (`@sanity/client` → `get-it`) já está na 7.30.1, que é corrigida. No build de produção, nenhum dos 31 rastreamentos de arquivos do servidor (`.nft.json`) inclui esses pacotes ou o `@sanity/cli`, e a Vercel só roda `next build`. O CLI só é usado no computador do desenvolvedor (`sanity.cli.ts` e `scripts/semear.ts`).
  - **Por que o npm sugere rebaixar:** nem a última versão do `@sanity/cli` (8.29.0) nem a do `@vercel/frameworks` (3.35.0) corrigem. Esta última fixa `js-yaml` 3.13.1 e `smol-toml` 1.5.2 nas próprias dependências. A sugestão do npm (`sanity` 5.14.1, `next-sanity` 11, `@sanity/vision` 5) volta uma versão principal e quebraria o Studio e o painel.
  - **Moderados:** quase todos são herdados desses mesmos pacotes. Só duas falhas são diferentes, ambas em ferramentas: `minimatch` (no CLI e no lint) e `uuid` (no CLI).
  - **Caminhos sem rebaixar:**
    1. Atualizar o `sanity` para 6.23.0, como faria o `npm audit fix` sem `--force`. Corrige o `undici`, mas muda cerca de 180 pacotes e inclui o `@portabletext/sanity-bridge` 4 → 5, então exige testar o editor do painel.
    2. `overrides` no `package.json` forçando `js-yaml` 3.15.2 e `smol-toml` 1.9.1, nas mesmas linhas de versão. Zera os dois alertas, mas depois é preciso lembrar de tirar.
  - **Nova conferência em 2026-12-15:** 7 alertas altos e 1 crítico. Os novos são `cross-spawn` (crítico, só no Windows, usado pelo ESLint), `tar` e `ws` (no CLI do Sanity) e `dompurify` (no Studio). Nenhum aparece nos rastreamentos de arquivos do servidor. O `npm audit fix` (sem `--force`) foi rodado no mesmo dia: de 35 alertas para 18, sem nenhum crítico. Os 2 altos que restam são `js-yaml` e `smol-toml`, já avaliados acima. O `sanity` foi de 6.19.0 para 6.28.2; o editor do painel não mudou de versão e foi testado no navegador (formatação, links, listas, vídeo, botão, separador, desfazer e janela da foto).
- **Backup:** o export inclui rascunhos por padrão (a opção `--no-drafts` os tira). Testado em 2026-12-15 com o login do desenvolvedor: 24 documentos e as fotos, 724 KB. Falta confirmar se um token só de leitura (Viewer) basta.
- **Plano da Vercel (avaliado em 2026-11-17, nas páginas oficiais):**
  - **Cotas do Hobby, o plano grátis:** 100 GB de transferência, 1 milhão de requisições, 1 milhão de execuções de função, 4 horas de CPU, 5 mil transformações de imagem por mês, funções de até 5 minutos e 1 desenvolvedor. A estrutura do site cabe com folga: as páginas são estáticas com ISR, as fotos do painel saem do CDN do Sanity, só 10 imagens passam pelo otimizador da Vercel, e não há tarefas agendadas na Vercel.
  - **Ao estourar uma cota:** não há cobrança. A função para de funcionar até completar 30 dias, ou seja, o site pode sair do ar.
  - **Plano previsto:** passar para o Pro (US$ 20/mês) antes do lançamento oficial.
  - **Prévias:** o Hobby inclui a proteção por login da Vercel (Vercel Authentication). Proteção por senha só no Pro, por US$ 20 a mais por projeto.
  - **Limite de envio:** a Vercel recusa corpo de requisição acima de 4,5 MB em qualquer plano. Por isso o painel aceita fotos de até 4 MB desde 2026-12-15 (antes, 6 MB): a mensagem de erro é a nossa, e não um erro 413 da Vercel. As fotos chegam reduzidas pelo navegador (2400 px, JPEG), em geral bem abaixo disso.

## 9. Em caso de incidente

**Regra geral:** primeiro conter, depois investigar. Anote data, hora e o que foi visto.

### Chave Pix errada no site, ou aviso falso pedindo doação
1. Tirar o conteúdo falso do ar.
2. Se for no código: ver no histórico do Git quem fez o commit, reverter na `main` e confirmar a publicação na Vercel.
3. Conferir as chaves oficiais em `/doacoes` a partir de um celular.
4. Avisar os fiéis no Instagram, com o período afetado e as chaves corretas.
5. Orientar quem doou no período a procurar o próprio banco e registrar boletim de ocorrência.
6. Seguir o roteiro da conta invadida abaixo.

### Conta invadida
1. Remover o usuário do projeto no Sanity (ou no GitHub ou Vercel).
2. Trocar a senha e revogar as sessões no Google, e refazer o 2FA.
3. Revogar os tokens de API e trocar `SANITY_REVALIDATE_SECRET` no Sanity e na Vercel.
4. Revisar as alterações recentes no histórico do Sanity e restaurar o que foi mexido.

### Conteúdo apagado ou corrompido
1. Restaurar pelo histórico do documento, se ainda estiver no período do plano.
2. Se não der, restaurar o último backup: `sanity datasets import <arquivo> production --replace`.
3. Atenção: a importação **não apaga** documentos criados depois do backup. Conferir e remover à mão o que for indevido.

### Segredo publicado por engano
1. Revogar e gerar outro imediatamente. Apagar do Git não basta.
2. Atualizar na Vercel e publicar de novo.
3. Revisar o histórico do Sanity em busca de alterações indevidas.

## Sobre este documento

O repositório é público, e este plano lista medidas ainda não aplicadas. Não há segredos aqui, mas ele mostra o que falta proteger. Recomendação: não publicar este arquivo até concluir a Fase 2, ou mantê-lo em local privado. **Nunca escrever senhas, tokens ou segredos neste documento.**

## Fontes

- [Preços do Sanity](https://www.sanity.io/pricing)
- [Plano sem fins lucrativos](https://www.sanity.io/docs/platform-management/non-profit-plan)
- [Papéis](https://www.sanity.io/docs/user-guides/roles)
- [CORS](https://www.sanity.io/docs/content-lake/cors)
- [Proteção de dados e datasets públicos](https://www.sanity.io/docs/content-lake/keeping-your-data-safe)
- [Rascunhos](https://www.sanity.io/docs/content-lake/drafts)
- [Backups](https://www.sanity.io/docs/content-lake/backups)
- [Webhooks do Sanity](https://www.sanity.io/docs/content-lake/webhooks) e [boas práticas](https://www.sanity.io/docs/content-lake/webhook-best-practices)
- [Funções GROQ (`identity()`, `delta::operation()`)](https://www.sanity.io/docs/specifications/groq-functions)
- [API de histórico do Sanity](https://www.sanity.io/docs/http-reference/history)
- [AWS S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)
- [Backblaze B2 Object Lock](https://www.backblaze.com/docs/cloud-storage-object-lock)
- [Cloudflare R2 bucket locks](https://developers.cloudflare.com/r2/buckets/bucket-locks/): **não serve**, porque quem administra o bucket pode remover a regra
- [2FA para login por provedor (conversa de 2020)](https://sanity.io/answers/clarification-on-two-factor-authentication-for-microsoft-users)
- Guia de CSP do Next.js: `node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md`
