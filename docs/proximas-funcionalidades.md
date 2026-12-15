# Próximas funcionalidades

Planejamento do que vem depois do lançamento: **intenções de Missa**, **calendário litúrgico** e **sermões em áudio**. Nada disto está construído ainda. Pesquisado em 2026-11-19.

**Prioridade:** primeiro a intenção de Missa, depois o calendário litúrgico e, por último, os sermões em áudio (decisão 30 do [projeto.md](projeto.md)).

**Vale para as três:** o site não cita o ano do rito (decisão 12 do projeto.md). Na tela, escrever "calendário tradicional", nunca "calendário de 1962".

## Resumo

| Funcionalidade | O que o fiel ganha | Depende de | Maior cuidado |
|---|---|---|---|
| Intenções de Missa | Pedir uma Missa por uma intenção e fazer a oferta pelo Pix | Respostas do padre (seção 1.6) | Regras da Igreja sobre a oferta e a LGPD, porque o pedido revela a fé de quem pede |
| Calendário litúrgico | Ver a festa do dia, a classe e a cor. No painel, o destaque de cada dia já vem preenchido | Festas locais confirmadas pelo padre | Traduzir e revisar o nome das festas |
| Sermões em áudio | Ouvir os sermões no site e nos aplicativos de podcast | Quem grava e onde os áudios ficam guardados | A Vercel não aceita envios acima de 4,5 MB |

---

## 1. Intenções de Missa

### 1.1 Como é hoje

