# Site do Instituto Bom Pastor — Curitiba

Documento vivo do projeto: escopo, decisões e pendências. Atualizar a cada decisão nova.

**Status (2026-12-29):** Publicado em https://ibp-curitiba.vercel.app: home, horários com local, avisos, notícias e artigos (com arquivo por ano e busca), Sobre, página /capela, página /doacoes com os dois Pix reais, botão de WhatsApp e tema claro/escuro. O **painel próprio `/painel`** (Programação, Avisos, Artigos e Notícias) está **ligado no site publicado** desde 2026-12-29 (decisão 34): o site lê o Sanity, e os exemplos saíram. Falta publicar o conteúdo real. Visual em [DESIGN.md](../DESIGN.md); instruções técnicas no [README](../README.md).

**Plano de administração e segurança:** [painel-e-seguranca.md](painel-e-seguranca.md) (2026-11-02, com decisões em aberto).

**Próximas funcionalidades** (intenções de Missa, calendário litúrgico, sermões em áudio): [proximas-funcionalidades.md](proximas-funcionalidades.md) (2026-11-19).

### Onde paramos (2026-12-29)

- **Fase 2 começou:** Next.js atualizado para 16.4.6, que corrige uma falha conhecida (decisão 29). Enviado ao GitHub em 2026-12-15.
- **Avaliados em 2026-11-16 e 2026-11-17** (detalhes na seção 8 do [painel-e-seguranca.md](painel-e-seguranca.md)):
  - Os alertas altos do `npm audit` ficam só no CLI do Sanity: não é preciso rebaixar o `sanity`. A atualização para 6.23 não tem urgência; fazer antes de ligar o painel no site publicado, testando o editor.
  - O plano grátis da Vercel aguenta o site por enquanto; passar para o Pro antes do lançamento oficial.
- **Parte técnica da Fase 2 feita em 2026-12-15** (decisão 32): pacotes corrigidos, cabeçalhos de segurança e CSP, `robots` e `sitemap`, links conferidos ao exibir, aviso das chaves Pix oficiais, limite de 4 MB nas fotos, modelo do backup e [guia do painel](guia-do-painel.md).
- **Fase 2 em 2026-12-29:** o GitHub já tem verificação em duas etapas; os alertas por e-mail foram dispensados (decisão 33). Ficam em aberto, sem impedir que o painel seja ligado: o backup (repositório privado, token e teste de restauração) e as proteções do GitHub e das prévias da Vercel.
- **Depois do lançamento:** intenções de Missa, calendário litúrgico e sermões em áudio, planejados em [proximas-funcionalidades.md](proximas-funcionalidades.md) (decisão 30).

- **Painel completo no computador (decisões 20 a 28):** login com Google, Programação, Avisos, **Artigos e Notícias**. Tudo ligado ao Sanity e testado de ponta a ponta (rascunho, publicar, editar, descartar alterações, foto de capa e fotos no texto, listas, vídeo, botão, pré-visualização, tirar do site, excluir).
  - **Editor no estilo do Substack:** autor em texto livre, pré-visualização, fotos com link, vídeo do YouTube, botão e separador.
  - **Fotos:** todas em 3:2, enquadradas ao enviar e reenquadráveis depois. O envio tenta de novo quando a internet oscila.
  - **Faxina de fotos:** apagar um texto apaga as fotos dele no Sanity. Fotos sem uso há mais de 7 dias saem sozinhas a cada publicação.
  - **Tema escuro:** os seletores ficaram legíveis.
- **Enviado ao GitHub em 2026-11-06:** o painel inteiro (Programação e Avisos; Artigos e Notícias). Na Vercel o painel fica desligado, porque as chaves não estão cadastradas lá (decisão 23).
- **Sobras de teste no Sanity:** 4 fotos (0,6 MB) dos artigos de teste apagados hoje. Elas saem sozinhas na primeira publicação depois de 2026-11-13. Não sobrou nenhum texto de teste.
- **Site publicado:** com o conteúdo do Sanity desde 2026-12-29 (sem exemplos) e os dois Pix reais. **Falta o teste do Pix** com valor baixo, em mais de um banco.
- **Antes de ligar o painel no site publicado:** gerar uma chave secreta nova no Google (a atual passou pelo chat); variáveis na Vercel; webhook do Sanity; plano Pro da Vercel antes do lançamento oficial.
- **Pendências do cliente:** locais reais de cada horário; titular da conta do Inter; cidade da Associação Civil São Pio V (usamos Curitiba no QR); nome e situação da capela do projeto; se o título vira "Projeto Capela da Imaculada Conceição".
- **Painel ligado no site publicado em 2026-12-29** (decisão 34): chave nova do Google, variáveis na Vercel e webhook do Sanity. Os exemplos saíram do site publicado. Os itens "Antes de ligar o painel" acima ficaram feitos, menos o plano Pro.
- **Próximo passo:** testar o login em https://ibp-curitiba.vercel.app/painel e publicar o conteúdo real (Fase 4). Antes de liberar outras pessoas: backup e 2FA na Vercel.