- O site do distrito não tem pedido de intenção. A única contribuição publicada é o Pix geral da página [Doações](https://ibpamericalatina.org/doacoes/) (consultado em 2026-11-19).
- Não sabemos como os pedidos chegam hoje em Curitiba. Perguntar ao padre (seção 1.6).

### 1.2 O que a Igreja pede e o que muda no site

| Regra | Fonte | No site |
|---|---|---|
| O padre pode receber uma oferta para aplicar a Missa por uma intenção. Quem oferece ajuda no sustento dos padres e das obras | cân. 945 §1 e 946 | A página explica o que é a oferta e para que serve |
| Recomenda-se celebrar pelas intenções dos fiéis, sobretudo dos mais pobres, mesmo sem oferta | cân. 945 §2; Decreto de 2025, art. 3 §1 | Sempre existe a opção "pedir sem oferta" ou "falar com o padre". A oferta nunca é obrigatória para enviar o pedido |
| Afastar qualquer aparência de comércio. A oferta não é "preço de venda" | cân. 947; Decreto de 2025, preâmbulo | Usar "oferta" e "pedir uma Missa". Nunca "comprar", "preço", "carrinho" ou "pagamento" |
| Cada oferta aceita corresponde a uma Missa distinta | cân. 948; Decreto de 2025, preâmbulo | O sistema trata cada pedido como uma Missa e nunca junta pedidos sozinho |
| Intenção coletiva (várias ofertas numa só Missa) só se todos forem informados e consentirem livremente. O consentimento nunca se presume | Decreto de 2025, art. 1 §1 e §2 | Fora da primeira versão. Se um dia existir, só com caixa de consentimento desmarcada e se as normas da província permitirem |
| Não aceitar mais intenções do que se consegue celebrar em um ano | cân. 953 | O painel mostra quantas Missas estão pendentes e permite pausar novos pedidos |
| Registrar quantas Missas, as intenções, as ofertas e a celebração | cân. 958; Decreto de 2025, art. 4 §1 | O painel ajuda a conferir o livro e exporta o registro. O livro oficial continua com o padre |
| Missa aplicada é diferente de só lembrar a intenção. Pedir oferta por uma simples menção é "gravemente ilícito" | Decreto de 2025, art. 4 §2 e §3 | O site só oferece Missas aplicadas. Não existe oferta para "lembrar um nome" |
| O valor da oferta é fixado pelo concílio provincial ou pela reunião dos bispos da província | cân. 952; Decreto de 2025, art. 1 §4 | O site mostra o valor que o padre indicar, como "oferta habitual", nunca como preço |

**Sobre o decreto de 2025:** é do Dicastério para o Clero, de 13/04/2025, e está em vigor desde 20/04/2025. Ele **complementa** o decreto *Mos iugiter* (1991), sem substituí-lo. Não traz regra própria para sociedades de vida apostólica como o IBP, então cabe ao padre dizer como ele se aplica aqui.

**Trintário gregoriano** (30 Missas em dias seguidos por um falecido): se o padre aceitar, entra como tipo próprio de pedido, porque ocupa 30 dias da agenda.

### 1.3 Dados pessoais (LGPD)

- **É dado sensível.** Quem pede uma intenção de Missa revela a própria fé. Convicção religiosa é dado pessoal sensível (LGPD, art. 5º, II), e a regra mais rígida vale para todo tratamento que revele um dado sensível (art. 11, §1º).
- **Consentimento:** o pedido precisa de uma caixa de consentimento própria, desmarcada, com texto claro: o que é guardado, para quê, por quanto tempo e quem vê (art. 11, I).
- **Só o necessário:** intenção, tipo, data de preferência (opcional), e nome e um contato (WhatsApp ou e-mail) de quem pede.
- **Fora do Sanity atual.** O dataset de hoje é público: qualquer pessoa pode ler o que está publicado nele. Os pedidos precisam ficar num dataset privado, lido só pelo servidor do painel. Falta confirmar se o plano gratuito do Sanity permite isso; se não permitir, usar outro armazenamento só do servidor.
- **Divulgação só com permissão.** A intenção só aparece na programação (por exemplo, "Missa pela alma de Maria") se quem pediu marcar "pode divulgar". Sem isso, não aparece.
- **Prazo de guarda:** apagar o nome e o contato depois de a Missa ser celebrada e o fiel ser avisado, por exemplo em 90 dias. O registro guarda só a data, a intenção e a oferta. Prazo a definir com o padre.
- **Muda um princípio do projeto.** Hoje o site "não coleta dados pessoais do público" (painel-e-seguranca.md, seção 5). Com o formulário, isso deixa de valer. Por isso o formulário exige:
  - uma página de privacidade;
  - a revisão do plano de segurança;
  - proteção contra robôs e limite de envios, porque o formulário é uma porta nova de entrada.

### 1.4 Três níveis

#### Nível 1: página e WhatsApp, sem formulário

- Página `/intencoes` explicando:
  - o que é uma intenção de Missa e como pedir;
  - a oferta habitual, e que também se pode pedir sem oferta;
  - o Pix da oferta.
- Nova opção **"Intenção de Missa"** no seletor do botão de WhatsApp, com a mensagem pronta: *"Olá, gostaria de pedir uma Missa pela intenção: … Data de preferência: …"*.
- O padre combina tudo pelo WhatsApp e anota no livro, como já faz.
- O site continua sem coletar dados. O Pix da oferta fica no código, como os outros (decisão 17).
- **Esforço:** pequeno. Pode sair junto com o lançamento.

#### Nível 2: formulário no site e fila no painel

- **Formulário:**
  - **Intenção:** texto livre.
  - **Tipo:** falecido, vivo, ação de graças ou outra. Trintário gregoriano, se o padre aceitar.
  - **Data de preferência:** opcional.
  - **Quem pede:** nome e contato.
  - **Divulgação e consentimento:** "pode divulgar?" e a caixa de consentimento da LGPD.
  - **Oferta:** o QR do Pix já com o valor e o código do pedido, ou "sem oferta / prefiro falar com o padre".
- **Depois de enviar:** tela com o número do pedido, o QR do Pix e o aviso de que o padre vai confirmar a data.
- **Painel, nova seção "Intenções":** pedidos novos, aceitos, marcados, celebrados e recusados. Em cada pedido dá para:
  - escolher a Missa da programação semanal (data, hora e local);
  - marcar "oferta recebida", conferindo o extrato;
  - marcar "celebrada";
  - avisar o fiel pelo WhatsApp com a mensagem pronta, sem precisar de serviço de e-mail.
- **Na programação semanal:** cada Missa mostra se já tem intenção. No site, a intenção só aparece com permissão.
- **Fila e limite:** contador de Missas pendentes e opção de pausar novos pedidos (cân. 953).
- **Registro:** exportação por período, em planilha ou PDF, para conferir com o livro.
- **Esforço:** médio a grande. É a maior funcionalidade nova depois do painel de artigos.

#### Nível 3: confirmação automática do Pix

- Cada pedido gera uma cobrança Pix pela API do banco. O banco avisa o site quando o Pix chega, e o painel marca "oferta recebida" sozinho.
- Exige conta PJ com API Pix, certificado digital e credenciais do banco no servidor. Isso traz mais custo, mais manutenção e mais risco.
- **Fora do plano por enquanto.** Só vale a pena se houver muitos pedidos por mês.

**Recomendação:** o Nível 1 no lançamento ou logo depois. O Nível 2 como a primeira funcionalidade nova. O Nível 3 só se o volume justificar.

### 1.5 Detalhes técnicos

- **QR do Pix:** hoje `src/lib/pix.ts` gera o código sem valor e com o identificador genérico `***`. Para o Nível 2, é preciso acrescentar:
  - o valor (campo 54);
  - um identificador do pedido (campo 62-05, até 25 letras e números).

  Testar se o identificador aparece no extrato do banco. Se não aparecer, o padre confere pelo valor e pelo nome de quem pediu.
- **Chave da oferta:** fica em `src/lib/doacao.ts`, como as outras chaves (decisão 17).
- **Formulário:** Server Action com validação no servidor e proteção contra robôs: um campo invisível e um limite de envios por endereço, mais Cloudflare Turnstile se for preciso. Nada é gravado no dataset público.
- **CSP:** com o Turnstile, liberar `challenges.cloudflare.com` em `script-src` e `frame-src`.
- **Aviso de pedido novo:** pelo mesmo serviço de e-mail do alerta da Fase 2 (painel-e-seguranca.md, seção 5), ou só pelo contador no painel.

### 1.6 Perguntas para o padre

- Quer receber pedidos pelo site? Começamos pelo Nível 1 ou já pelo Nível 2?
- Quem cuida dos pedidos: ele ou outra pessoa?
- Qual é a oferta habitual?
- Para qual conta vai a oferta: a do Inter (manutenção da casa) ou outra?
- Quantas Missas por semana ficam disponíveis para intenções? Alguma já tem intenção fixa?
- Ele divulga as intenções, como num boletim?
- Aceita trintários gregorianos?
- O livro de registro é de papel? Conferir pelo painel ajudaria?
- Há alguma norma do IBP ou do distrito sobre intenções que o site deva seguir?

---

## 2. Calendário litúrgico

### 2.1 Como é hoje

Na programação semanal, o painel tem os "Destaques dos dias": o administrador escreve a festa à mão e escolhe a cor litúrgica (decisões 21 e 22).

### 2.2 O que fazer

- **Home:** "Hoje no calendário", com a festa do dia, a classe e a cor.
- **Painel:** ao criar a semana, os destaques já vêm preenchidos com a festa, a classe e a cor de cada dia. O padre só corrige o que precisar.
- **Página `/calendario`:** o mês inteiro, com as festas, as cores, os dias de jejum e abstinência e os dias santos de guarda.
- **Opcional:** botão "adicionar ao meu calendário" (arquivo `.ics`).

### 2.3 De onde vêm as festas

| Opção | Prós | Contras |
|---|---|---|
| Calcular no próprio site | Não depende de ninguém | As regras de precedência do calendário tradicional são complexas, e o risco de erro é alto |
| **API pública do [Missale Meum](https://github.com/mmolenda/missalemeum)** | Gratuita e de código aberto (licença MIT). Entrega o ano inteiro em JSON com título, classe (1 a 4), cores e comemorações. Usa os dados do Divinum Officium, também MIT | Só em inglês e polonês. Não publica termos de uso nem limites. Depende do site deles estar no ar |
| Instalar o Missale Meum num servidor nosso | Não depende do site deles | Exige um servidor Python fora da Vercel: complexo demais para o ganho |

**Recomendação:** usar a API do Missale Meum **uma vez por ano**, por meio de um script (`scripts/calendario.ts`). Ele baixa o ano, traduz os nomes para o português com uma tabela nossa e grava um arquivo no repositório, por exemplo `src/data/calendario/2027.json`.
- O site lê esse arquivo, não a API. Se o Missale Meum sair do ar, nada quebra.
- O padre revisa o ano antes de publicar.

Exemplo de um dia na resposta da API (`https://www.missalemeum.com/en/api/v5/calendar/2026`):

```json
{"title":"St. Hilary","tags":["Feria IV after Epiphany"],"colors":["w"],"rank":3,"id":"2026-01-14",
 "commemorations":[{"id":"sancti:01-14cc:4:r","title":"St. Felix","has_proper":null}],"displaced":[]}
```

### 2.4 Cuidados

- **Tradução:** fazer uma vez a tabela com o nome das festas em português (algumas centenas) e pedir ao padre que revise.
- **Festas do Brasil, de Curitiba e do IBP:** por exemplo, Nossa Senhora Aparecida e a padroeira de Curitiba, Nossa Senhora da Luz dos Pinhais. A API pode não trazer. Confirmar com o padre quais entram e com que classe.
- **Jejum, abstinência e dias santos de guarda:** confirmar com o padre qual regra o IBP segue no Brasil.
- **Cores:** os códigos da API correspondem às seis cores do painel (`CORES_LITURGICAS`): `w` branco, `r` vermelho, `g` verde, `v` roxo, `p` rosa, `b` preto. Alguns dias têm duas cores (Domingo de Ramos: vermelho e roxo).
- **Avisar o mantenedor:** o projeto diz que é "livre para usar", mas não tem termos. Antes de usar, escrever ao mantenedor. Uma consulta por ano é um uso mínimo.

---

## 3. Sermões em áudio

### 3.1 O que fazer

- Página `/sermoes`, e em cada sermão:
  - título e data;
  - o domingo ou a festa, ligado ao calendário da seção 2;
  - o pregador;
  - o player e um resumo opcional.
- Formato de podcast: o fiel assina no Spotify ou no Apple Podcasts e recebe cada sermão novo.
- No painel: os artigos já têm o tema "Sermão" (`TEMAS_ARTIGO`). Um sermão pode ser um artigo desse tema com um campo de áudio, em vez de uma seção nova.

### 3.2 Onde ficam os áudios

**Limite:** a Vercel recusa envios acima de 4,5 MB em qualquer plano. Um sermão de 20 minutos tem de 10 a 20 MB. Por isso o áudio não pode passar pelo nosso servidor, como as fotos passam hoje.

| Opção | Como funciona | Prós | Contras |
|---|---|---|---|
| **Plataforma de podcast gratuita** (por exemplo, Spotify for Creators) | Quem grava sobe o áudio lá e, no painel, cola o link | Grátis. Gera o feed do podcast e distribui para os aplicativos. O site só mostra o player | Mais uma conta externa para cuidar, sujeita aos termos da plataforma |
| YouTube | O áudio vai como vídeo, com uma imagem fixa | O editor do painel já aceita vídeos do YouTube. Grátis | Não aparece nos aplicativos de podcast |
| Arquivo no Sanity | O áudio fica junto com as fotos | Tudo num lugar só | Enviar direto do navegador para o Sanity exigiria expor a chave de escrita, o que é inaceitável. Só o desenvolvedor poderia subir os áudios, pelo Studio. E cada vez que alguém ouve, gasta tráfego do plano gratuito (100 GB por mês) |

**Recomendação:** uma plataforma de podcast gratuita, com o player no site. Confirmar os termos da plataforma escolhida.

### 3.3 Cuidados

- **Gravação:** definir quem grava e com o quê. Um celular perto do ambão costuma bastar. Edição mínima: cortar o início e o fim.
- **O padre decide** quais sermões vão ao ar.
- **CSP:** liberar o endereço do player em `frame-src`, por exemplo `open.spotify.com`.
- **Próprio da Missa do domingo em PDF:** a ideia já listada no projeto.md pode usar o calendário da seção 2. O Missale Meum também gera PDFs, mas não em português.

---

## Outras ideias, ainda sem estudo

Sacramentos (batismo, casamento, documentos e prazos), agenda de eventos e receber avisos pelo WhatsApp. Estão no [projeto.md](projeto.md), em "Outras páginas sugeridas".

## Fontes (consultadas em 2026-11-19)

- Código de Direito Canônico, cân. 945 a 958: [vatican.va](https://www.vatican.va/archive/cod-iuris-canonici/esp/documents/cic_libro4_cann945-958_sp.html)
- Decreto do Dicastério para o Clero sobre a disciplina das intenções de Missa, 13/04/2025: [texto (italiano)](https://press.vatican.va/content/salastampa/it/bollettino/pubblico/2025/04/13/0251/00475.html) e [Vatican News](https://www.vaticannews.va/en/vatican-city/news/2025-04/vatican-decree-pope-francis-discipline-mass-intentions-offerings.print.html)
- LGPD, Lei 13.709/2018, art. 5º e 11: [planalto.gov.br](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- Missale Meum: [código](https://github.com/mmolenda/missalemeum) e [API](https://www.missalemeum.com/en/api/v5/calendar/2026)
- Divinum Officium: [código](https://github.com/DivinumOfficium/divinum-officium)
- Site do distrito: [Doações](https://ibpamericalatina.org/doacoes/)