---

## Objetivo

Site moderno, sóbrio e fácil de manter, que:

1. Mostre rapidamente **horários** (Missas, confissões, demais atividades).
2. Sirva de canal oficial para **avisos, notícias e artigos do padre**.
3. Facilite o contato para **confissão e direção espiritual**.
4. Acolha quem nunca foi a uma **Missa tradicional**.

---

## Contexto

Levantado em 2026-10-17 a partir do site do distrito: [ibpamericalatina.org](https://ibpamericalatina.org/) (página de Curitiba: [/casa/curitiba/](https://ibpamericalatina.org/casa/curitiba/)).

### O Instituto
- **Natureza:** sociedade de vida apostólica de direito pontifício. Os membros são padres seculares que vivem em comunidade, sob autoridade direta da Santa Sé.
- **Fundação:** 8 de setembro de 2006, em Roma (festa da Natividade de Nossa Senhora), sob Bento XVI. Os estatutos foram aprovados no mesmo dia pelo Card. Darío Castrillón Hoyos (Congregação para o Clero).
- **Seminário:** São Vicente de Paulo, em Courtalain, França (fundado em outubro de 2006).
- **Primeira casa:** Igreja Saint-Éloi, em Bordeaux (2007), erigida como paróquia pessoal.
- **Missão:** "Defender e difundir a Tradição católica sob todas as suas formas: doutrinal, apostólica e litúrgica."
- **Liturgia:** exclusivamente o rito tridentino, a forma extraordinária do Rito Romano. O site não cita o ano dos livros litúrgicos (pedido do cliente, 2026-10-26).
- **Formação:** tomista. O apostolado inclui paróquias, capelanias, escolas, retiros, obras de caridade, cursos e conferências.
- **2026 = 20 anos do IBP.** O site do distrito já publicou um comunicado sobre o jubileu, com indulgência plenária. É um bom gancho para o lançamento do site.

### Superiores
- **Superior geral:** Pe. Luis Gabriel Barrero, eleito em 28/08/2019 (segundo superior geral). Nasceu em Bogotá em 05/12/1966 e foi ordenado em 14/12/1997. Entrou no IBP em 2014.
- **Superior do Distrito América Latina:** Pe. Daniel Pinheiro, desde 2018, sediado em Brasília. Entra no site (decisão 12).

### Distrito América Latina
- **Casas fixas:** Bogotá, Brasília, Belém, Curitiba e São Paulo.
- **Apostolados regulares:** Florianópolis e Guarapuava, entre outros.
- **Número de padres:** o site informa 15 em uma página e 17 em outra. Confirmar se for usar.
- **Site do distrito:** tem Publicações, Doações, Loja, Vocações (seminário e as Escravas Reparadoras da Sagrada Família) e Contato.

### Curitiba (o que existe hoje)
- **Padre:** Pe. Thiago Bonifácio. A página dele no site do distrito não tem biografia.
- **Locais:**
  - Casa do Padre (Casa Canônica): Rua Nunes Machado, 2040, Rebouças (atualizado em 2026-10-26; antes constava Rua Olavo Bilac, 76, Batel)
  - Capela da Imaculada Conceição: Av. Lamenha Lins, 2115, Rebouças
  - A home do distrito indica que há Missa nos dois locais.
- **Contato publicado:** apenas o Instagram [@ibpcuritiba](https://www.instagram.com/ibpcuritiba/). Não há telefone, WhatsApp nem e-mail.
- **Faltam no site do distrito:** horários, história do apostolado local, grupos e atividades. O novo site preenche essa lacuna.

### Implicações para o projeto
- Os horários precisam suportar **dois locais**, com cada Missa indicando onde acontece e um mapa para cada endereço.
- Como hoje o Instagram é o canal principal, ele deve aparecer em destaque e talvez com os últimos posts.
- Para conteúdo institucional (Vocações, Loja, Publicações), linkar o site do distrito em vez de duplicar.
- A história do apostolado em Curitiba terá de vir do padre, porque não existe publicada.

---

## Decisões tomadas

| # | Data | Decisão | Motivo |
|---|---|---|---|
| 1 | 2026-10-17 | Agendamento de confissão e direção espiritual será feito **pelo WhatsApp**, sem sistema de reservas no site. | Mais prático para quem atende e para os fiéis. |
| 2 | 2026-10-17 | Contato via **um botão + seletor** (ver detalhes abaixo). | Um único ponto de entrada; a mensagem já chega identificada. |
| 3 | 2026-10-17 | **Avisos** e **notícias** são tipos de conteúdo separados. | Avisos são curtos e expiram; notícias são permanentes e com fotos. |
| 4 | 2026-10-17 | Seção **Sobre** com três partes: história do IBP, superiores e apostolado em Curitiba. | Apresentar o Instituto como um todo e a presença local. |
| 5 | 2026-10-17 | Superiores exibidos: **superior geral** e **padre de Curitiba**. O superior de distrito fica de fora. | Escolha do cliente. |
| 6 | 2026-10-17 | Dois níveis de horário: **horários padrão** (fixos) e **programação semanal** (editada pelo administrador toda semana), com a programação semanal **sempre em destaque**. | A semana real muda com festas, eventos e imprevistos; o fiel precisa ver a semana atual, não só a regra geral. |
| 7 | 2026-10-17 | Tecnologia: **Next.js 16 + Tailwind + Sanity**, com o painel em `/studio`. | Opção mais segura: login, banco e imagens ficam no Sanity, sem senha nem banco próprios para proteger. O site público é praticamente estático e não coleta dados pessoais. |
| 8 | 2026-10-17 | A programação semanal vai de **segunda a domingo**, igual ao post do Instagram. O site mostra sempre **os próximos 7 dias a partir de hoje**, juntando semanas e horários padrão. | O administrador pensa na semana do post; o fiel vê sempre o que vem pela frente, sem "buraco" na virada da semana. |
| 9 | 2026-10-17 | Visual: referência **Sequel** (fundo preto, creme como único destaque, sans leve + serif itálica na palavra-chave), adaptada como **"Lâmpada do Santíssimo"**: a próxima Missa é a única coisa "acesa" (creme) no site; na semana, o que já passou fica apagado e o cancelado, riscado. Fontes: Geist + Instrument Serif. | Escolha do cliente. A ideia da lâmpada transforma a tarefa principal (achar a próxima Missa) no elemento mais visível. |
| 10 | 2026-10-17 | **Fundo branco** no site. Só o topo da home fica escuro, com a foto da Missa e a próxima Missa em creme. Na semana, a próxima Missa e o "Hoje" viram uma faixa preta ("marcado a tinta"). Botão principal preto; creme só sobre a foto. | Melhor leitura para idosos, ao sol e em textos longos. A foto mantém o clima no topo. |
| 11 | 2026-10-17 | **Modo claro e modo escuro.** Segue o tema do sistema automaticamente; no cabeçalho dá para escolher Automático, Claro ou Escuro (a escolha fica salva no navegador). Claro: fundo branco, "agora" em preto, véu branco sobre a foto do topo. Escuro: fundo preto, "agora" em creme (a lâmpada), véu preto sobre a foto. | Pedido do cliente: respeitar a preferência de cada pessoa. |
| 12 | 2026-10-26 | Correções do cliente: (a) sem citar o ano do rito, só "rito tridentino, forma extraordinária do Rito Romano"; (b) Casa do Padre na Rua Nunes Machado, 2040 – Rebouças; (c) Pe. Daniel Pinheiro, Superior do Distrito América Latina desde 2018, entra no Sobre e na home; (d) seção **Construção da capela** na home (texto, foto, Pix e WhatsApp, editável no painel) e aviso fixo apontando para ela. | Pedido do cliente. |
| 13 | 2026-10-26 | Página **/capela** sobre o projeto da capela: texto do projeto, foto principal, galeria da obra e quadro "Contribua" com a chave Pix (botão de copiar) e o WhatsApp. O "Quero ajudar" da home, o aviso e o rodapé levam para ela. Foto do Pe. Daniel recebida. | Pedido do cliente. |
| 14 | 2026-10-26 | A seção e a página da capela **não são de contato**: só mostram como doar. Quadro "Como doar" com QR code do Pix (gerado pelo site a partir da chave, do favorecido e da cidade, no padrão BR Code do Banco Central; ou um QR enviado no painel), Pix copia e cola, chave com botão de copiar e dados para transferência (banco, agência, conta, favorecido, CNPJ). Enquanto o painel não tem os dados reais, aparecem dados **fictícios** marcados como "Exemplo", com aviso para não transferir. | Pedido do cliente. |
| 15 | 2026-11-02 | **Local em cada horário** (Capela ou Casa do Padre) na programação e nos horários habituais. Quem define é o administrador em cada programação semanal: o painel só publica a semana com o local escolhido, exceto em horários cancelados. Até lá, locais **fictícios** marcados como "Exemplo" (não vão para o painel). Arte do "Projeto Capela da Imaculada Conceição", enviada pelo cliente, substitui a ilustração de exemplo. | Pedido do cliente. |
| 16 | 2026-11-02 | **Dois Pix reais.** Projeto da capela: Associação Civil São Pio V (Bradesco, chave CNPJ). Manutenção básica da casa: chave curitibaibp@gmail.com (Inter). Saem os dados fictícios. Os dados ficam em `src/lib/doacao.ts`, fora do painel (ver [painel-e-seguranca.md](painel-e-seguranca.md), seção 3). Nova página **/doacoes** com os dois destinos; a /capela mostra só o Pix do projeto. | Dados do cliente; ficar fora do painel protege contra a troca da chave. |
| 17 | 2026-11-05 | **Pix só muda pelo código**, pelo desenvolvedor, como parte do serviço de manutenção, com o histórico do Git como registro e um procedimento de troca; os pedidos são confirmados pelo contato pessoal do desenvolvedor com o Instituto. Um registro de auditoria irreversível (webhook do Sanity + armazenamento com bloqueio em modo *compliance*) foi avaliado e **não adotado** por enquanto. Detalhes em [painel-e-seguranca.md](painel-e-seguranca.md), seção 3. | Mais prático; a troca do Pix é competência do desenvolvedor no contrato de manutenção. |
| 18 | 2026-11-05 | **Notícias e artigos nunca saem da lista**: as páginas mostram os mais recentes com imagem (12 notícias, 10 artigos) e um **Arquivo** com todos os anteriores, por ano, com data e título. A data é obrigatória no painel. Fotos do painel passam a ser redimensionadas pelo CDN do Sanity, fora da cota de imagens da Vercel. | São registros que se acumulam ao longo dos anos. |
| 19 | 2026-11-05 | **Barra de busca** em /noticias e /artigos: procura em todos os posts (recentes e arquivo) por título, resumo, tema e data, sem diferenciar acentos e maiúsculas, enquanto a pessoa digita. Não busca dentro do texto completo; dá para acrescentar depois com busca no servidor. | Pedido do cliente: o arquivo cresce ao longo dos anos. |
| 20 | 2026-11-05 | **Painel próprio** em `/painel`, com o visual do site, em vez do Studio do Sanity. Login com Google (NextAuth.js), só e-mails liberados em `PAINEL_ACESSOS`; checagem de acesso em toda página e ação; chave de escrita do Sanity só no servidor. O Sanity continua guardando conteúdo e fotos; o Studio fica só para o desenvolvedor, para o que muda raramente. Ordem: login → Esta semana e Avisos → notícias e artigos. Detalhes em [painel-e-seguranca.md](painel-e-seguranca.md). | Pedido do cliente: painel com a mesma estética do site e mais simples para o padre. |
| 21 | 2026-11-05 | **Painel funcionando localmente** com o projeto Sanity `xuak6t0d`: login com Google; **Programação** (esta semana e a próxima: criar a partir dos horários padrão, local de cada horário com atalho "todos na Capela/Casa do Padre", cancelar/reativar, acrescentar, remover, destaque do dia com cor litúrgica) e **Avisos** (publicar, editar, republicar, excluir). Cada gravação guarda quem alterou e quando e atualiza o site na hora. O site passou a ler o Sanity sem CDN, para refletir as alterações imediatamente. | Fase 1b do plano do painel. |
| 22 | 2026-11-05 | **Cor litúrgica na própria cor**: o rótulo do destaque do dia aparece colorido (roxo em roxo etc.), com uma bolinha da cor; tons ajustados para ler bem nos dois temas. Exceção registrada na regra "sem matiz" do DESIGN.md. | Pedido do cliente. |
| 23 | 2026-11-05 | **O site publicado só passa a usar o Sanity e o painel depois que todas as fases do painel estiverem prontas.** Até lá, o Sanity e o login ficam ligados só no computador do desenvolvedor; na Vercel nada muda. | Decisão do cliente. |
| 24 | 2026-11-06 | **Artigos e notícias no painel** (`/painel/artigos` e `/painel/noticias`, mesmo código). Editor de texto com a aparência do site: parágrafo, título, subtítulo, citação, negrito, itálico, link e fotos com legenda e descrição. Também foto de capa, data, resumo e, nos artigos, autor (o Pároco já vem marcado) e tema. **Salvar rascunho** não mexe no site; **Publicar** põe no ar na hora. Editar algo publicado e salvar como rascunho mantém o site como está até publicar de novo; "Descartar alterações" volta ao publicado. **Tirar do site** guarda o texto como rascunho; **Excluir** apaga de vez. O endereço da página sai do título uma vez e não muda depois, para não quebrar links compartilhados. Fotos reduzidas no navegador antes do envio (até 2400 px) e conferidas no servidor (até 6 MB, só JPG, PNG ou WebP). O texto é refeito no servidor só com o que o site sabe mostrar. | Fase 1b do plano do painel, concluída. |
| 25 | 2026-11-06 | **Editor no estilo do Substack** (o cliente mandou um print como referência). A barra de ícones fica no alto: desfazer e refazer, estilo, negrito, itálico, riscado, link, foto, vídeo do YouTube, citação, listas com marcadores e numerada, botão e linha separadora. Título, subtítulo e autor são escritos direto na página; foto de capa, data e tema ficam em botões pequenos acima do título. **O autor virou texto livre**: escreve-se o nome, seja quem for, com sugestões dos padres e de quem já assinou. **Fotos dentro do texto podem ter link**: clicar na foto leva a outra página. **Pré-visualizar** mostra o texto exatamente como vai sair no site, sem precisar salvar. O painel avisa antes de sair com alterações não salvas, e Enter no título ou no autor não publica sem querer. Ficaram de fora por não combinarem com o visual do site: cor de texto, marca-texto, alinhamento e código. Áudio fica para depois (sermões em áudio já estão nas sugestões). | Pedido do cliente. |
| 26 | 2026-11-06 | **Todas as fotos de artigos e notícias na mesma proporção: 3:2** (3 de largura por 2 de altura), na capa, nos cartões, na lista de artigos e nas fotos dentro do texto. Antes eram 4:3 nos cartões, 4:5 no celular e 16:10 na página. Ao enviar uma foto abre a janela **Enquadrar a foto**: arrastar para posicionar e o controle Aproximar para ampliar, com linhas dos terços. A foto original é guardada inteira e só o recorte vai junto, então dá para **reenquadrar depois** (botão Enquadrar) sem enviar de novo. Cancelar não envia nada. O site recorta pelo CDN do Sanity; fotos antigas sem recorte aparecem centralizadas. A proporção está num lugar só (`src/lib/proporcaoFoto.ts` e as classes `aspect-[3/2]`). | Pedido do cliente: fotos sempre com as mesmas proporções e poder ajustar ao enviar. |
| 27 | 2026-11-06 | **Ajustes de uso.** (1) Tema escuro: a lista que abre nos seletores ganhou fundo e texto próprios (no Windows ficava ilegível), os menus e janelas ganharam uma superfície um pouco mais clara que o fundo e os campos do painel ganharam borda mais visível (cores *superfície* e *borda de campo* no DESIGN.md). (2) O campo "descrição para quem não enxerga" virou "Descreva a foto (opcional)", com explicação ao clicar: é o texto lido em voz alta para pessoas cegas e mostrado se a foto não carregar. (3) Envio de fotos: as falhas vistas eram quedas de conexão do computador com o Sanity (o endereço não era encontrado na rede). Agora o servidor tenta até 3 vezes, a mensagem diz quando o problema é a internet, a prévia que não carrega mostra "Tentar de novo" e um arquivo que não é foto (ex.: HEIC do iPhone) recebe um aviso claro. | Retorno do cliente nos testes. |
| 28 | 2026-11-06 | **Faxina de fotos.** Apagar um artigo ou notícia apagava o texto, mas as fotos ficavam guardadas no Sanity, ocupando espaço. Agora: ao **Excluir**, as fotos daquele texto saem junto; ao **Descartar alterações**, saem as que só estavam no rascunho; e a cada publicação roda uma faxina das fotos que nada mais usa (trocadas, tiradas do texto ou enviadas e nunca salvas) com mais de 7 dias, até 50 por vez, sem atrasar o painel. Duas travas: só sai foto sem nenhuma referência, contando rascunhos e o conteúdo do Studio (padres, Sobre, capela), e o próprio Sanity recusa apagar foto em uso (testado). Limites do plano gratuito do Sanity (sanity.io/pricing, consultado em 2026-11-06): 100 GB de fotos, 100 GB de tráfego por mês e 10 mil documentos. Com as fotos reduzidas a até 2400 px (algumas centenas de KB cada), a folga é de muitos anos. | Pergunta do cliente: apagar no painel apaga no Sanity? |
| 29 | 2026-11-16 | **Next.js atualizado de 16.4.2 para 16.4.6** (e `eslint-config-next` junto), com a versão exata fixada, como antes. A 16.4.2 tinha uma falha moderada ([GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h)): vazamento de informação quando uma função com `'use cache'` é chamada por `unstable_cache()`. O site não usa nenhum dos dois, então não era afetado na prática. Conferido depois da troca: tipos, lint, `npm run build` e todas as páginas, com o painel redirecionando para o login. | Primeiro passo da Fase 2 (proteger). O próprio `next dev` passou a parar o servidor para avisar da falha. |
| 30 | 2026-11-19 | **Funcionalidades para depois do lançamento** planejadas em [proximas-funcionalidades.md](proximas-funcionalidades.md), nesta ordem: (1) **intenções de Missa**, começando pela página com WhatsApp e, depois, formulário e fila no painel, seguindo o Código de Direito Canônico (cân. 945 a 958), o decreto do Dicastério para o Clero de 2025 e a LGPD; (2) **calendário litúrgico**, com as festas tiradas uma vez por ano da API do Missale Meum, traduzidas e revisadas pelo padre; (3) **sermões em áudio**, numa plataforma de podcast gratuita com o player no site. | A intenção de Missa é a de maior interesse. As três dependem de respostas do padre. |
| 31 | 2026-12-15 | **Cor litúrgica: fica a bolinha.** Foi testado trocar a bolinha pelo mesmo traço dos horários, na cor litúrgica, mas a ideia foi abandonada e a bolinha da decisão 22 continua. | Teste a pedido do cliente; voltou-se atrás. |
| 32 | 2026-12-15 | **Proteções do site (Fase 2, parte técnica).** (1) `npm audit fix`: `sanity` 6.19.0 → 6.28.2, de 35 alertas para 18, sem crítico. (2) CSP e demais cabeçalhos em `next.config.ts`: ativos no site, no painel e no `/studio`. (3) Links do painel conferidos também ao exibir (`src/lib/link.ts`). (4) `robots.txt` e `sitemap.xml`, sem os exemplos. (5) Páginas de doação dizem que aquelas são as únicas chaves Pix oficiais. (6) Fotos de até 4 MB, porque a Vercel recusa envios acima de 4,5 MB. | Terminar a Fase 2 antes de ligar o painel no site publicado. Testado no navegador com o build de produção, com e sem o Sanity. |
| 33 | 2026-12-29 | **Sem alerta por e-mail** a cada publicação ou exclusão no painel. O painel já guarda quem alterou e quando. Com o GitHub em verificação em duas etapas, o próximo passo é ligar o painel no site publicado. | Decisão do desenvolvedor. |
| 34 | 2026-12-29 | **Painel ligado no site publicado.** Chave secreta nova no Google (a antiga continua ativa, por decisão do desenvolvedor); nove variáveis na Vercel, só em Production, com os segredos como *Sensitive* (README, Publicação); webhook "Atualizar o site" no Sanity, com segredo próprio da produção. Com o Sanity ligado, os exemplos saem do site publicado. | Encerra a decisão 23: o painel passa a valer no site publicado. |
| 12 | 2026-10-17 | Home com **uma seção por tópico**, nesta ordem: **Avisos** (primeira, logo após o topo), Esta semana, Palavra do padre (artigos), Notícias e O Instituto (primeira vez na Missa + superiores). Cada seção tem título, descrição e link para a página completa. Conteúdo de **exemplo** (avisos, artigos e notícias) em `src/lib/exemplos.ts`, marcado como "Exemplo" na tela e substituído automaticamente quando o painel estiver ligado. | Pedido do cliente: ilustrar o site e dar a cada tópico seu espaço na home. |
| 13 | 2026-10-17 | Página Sobre com **seções dedicadas**: A história → **O Superior Geral** (Pe. Luis Gabriel Barrero) → **O Prior de Curitiba** (Pe. Thiago Bonifácio). No painel, "Sobre" tem os campos *Superior Geral* e *Prior de Curitiba* (antes era uma lista de superiores). A seção "Em Curitiba" foi removida por ser redundante com a do Prior. | Pedido do cliente: destacar cada um em sua própria seção. |
| 14 | 2026-10-17 | O Pe. Thiago Bonifácio passa a ser apresentado como **Pároco de Curitiba** (antes "Prior"): seção "O Pároco de Curitiba" no Sobre, cargo "Pároco do Instituto Bom Pastor em Curitiba" e campo *Pároco de Curitiba* no painel. | Pedido do cliente. |

---

## Horários

Existem dois níveis (decisão 6):

1. **Horários padrão**: a regra geral, que quase não muda. Aparece numa página de horários e serve de base para a semana.
2. **Programação semanal**: o que vai acontecer de fato nesta semana. Fica sempre em destaque na home e é editada pelo administrador.

### Fluxo da programação semanal
- Toda semana, a programação nasce **pré-preenchida com os horários padrão**.
- O administrador só ajusta o que muda, por exemplo:
  - **Acrescentar:** festa, Missa extra, procissão, bênção, palestra
  - **Cancelar ou alterar:** um horário específico daquela semana
  - **Observação no dia:** por exemplo, "Festa de Cristo Rei, I classe", ou o santo e a cor litúrgica do dia
- Se o administrador não mexer, o site exibe os horários padrão, então nunca fica vazio.
- **Sugerido:** mostrar o "hoje" destacado dentro da semana e a "próxima Missa" no topo.
- **Sugerido:** botão para baixar a semana como imagem, pronta para postar no Instagram, aproveitando o trabalho que hoje já é feito no post.

### Horários padrão

Recebidos em 2026-10-17, a partir de um post do Instagram @ibpcuritiba.

| Dia | Horário | Atividade | Local |
|---|---|---|---|
| Segunda, terça e quarta | 6h30 | Missa rezada *(a confirmar: a imagem não diz o que é)* | ? |
| Quinta | 18h30 | Exposição do Santíssimo | ? |
| Quinta | 19h30 | Missa rezada | ? |
| Sexta | 19h | Santo Terço | ? |
| Sexta | 19h30 | Missa rezada | ? |
| Sábado | 8h | Confissões | ? |
| Sábado | 8h30 | Missa rezada | ? |
| Domingo | 8h | Confissões | ? |
| Domingo | 8h30 | Missa rezada | ? |
| Domingo | 9h30 | Confissões | ? |
| Domingo | 10h | **Missa cantada** | ? |
| Domingo | 18h30 | Confissões | ? |
| Domingo | 19h | Missa rezada | ? |

**A confirmar:**
- O que acontece às 6h30 de segunda a quarta. Provavelmente é Missa rezada, mas a imagem está cortada no topo.
- O local de cada horário (Casa do Padre ou Capela da Imaculada Conceição, ambas no Rebouças).
- Se há confissão nos dias de semana (antes das Missas ou a pedido).

### Modelagem
- **Horário padrão:** dia(s) da semana, hora, tipo (Missa rezada, Missa cantada, confissões, Exposição do Santíssimo, terço, outro) e local.
- **Semana:** data de início, uma lista de itens e uma observação opcional por dia. Cada item tem data, hora, tipo, local, uma nota opcional e um status (normal, cancelado ou alterado).
- Os itens da semana são gerados a partir dos horários padrão e depois editados livremente pelo administrador.
- Mudanças que precisam de mais destaque, como "não haverá Missa", podem também virar **aviso**.

---

## Funcionalidades

Legenda: **Confirmado** = decidido · **Sugerido** = proposto, aguardando validação

### Home
- **Confirmado** — Topo com a foto da Missa e a **próxima Missa** em destaque (dia, hora, tipo, local e botão "Ver a semana").
- **Confirmado** — Uma seção por tópico (decisão 12): **Avisos** (primeira), **Esta semana** (programação dos próximos 7 dias, editada pelo administrador), **Palavra do padre** (artigos), **Notícias** e **O Instituto** (primeira vez na Missa + Superior Geral e Pároco).
- **Planejado** — "Hoje no calendário litúrgico": festa do dia, classe e cor litúrgica, no calendário tradicional ([proximas-funcionalidades.md](proximas-funcionalidades.md), seção 2).

### Botão de atendimento (WhatsApp)
- **Confirmado** — Um botão fixo (ex.: "Falar com o padre"), visível em todas as páginas.
- Ao clicar, abre um **seletor** com as opções:
  - **Confissão** → mensagem: *"Olá, gostaria de agendar uma confissão."*
  - **Direção espiritual** → mensagem: *"Olá, gostaria de conversar sobre direção espiritual."*
- Ao escolher, abre o WhatsApp (`https://wa.me/<numero>?text=<mensagem>`) com a mensagem pronta.
- Nenhum dado é coletado pelo site.
- Pendente: número(s) de WhatsApp; se cada opção vai para um número diferente; texto final do botão.
- Sugerido: urgências (ex.: unção dos enfermos) com telefone direto, fora do seletor.

### Avisos
- **Confirmado** — Texto curto, com **data de expiração**; some automaticamente quando vence.
- Aparece na faixa da home e numa página própria.

### Notícias
- **Confirmado** — Texto maior, sempre com foto (ex.: procissões, festas, peregrinações). As duas atuais são exemplos, com fotos reais do apostolado.

### Artigos do padre
- **Confirmado** — **Ensaios** (filosóficos/espirituais), cada um com imagem, data e tema. Os três atuais são exemplos, ilustrados com pinturas em domínio público.
- **Confirmado** — O autor é escrito por extenso em cada artigo (texto livre), seja quem for.
- **Sugerido** — Organização por tema (liturgia, doutrina, vida espiritual, família).
- **Planejado** — Sermões em áudio, em formato de podcast ([proximas-funcionalidades.md](proximas-funcionalidades.md), seção 3).
- **Sugerido** — Próprio da Missa do domingo em PDF (latim/português).

### Sobre
- **Confirmado** — **A história** do IBP: fundação, carisma e missão (decisão 13).
- **Confirmado** — **O Superior Geral**: Pe. Luis Gabriel Barrero, com foto, cargo e biografia.
- **Confirmado** — **O Pároco de Curitiba**: Pe. Thiago Bonifácio, com foto, cargo e biografia.
- Endereços dos dois locais ficam no rodapé e na página de horários, com link para o mapa.

### Tema claro e escuro
- **Confirmado** — Automático pelo sistema, com seletor Automático/Claro/Escuro no cabeçalho (decisão 11).

### Outras páginas sugeridas
- **Sugerido** — "Primeira vez na Missa tradicional?": o que esperar, como acompanhar, vestimenta, comunhão, missal.
- **Planejado** — Intenções de Missa: primeiro página e WhatsApp, depois formulário com oferta pelo Pix e fila no painel ([proximas-funcionalidades.md](proximas-funcionalidades.md), seção 1).
- **Sugerido** — Doações / dízimo (Pix).
- **Sugerido** — Sacramentos: batismo, casamento, catequese, crisma (documentos, prazos, contato).
- **Sugerido** — Agenda de eventos (retiros, cursos, festas), com opção de adicionar ao calendário.
- **Sugerido** — Grupos e atividades: coro, coroinhas, outros grupos (pode virar parte de "Apostolado em Curitiba").
- **Sugerido** — Receber avisos (canal de WhatsApp ou newsletter).

---

## Princípios

- **Fácil de atualizar.** Painel simples, que funcione pelo celular, para publicar aviso, notícia ou artigo em um minuto.
- **Mobile first.** A maior parte dos acessos será pelo celular.
- **Visual sóbrio e sacro.** Moderno sem parecer template genérico. A direção visual será definida a partir da proposta de front-end.

---

## Fases (proposta)

- **Fase 1:** home com programação semanal e avisos, página de horários padrão, botão de WhatsApp, notícias, artigos, sobre/contato, página "primeira vez", doações.
- **Fase 2:** intenções de Missa, calendário litúrgico e sermões em áudio, nesta ordem, planejados em [proximas-funcionalidades.md](proximas-funcionalidades.md); depois, sacramentos e agenda.

---

## Publicação

- **Código:** https://github.com/caioalfer/ibp-curitiba (público). Branch principal: `main`.
- **Hospedagem:** Vercel, em **https://ibp-curitiba.vercel.app**, conectada ao repositório: cada push na `main` publica o site; cada pull request ganha uma prévia.
- **Variáveis de ambiente** a cadastrar na Vercel quando o Sanity existir: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET` (ver README).

---

## Informações pendentes (a receber)

- [x] Horários de Missa, confissão e demais atividades (ver seção Horários)
- [ ] O que acontece às 6h30 de segunda a quarta (o local de cada horário será definido pelo administrador, decisão 15)
- [x] Endereços: Casa do Padre (Rua Nunes Machado, 2040, Rebouças) e Capela da Imaculada Conceição (Av. Lamenha Lins, 2115, Rebouças)
- [x] WhatsApp do botão de atendimento: +55 41 8526-6861 (recebido em 2026-10-17; o mesmo número para Confissão e Direção espiritual)
- [x] História do IBP (base no site do distrito; revisar com o padre)
- [x] Superiores definidos: Pe. Luis Gabriel Barrero e Pe. Thiago Bonifácio
- [x] Foto do Pe. Thiago Bonifácio (recebida em 2026-10-17; src/assets/padre-thiago.jpg; aparece no Sobre e na home)
- [x] Biografia do Pe. Thiago Bonifácio (recebida em 2026-10-17: nascido em Ibirité, MG, em 19/03/1990; ordenado em 25/06/2016)
- [x] Foto do Pe. Luis Gabriel Barrero (recebida em 2026-10-17; src/assets/padre-barrero.jpg; é pequena, 395 × 494 px; trocar por uma maior se houver)
- [x] Foto de capa da home (recebida em 2026-10-17; padrão em src/assets/capa-missa.png, substituível no painel em Configurações → Foto da página inicial)
- [x] Brasão do IBP (recebido em 2026-10-17; recortado em círculo transparente em src/assets/brasao.png; usado no cabeçalho, no rodapé e como ícone da aba)
- [x] Superior do Distrito: Pe. Daniel Pinheiro, com foto (recebida em 2026-10-26; src/assets/padre-daniel.png) e biografia do site do distrito
- [x] Capela – dados para doação (recebidos em 2026-11-02; src/lib/doacao.ts)
- [ ] Pix da manutenção da casa: **titular da conta** do Inter (sem ele, a página mostra só a chave, sem QR code)
- [ ] Testar os dois Pix com valor baixo, em mais de um banco, antes de divulgar
- [ ] **Capela – texto do projeto** revisado pelo padre (o atual é genérico, escrito por nós) e, se quiserem, onde fica, meta e andamento
- [x] Arte do Projeto Capela da Imaculada Conceição (recebida em 2026-11-02; src/assets/projeto-capela.jpg)
- [ ] **Capela – fotos** da obra, se quiserem mostrar (galeria da página /capela)
- [ ] Outras fotos (capela atual, Casa do Padre, notícias)
- [ ] Domínio próprio (hoje o site está no endereço da Vercel). **Ao trocar, seguir o checklist "Ao trocar o domínio" do [README](../README.md)**: login do Google, Sanity e Vercel conhecem o endereço.
- [x] Redes sociais: Instagram @ibpcuritiba
- [x] Proposta de front-end (referência Sequel, decisão 9)

## Perguntas em aberto

- Quem vai alimentar o site (padre, secretária, outra pessoa)?
- Vão receber doações e ofertas de intenção pelo site?
- Doações gerais (além da capela): ter uma página própria ou linkar a página de doações do site do distrito?
- O site do distrito pode ser usado como fonte de textos e fotos (história, superior geral)?
