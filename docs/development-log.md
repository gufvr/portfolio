# Portfolio | Development Log

Este registro preserva decisões técnicas, diagnósticos e aprendizados. O [roadmap](roadmap.md) é a fonte de status e pendências; [asset-credits.md](asset-credits.md) concentra procedência e condições conhecidas.

## MISSÕES 000 a 004 | Fundação
- 000 preservou a versão anterior como registro da evolução.
- 001 definiu Astro, TypeScript, geração estática, CSS nativo, Markdown, PT-BR/EN, temas e visual editorial mobile-first.
- 002 organizou sete projetos e estabeleceu LilacKeys como estudo de caso.
- 003 criou layouts/coleções reutilizáveis, cinco rotas localizadas, Home e páginas de projetos; o registro informa build e primeira inspeção visual.
- 004 refinou tipografia, espaçamento e transições ClientRouter. Em 005, prefers-reduced-motion ativo no dispositivo explicou animações ausentes; mantive o suporte.

## MISSÕES 005 a 006 | DOM, navegação e tema
Em 005 investiguei transições, keyframes, View Transitions, Console e estilos calculados. Habilitar efeitos no sistema confirmou a causa ambiental e preservou acessibilidade.

Em 006, o ClientRouter substituía DOM e invalidava referências do controle de tema. Centralizei gerenciamento, usei Event Delegation, preservei estado em astro:before-swap e escolha manual em localStorage e registrei proteção contra listeners duplicados. Build e validação humana foram relatados para esse fluxo, mas não comprovam regressões posteriores de query, fragmento e idioma.

## MISSÕES 007 a 007.2 | QA-001 a QA-004
A revisão de 007 não reportou achados críticos ou altos:
- QA-001: possível perda de query e fragmento ao trocar idioma.
- QA-002: falta de sincronização da preferência do sistema em sessão ativa.
- QA-003: documentação incompleta.
- QA-004: destaque de projeto preso a rota fixa.

A entrada consolidada 007.1 preserva correções: rota de idioma baseada na página, query/hash, sincronização de tema priorizando escolha manual, destino de case orientado por dados e documentação. O build gerou cinco rotas. astro check ficou bloqueado por incompatibilidade reportada com TypeScript 7; dependências não foram alteradas.

A revisão 007.2 foi APPROVED WITH NOTES. Não encontrou bloqueio funcional estático em tema ou dados localizados. Query/hash e preferência do sistema dependiam de inspeção humana. Observou possível duplicação do listener de idioma se script inline fosse reexecutado; o comportamento foi descrito como idempotente, mas não foi testado dinamicamente.

## MISSÃO 008 | Showcase e métricas LilacKeys
Implementei showcase, capturas, dados tipados, expansão localizada e lightbox. O autor confirmou inspeção mobile e desktop; teclado, foco, animação, navegação e revisão independente permaneceram pendentes.

Capturas do painel fornecidas pelo autor cobrem 22/11/2026 a 21/12/2026 e reportam 787 instalações e 15 usuários semanais. A definição exata de instalações e a avaliação de cinco estrelas não foram confirmadas. A arte de métricas é uma representação gráfica, não captura do painel. A configuração da macro BV foi contextualizada sem alegar execução externa comprovada. Imagens originais foram mantidas; otimização requer ferramenta e comparação visual.

## MISSÕES 009 a 009.2.4 | Tech Stack e disclosure
009 criou dados tipados e componente Tech Stack; após bloqueio de sandbox, a implementação foi retomada. 009.1 ajustou categorias/legibilidade, removeu QA Quest como tecnologia e foi retomada após bloqueio de escrita da sandbox. 009.2 centralizou tecnologias e criou TechnologyBadge sem duplicar classificação contextual. Projetos referenciam tecnologias documentadas pelo catálogo, aplicando Single Source of Truth.

009.2.1 organizou métricas em label, value e description. 009.2.2 reduziu densidade inicial com details/summary e manteve o case detalhado, aplicando Progressive Disclosure.

009.2.3 padronizou seta e criou sete barras em escala 0 a 100% para países, idiomas e sistemas. Valores permaneceram em texto e barras decorativas; 83% + 15% não foi normalizado, e 2% ficou sem atribuição. O autor aprovou visualmente as barras.

009.2.4 corrigiu stretch dos badges por alinhamento baseado no conteúdo e colunas consistentes, sem alturas fixas. Variações numéricas passaram a usar Intl.NumberFormat durante geração estática, duas casas decimais e convenção do idioma. O autor aprovou badges em desktop, PT-BR e Light Mode; isso não cobre mobile, EN ou Dark Mode.

Nas decisões de layout das missões de refinamento, Grid, Flexbox e Subgrid foram considerados para composição responsiva. O que o registro confirma para 009.2.4 é alinhamento flex e colunas consistentes; não afirmo que Subgrid tenha sido adotado.

## MISSÕES 009.2.5 a 009.2.6 | Assets
NEXUS identificou referências para HTML5, Playwright, Cypress, Tailwind CSS, Orca ADE, OpenAI Codex e Manifest V3. O autor baixou seis arquivos manualmente depois; não atribuo a obtenção ao NEXUS. Manifest V3 permaneceu textual por representar uma versão de especificação.

Na primeira execução da 009.2.6, FORGE validou parcialmente os seis arquivos e integrou apenas HTML5, com crédito público W3C. As demais integrações e a otimização de Orca ficaram pendentes. Na retomada final, integrei Playwright e Tailwind CSS no catálogo compartilhado. Cypress permanece apenas como texto: os termos oficiais dizem que a marca só pode ser usada publicamente com permissão, que não foi fornecida; mantive as duas variantes originais em `assets-staging`, fora da distribuição pública. Acrescentei suporte opcional a darkIcon usando `:root[data-theme="dark"]`, o seletor que o tema manual já controla; sem listeners adicionais. Orca ADE foi redimensionado com System.Drawing de 1024 × 1024 (361.480 bytes) para 72 × 72 (3.951 bytes), mantendo o PNG de origem intacto. O catálogo usa a imagem redimensionada e os avisos públicos incluem crédito/licença do repositório.

OpenAI Codex permanece textual: o SVG comunitário tem Apache 2.0 para o arquivo do Dashboard Icons, que exclui direitos de marca; a orientação oficial da OpenAI exige uso aprovado e proíbe alteração. Não confirmei que o SVG comunitário seja uma variante aprovada nem havia uma versão de contraste para ambos os temas; não publiquei nem recolori. Fontes e ressalvas completas ficam em [asset-credits.md](asset-credits.md).

## Limites e MISSÃO 009.2.7
Builds com cinco rotas foram registrados; não substituem inspeção visual, interação, acessibilidade ou revisão independente. Pendências centrais estão no roadmap: astro check, favicon 404, navegação/tema/listeners, métricas e assets.

Na 009.2.7 condensei o roadmap, consolidei a entrada duplicada 007.1 e transferi detalhes técnicos para este log. Créditos e condições permanecem em [asset-credits.md](asset-credits.md). Não alterei código nem executei build por ser refatoração documental.

## MISSÃO 009.2.8 | Regressão de ícones no Dark Mode
PULSE identificou que `TechnologyBadge.astro` renderizava a variante escura somente quando `darkIcon` existia, enquanto o CSS ocultava o ícone padrão no tema escuro. Como o catálogo não tinha variantes, os dois seletores deixavam cada badge sem imagem. Corrigi a fonte da imagem escura para usar `darkIcon ?? icon`: tecnologias sem variante agora reutilizam o asset nos dois temas; variantes explícitas continuam alternando pelo `data-theme` controlado pelo tema manual. O fallback textual permanece quando não há `icon`. A alteração não adiciona JavaScript nem listeners. `npm run build` gerou cinco rotas; `git diff --check` passou. Não executei inspeção no navegador, portanto a troca manual e a aparência ainda precisam de validação humana.

## MISSÃO 009.3 | Independent Review
SENTINEL revisou estaticamente o commit `cc638dee` e emitiu **APPROVED WITH NOTES**. O modelo `gpt-6.1-terra` e effort `Medium` foram solicitados; os valores efetivos não foram confirmados. `git diff --check` passou durante a revisão. Não houve build nem testes em navegador nesta etapa; validações complementares permanecem pendentes.

- **QA-005 | MEDIUM : descrição bilíngue do ATLAS:** `src/content/projects/atlas.md:5-6` ainda afirma em PT-BR e EN que a delegação nativa fora do laboratório não foi validada. O roadmap registra delegações a especialistas no Portfolio. Recomendo atualizar os dois textos com afirmações proporcionais às evidências e conferir a equivalência bilíngue.
- **QA-006 | LOW : sinal das variações:** `src/components/LilacMetrics.astro:12-13` prefixa `+` incondicionalmente. Os dados atuais são positivos e aparecem corretamente; um valor negativo poderia resultar em `+-...%`, e zero aparece com sinal positivo. Recomendo derivar o sinal do valor e validar casos positivo, negativo e zero.
- A variante explícita `darkIcon` não foi validada visualmente. O parecer técnico não equivale a validação humana integral nem a aprovação jurídica de assets.

## MISSÃO 009.4 | Revisão editorial e correções QA-005/006

Revisei a apresentação pública PT-BR/EN e ajustei hero, apresentação, metadados, títulos e rótulos de seções, contatos, descrições dos sete projetos e narrativa do estudo de caso LilacKeys. O texto apresenta suporte técnico, estudos de desenvolvimento, projetos e aprendizado prático; IA aparece como ferramenta de apoio e área de interesse, sem afirmar especialização. Preservei links, layout, stack, dados do produto e ressalvas existentes. O hero passou a usar `Construindo software. / Aprendendo na prática.` e `Building software. / Learning by doing.`.

QA-005 atualizou `src/content/projects/atlas.md`: a descrição registra que o portfólio já usa delegação nativa do Orca sob supervisão humana. A evidência é a delegação nativa desta tarefa editorial ao perfil SCRIBE para este mesmo portfólio, com coordenação humana; a revisão independente da implementação permanece pendente.

QA-006 atualizou `LilacMetrics.astro` para `Intl.NumberFormat` com duas casas e `signDisplay: 'exceptZero'`. Removi o `+` aplicado manualmente. Antes, um negativo poderia ser exibido como `+-12,50%` ou `+-12.50%`, e zero recebia `+`; depois, o formatador produz sinais coerentes com o valor. A validação isolada produziu `+30,30%`, `+33,33%`, `0,00%` e `-12,50%` em `pt-BR`; em `en-US`, `+30.30%`, `+33.33%`, `0.00%` e `-12.50%`. Os dados reais não foram alterados.

`npm run build` concluiu em saída estática e gerou `/`, `/pt-br/`, `/en/`, `/pt-br/lilackeys/` e `/en/lilackeys/`. Isso confirma geração das cinco rotas, mas não substitui inspeção visual ou teste de interação em navegador real, que não foram executados nesta missão. `git diff --check` passou. Registrei a revisão independente SENTINEL e seus limites na Missão 009.5.

## MISSÃO 009.4.1 | Decisão editorial do autor

Nesta continuação, mantive os títulos escolhidos pelo autor: `Gosto de tecnologia. / E de fazer as coisas funcionarem.` em PT-BR e `I like technology. / And making things work.` em EN. Atualizei os parágrafos para `Trabalho com suporte técnico e estudo desenvolvimento de software. Aqui compartilho meus projetos, experimentos e o que aprendo ao longo do caminho.` e `I work in technical support and study software development. Here, I share my projects, experiments, and what I learn along the way.`

Investiguei a largura do título, os ancestrais, a tipografia e os breakpoints. O `main` limita o conteúdo a 1120px, e o `h1` tinha `max-width: 100%`, mantendo o limite do ancestral. Com a fonte em 5rem, o trecho PT media 1140px em 1920px e quebrava em duas linhas; em 1440px media 1108px e cabia. Acrescentei a classe `hero-title` e, a partir de 1456px, apliquei apenas ao título `width: max-content` e `max-width: none`; o parágrafo continua com largura máxima de 620px. Não alterei fontes, cores, temas nem breakpoints de outros componentes.

Executei `npm run build`; foram geradas `/`, `/pt-br/`, `/en/`, `/pt-br/lilackeys/` e `/en/lilackeys/`, e confirmei os títulos e apresentações no HTML. `git diff --check` passou. Usei Edge headless com CDP para conferir geometria, linhas, overflow e cor de destaque nos dois idiomas e temas em 360, 390, 768, 1024, 1280, 1440 e 1920px, mais 1455, 1456, 1480 e 1599px. Não houve overflow horizontal; os títulos PT e EN caberam em uma linha a partir de 768px, enquanto em 360 e 390px mantiveram quebras naturais. A cor lilás permaneceu correta em Dark e Light Mode. Essa medição não equivale a inspeção visual manual.

## MISSÃO 009.5 | Revisão independente SENTINEL

Registrei o parecer **CHANGES REQUESTED** do SENTINEL (`gpt-6.1-terra`, esforço `medium`) sobre o estado em `main`, commit `f76482d`. QA-005 está **RESOLVED** quanto à descrição bilíngue do ATLAS e ao uso demonstrado de delegação nativa do Orca sob supervisão humana. Na Missão 009.6 consultei os registros Orca: `task_f485102d6d3d` descreve o handoff editorial atribuído a SCRIBE; `task_9ad1f7e01719` registra a implementação por FORGE via delegação nativa Codex, com `gpt-6-luna`/Low reportados. A divergência era de escopo: os registros tratam de etapas diferentes. O primeiro registro solicitava `gpt-6-luna`/Medium, mas não confirma os valores efetivos.

QA-006 está **RESOLVED**: o teste Node registrado cobriu `+30,30%`, `+33,33%`, `-12,50%` e `0,00%` em PT, além de `+30.30%`, `+33.33%`, `-12.50%` e `0.00%` em EN; os dados não mudaram. A revisão confirmou o texto do hero e, apenas por inspeção estática, a regra CSS desde 1456px; o parágrafo mantém `max-width: 620px`. Não executei Edge nesta revisão. A matriz de navegador, zoom, interações, aparência da variante explícita `darkIcon` e comportamento do listener após navegações com `ClientRouter` seguem sem validação atual; a aprovação visual humana cobre apenas o hero desktop light em PT e EN.

O build executado gerou `/`, `/pt-br/`, `/en/`, `/pt-br/lilackeys/` e `/en/lilackeys/`; `git diff --check` passou. Na revisão 009.5 os sete arquivos de `assets-staging` estavam rastreados pelo Git e ausentes de `dist`; o estado posterior do autor é descrito na Missão 009.6.

## MISSÃO 009.6 | Evidências de histórico, assets e navegador

Consultei os registros Orca da Missão 009.4. O `task_f485102d6d3d` registra o handoff editorial atribuído ao perfil SCRIBE. O `task_9ad1f7e01719` registra a implementação atribuída ao perfil FORGE por delegação nativa do Codex, com `gpt-6-luna`/Low reportados. Portanto, a entrada anterior sobre SCRIBE descrevia o handoff editorial, enquanto o roadmap descrevia a implementação; ajustei o roadmap para separar as etapas. O registro de SCRIBE solicitava `gpt-6-luna`/Medium, mas não contém confirmação dos valores efetivos.

As deleções de sete arquivos de `assets-staging/tech-stack` já estavam staged pelo autor no início desta missão; não alterei o índice nem os arquivos. Os arquivos continuam fisicamente presentes, `git ls-files -- assets-staging` retorna vazio e `git check-ignore` aponta para `.gitignore:21`. O HEAD `f76482d` ainda contém os sete arquivos. Não encontrei referências de aplicação a `assets-staging`; o catálogo aponta para 13 arquivos em `public/images/tech-stack`, todos presentes na cópia existente em `dist`, sem diretório staging. Os paths e avisos públicos foram conferidos em `src/data/technologies.ts` e `public/asset-attributions.txt`. `docs/asset-credits.md` não foi editado; ainda descreve os arquivos staging como mantidos, então deve ser reavaliado antes de qualquer commit que confirme as deleções staged.

O registro Orca da Missão 009.4.1 (`task_61c98cc878bb`) relata Edge Headless com CDP e 44 combinações de viewport/idioma/tema, além de medidas de geometria, linhas, overflow e cor. O material acessível não inclui comando, executável efetivamente usado, caminho/permissão de perfil gravável, inicialização do servidor ou procedimento de inspeção. Um relatório anterior identificou Edge instalado em `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`, sem provar que essa foi a cópia usada na 009.4.1. Não iniciei navegador nesta missão porque não há perfil gravável autorizado documentado e não criei um. A reprodução desse teste segue pendente.

Executei `git diff --check`; passou com avisos de conversão LF/CRLF. Mantive as sete deleções staged, `.gitignore` e todas as outras alterações locais como estavam. Não executei build nem alterei aplicação, assets ou configurações.

### Revisão independente SENTINEL

Registrei o parecer **BLOCKED** para aceitação integral por cobertura incompleta. SENTINEL fez inspeção estática de `assets-staging`, dos 13 assets públicos e da cópia existente em `dist`, além do fallback CSS e de `Intl.NumberFormat` com `signDisplay: 'exceptZero'`. Não executou o build, não iniciou navegador e não releu os registros originais; portanto, não atribuo esses checks nem validação do Edge ao SENTINEL.

QA-005 e QA-006 não apresentaram evidência de regressão nessa inspeção, mas não foram revalidados integralmente. Nenhum novo defeito funcional foi confirmado. O worker de validação executou `npm run build`, gerou as cinco rotas e passou `git diff --check`; os resultados do build pertencem a esse worker.

Continuam pendentes Edge, zoom, interações, variante explícita `darkIcon`, listeners e demais validações; condições de uso de Cypress/OpenAI; favicon, `astro check` e métricas. Preservei as sete deleções staged, `.gitignore` e as outras alterações locais. Registrei que o parecer bloqueia aceitação integral até a cobertura pendente ser resolvida.

## MISSÃO 009.6.1 | Implementação inicial da troca de idioma

Implementei a primeira lógica de preservação de fragmentos durante a troca de idioma em Layout.astro. A lógica considerava a visibilidade do alvo; quando um fragmento válido ficava fora da viewport, removia o fragmento do destino e chamava replaceState na entrada atual antes da navegação. Não há registro de testes manuais de voltar e avançar com hash e query, nova aba, foco ou tema nesta implementação.

## MISSÃO 009.7 | Revisão inicial da troca de idioma

Registrei a reprovação inicial do SENTINEL sobre a implementação 009.6.1. O achado MEDIUM em Layout.astro:118-131 aponta que remover fragmentos válidos fora da viewport via replaceState altera a entrada atual de histórico antes da troca. O risco MEDIUM adicional em Layout.astro:109-145 cobre Ctrl ou Cmd + clique e clique cancelado. Não registro esses dois fluxos como falhas reproduzidas, pois não foram testados manualmente.

O autor relata 14 verificações humanas e um vídeo. A evidência cobre somente o hero desktop em Light Mode em PT e EN, com troca de idioma sem salto. Não amplio a aprovação para outros tamanhos, temas, páginas, controles ou estados de histórico.

FORGE relatou teste headless e uma aproximação de 640 pixels CSS com DPR 2, que não é zoom real de 200 por cento. A tentativa com ponteiro falhou com InvalidStateError porque o documento estava oculto. A hipótese sobre hash anterior não foi confirmada. Não atribuo sucesso a esses testes.

Preservo o histórico operacional do Orca: a execução ctx_42651baa9740 terminou como failed settled, liveness exited e terminal released. Para evitar duplicação, uma revisão nativa repetida foi interrompida. O perfil gpt-6.1-terra/Medium foi confirmado, sem achados adicionais nessa execução. Esse resultado operacional não altera a reprovação funcional inicial do SENTINEL.

## MISSÃO 009.7.1 | Correção e revisão focalizada subsequente

Na rodada de correção, FORGE com gpt-6.1-terra/Medium alterou Layout.astro para preservar fragmentos quando há um ID ou uma âncora correspondente, sem decidir pela visibilidade do alvo. A alteração deixou de chamar replaceState na entrada atual antes da troca de idioma.

FORGE reportou npm run build e git diff --check e git diff --cached --check aprovados. No Edge, FORGE reportou casos PT e EN com fragmento válido fora da viewport, fragmento inexistente, Ctrl e clique do meio, query e cancelamento. Esta rodada não cobriu voltar e avançar, Cmd no macOS, Alt-download, tema claro, páginas de case ou CTA.

SENTINEL revisou a correção na rodada 1/2 e emitiu APPROVED WITH NOTES, sem defeito confirmado. Registrou risco baixo para fragmentos especiais ou de texto e estado residual se a navegação falhar. Os testes relatados por FORGE ainda não foram validados independentemente por SENTINEL, portanto não descrevo cobertura completa nem aceitação humana ampla.

## MISSÃO 010 | Timeline profissional e acadêmica

Antes da missão, o autor informa que o ciclo 009 foi consolidado em seis commits. Confirmei a identidade inicial do projeto em `main`, HEAD `7283986e19686beb520e93c0361da50a17d1b592`, sincronizada com `origin/main` e sem alterações locais. O autor relata build de 3,03 s e cinco rotas; FORGE também reportou `npm run build` e checks concluídos com as cinco rotas. Esses relatos são evidências distintas, não foram repetidos por SENTINEL.

FORGE foi delegado nativamente com `gpt-6.1-terra` e esforço `medium`. A implementação tocou `src/components/JourneyTimeline.astro`, `src/data/journey.ts` e `src/layouts/Home.astro`: criou a seção bilíngue Minha trajetória / My journey entre Selected Projects e Agentic AI Lab e adicionou dados tipados. Mantive os títulos do Hero e atualizei o parágrafo para `Trabalho com suporte técnico e sou formado em Análise e Desenvolvimento de Sistemas. Aqui compartilho meus projetos, experimentos e o que aprendo ao longo do caminho.` / `I work in technical support and hold a degree in Systems Analysis and Development. Here, I share my projects, experiments, and what I learn along the way.` A timeline registra o trabalho atual na Eduzz como Analista de Suporte N1, com suporte técnico, incidentes, investigação de falhas, resolução de problemas e melhoria contínua, sem inventar data de início.

O destaque descreve a liderança do lado operacional de uma troca de titularidade e a concepção e prototipagem de uma solução com apoio de IA, considerando experiência do cliente, regras fiscais e financeiras, segurança, robustez e agilidade. Registrei o feedback positivo e a aceitação pela equipe de tecnologia sem alegar entrada em produção ou resultados mensurados nem expor detalhes internos. A formação aparece como Análise e Desenvolvimento de Sistemas, concluída em junho de 2026, no Centro Universitário União das Américas Descomplica; EN usa Systems Analysis and Development e preserva o mesmo nome institucional. O item de aprendizado contínuo cobre prática e interesse em software, qualidade, automação e infraestrutura, sem afirmar experiência comprovada.

FORGE reportou `git diff --check` e `git diff --cached --check` aprovados, além do build com `/`, `/pt-br/`, `/en/`, `/pt-br/lilackeys/` e `/en/lilackeys/`. Em Edge headless, FORGE relatou verificações a 390 e 1440 px, PT/EN, temas claro/escuro, `prefers-reduced-motion`, overflow e ativação por Enter nos dois sentidos para troca de idioma a partir da seção, preservando query, foco e posição. Não foram feitos teste sequencial completo por Tab nem inspeção visual manual.

SENTINEL foi solicitado nativamente com `gpt-6.1-terra`/`low`; os valores efetivos não foram expostos. O parecer **APPROVED WITH NOTES** se limita à revisão estática independente e não confirmou defeitos. Build e testes Edge são evidências reportadas por FORGE, não reexecutadas por SENTINEL. O parecer não equivale a aprovação humana.

## MISSÃO 010.1 | External Links Behavior

FORGE foi delegado nativamente com `gpt-6-luna`/`low` e acrescentou `target="_blank"` e `rel="noopener noreferrer"` aos anchors externos em `Layout.astro`, `Home.astro` e `Case.astro`, mantendo os `href`. Navegação interna, âncoras, seletor de idioma, `mailto`, `tel` e downloads não foram alterados. Não havia link para LinkedIn; as URLs de `public/asset-attributions.txt` são texto simples, não âncoras.

FORGE reportou `npm run build` e `git diff --check` aprovados. A inspeção do HTML gerado encontrou 50 âncoras externas nas cinco rotas com os atributos esperados. Em Edge headless, um link externo abriu uma nova página e manteve a página original; um CTA interno permaneceu na página atual. Esse caso único não demonstra o comportamento de todos os links externos. Inspeção visual humana e revisão independente permanecem pendentes.

## MISSÃO 010.3 | Favicon

Confirmei `D:\www\portfolio`, branch `feat/portfolio-favicon`, HEAD `a077542c757697ece7117dc30be17caa6df8fca7` e índice sem alterações staged. O estado local já continha a alteração anterior em `src/data/journey.ts` e o `public/favicon.png` fornecido pelo autor; ambos foram preservados. A delegação nativa ao FORGE foi solicitada com `gpt-6-luna` e esforço `low`; o runtime efetivo do especialista não foi exposto para confirmação independente.

Durante a implementação, FORGE colapsou `src/layouts/Layout.astro` em uma linha. A causa exata não foi confirmada. PULSE comparou o arquivo com o checkpoint: excluindo os dois links de favicon e as quebras de linha, o restante correspondia ao conteúdo de `a077542`. Uma tentativa de recuperação foi rejeitada inicialmente pela revisão automática por risco de descartar alterações locais. Depois de aprovação normal, FORGE preservou a cópia pré-recuperação, SHA-256 `EBCB17C2F07341BAD2B549DB0796449D3B6B984C4B52E26E3B34A0DF263EC474`, e recuperou a formatação. O diff final de `Layout.astro` contém somente dois links, para `favicon.ico` e `apple-touch-icon.png`; `src/pages/index.astro` também referencia os ícones porque a rota raiz não usa esse layout.

FORGE reportou um novo `npm run build` aprovado com cinco rotas. Os cinco HTMLs gerados contêm ambos os links; os três assets presentes em `dist` correspondem aos de `public`. A verificação HTTP local retornou 200 para `/`, `/favicon.ico` e `/apple-touch-icon.png`; `git diff --check` e `git diff --cached --check` passaram, com índice vazio. Não refiz o build nesta etapa documental. A inspeção final em navegador da legibilidade em 16, 32 e 48 px e a revisão independente continuam pendentes. O autor informa que o site está hospedado em https://gufvr.vercel.app/; não confirmei que esta missão foi publicada nesse endereço.

Depois, o autor relatou que o favicon não aparecia no Edge e que adicionar manualmente no DevTools `<link rel=icon type=image/png href=/favicon.png?v=2>` o fez aparecer. Não confirmei a causa. FORGE acrescentou o link PNG entre os links de `favicon.ico` e `apple-touch-icon.png` em `Layout.astro`; como a rota raiz usa um head independente, incluiu a mesma sequência em `src/pages/index.astro`. FORGE reportou um novo build aprovado com cinco rotas, os três assets em `dist` e `git diff --check` aprovado. Também conferi que os cinco HTMLs em `dist` contêm os três links na ordem ICO, PNG com `?v=2`, Apple touch icon. A verificação manual de aparição no Edge após essa alteração, a inspeção visual de tamanhos 16/32/48 px e a revisão independente seguem pendentes.

No acompanhamento, FORGE verificou que o ICO anterior tinha quatro payloads PNG RGB sem alfa em 16, 32, 48 e 64 px. O PNG de origem é 1254×1254 com alfa (mínimo 0, máximo 255); o Apple touch icon de 180×180 é opaco. FORGE regenerou somente `public/favicon.ico` a partir do PNG original, com payloads PNG RGBA em 16, 32 e 48 px e pixels transparentes nas três imagens (149, 684 e 1659, respectivamente). Os hashes do PNG original e do Apple touch icon permaneceram inalterados.

FORGE atualizou as referências em `Layout.astro` e no head independente de `index.astro`: ICO `?v=3`, PNG `?v=3` e Apple touch icon, nessa ordem. FORGE reportou build aprovado em 1,80 s com cinco rotas, os três links nessa ordem nos cinco HTMLs de `dist`, assets de `dist` idênticos aos de `public` e `git diff --check` e `git diff --cached --check` aprovados. Minha verificação confirmou os cinco HTMLs e a ordem. Uma composição de imagem em fundos claro e escuro mostrou baixo contraste do GF branco no fundo claro e melhor leitura no escuro; não fiz teste no Edge. Nem a observação anterior do autor nem essa composição confirmam a causa da ausência do ícone no navegador. A verificação manual no Edge, a inspeção no navegador em 16/32/48 px, a revisão independente e a validação pré-release permanecem pendentes. O modelo/esforço FORGE foram solicitados como `gpt-6-luna`/`low`; os valores efetivos não foram expostos independentemente.

## MISSÃO 010.4 | SEO pré-release

Registrei a implementação SEO pré-release: metadados para compartilhamento, `robots.txt` e sitemap estático. SENTINEL verificou independentemente o build de cinco páginas, com duração registrada de 1,98 s, e emitiu **APPROVED WITH NOTES**. A revisão não incluiu navegador nem auditor dedicado de acessibilidade ou desempenho; a imagem social própria continua pendente e o sitemap estático requer manutenção quando as rotas mudarem. Não trato o parecer como aprovação humana.

O autor relatou um incidente ao mudar para `main`: o Windows bloqueou `public/favicon.png`; `pwsh.exe` PID 9672 foi identificado e encerrado pelo autor, que fez backup temporário. Segundo o relato, o fast-forward foi concluído e o HEAD ficou sincronizado em `d2a7413`; nenhum commit foi perdido e não houve mudança em produção. A origem do lock permanece desconhecida. Registro esses fatos como relato do autor, não como reprodução ou evidência própria do incidente.

## MISSÃO 010.4.1 | Imagem social

O autor forneceu uma imagem social gerada com apoio de IA e aprovada por ele. A imagem foi redimensionada para 1200 × 630 px (492677 bytes) e os metadados sociais foram incluídos. O build local gerou cinco rotas e os metadados foram verificados; SENTINEL emitiu **APPROVED WITH NOTES**. A publicação em produção e a inspeção visual independente permanecem pendentes; o parecer não equivale a aprovação humana.

## MISSÃO 010.4.2 | Validação local pré-release

Na migração de Orca para Codex Desktop, registrei as decisões CED-001 e CED-002, com parecer **APPROVED WITH NOTES**. As delegações nativas a SENTINEL e FORGE foram bem-sucedidas e o Git foi preservado. Os modelos e esforços efetivos não foram expostos. A aplicação dos arquivos TOML e dos hooks não foi comprovada; Orca permanece como alternativa de contingência. O histórico anterior de Orca foi preservado.

O build Astro passou com cinco páginas em 4,21 s. SENTINEL verificou HTTP 200 nas cinco rotas, ausência de overflow no Edge a 320 e 1440 px e, nas quatro páginas localizadas, um único `main` e `h1`, textos alternativos e nomes de botões presentes. Os quatro primeiros passos de Tab alcançaram marca, Projetos, Experiência e Contato com contorno sólido. Com movimento reduzido, a rolagem usou `auto`.

A automação CDP em perfil temporário observou a persistência do tema de claro para escuro e a troca de `/pt-br/` para `/en/` com posição de rolagem 687 → 687 e tema escuro mantido. Foram observados os eventos `ClientRouter` `before-preparation`, `after-swap` e `page-load`; o link para `/en/lilackeys/` funcionou. Os links externos tinham `target="_blank"` e `rel="noopener noreferrer"`.

Os recursos locais `og-image.png` (492677 bytes), sitemap, robots e favicons responderam HTTP 200. Os logs observados continham apenas um aviso do Edge sobre imagens com carregamento tardio, sem exceções ou falhas de rede observadas.

SENTINEL revisou o relato de navegação e não reproduziu os cliques sob a restrição de leitura. O parecer parcial foi **APPROVED WITH NOTES** para a validação local, sem achados bloqueantes confirmados. Nenhum defeito concreto foi confirmado e FORGE não foi acionado para correção. O aceite humano permanece pendente.

Lighthouse não foi localizado. LCP, CLS e TBT não foram medidos. Permanecem pendentes a auditoria integral de contraste, o uso de leitor de tela, a inspeção visual ampla, os links externos reais e a prévia remota. A ferramenta web falhou inicialmente, mas a consulta HTTP pública autorizada posterior a `https://gufvr.vercel.app/` retornou 200 na raiz e nas quatro rotas localizadas. Em produção, `/og-image.png`, `/robots.txt` e `/sitemap.xml` retornaram 404. O resultado é compatível com uma branch ainda não integrada, sem comprovar essa causa. A busca no GitHub por SEO e `pre-release-seo` não encontrou resultados. O GET público sem autenticação a `api.github.com/repos/gufvr/portfolio/pulls/2` retornou 404, resposta que não distingue ausência de PR de falta de acesso. O estado do PR #2 segue não confirmado. Os resultados locais e da prévia local não comprovam publicação dessas mudanças em produção.

`git ls-remote` confirmou as referências remotas da feature em `7c67f25` e de `main` em `d2a7413`, sem fetch. SENTINEL conferiu em `dist` que as quatro páginas localizadas contêm title, description, canonical próprio, hreflang recíproco e x-default, OG/Twitter e três favicons. O sitemap contém quatro URLs e o robots aponta para ele. A raiz redireciona e inclui canonical PT, title e imagem social, sem description, hreflang ou títulos e descrições OG/Twitter. Pelo propósito de redirecionamento, SENTINEL classificou a observação como **Informational/Low**, sem defeito confirmado.

SENTINEL calculou o contraste estático WCAG das cores sólidas CSS `text`, `muted` e `accent` contra `bg` e `surface`. As 12 combinações superaram 4,5:1. Os mínimos foram 5,966:1 no tema claro (`muted`/`bg`) e 6,913:1 no escuro (`muted`/`surface`). O cálculo não cobre opacidade, imagens, estados ou renderização.

Na análise estática de desempenho, SENTINEL registrou CSS de 12.066 B, JavaScript do ClientRouter de 17.324 B, HTML das homes PT/EN de 44.559/44.211 B e dos cases de 22.647/22.336 B. O PNG de métricas tem 1.705.746 B e usa carregamento tardio; o favicon PNG tem 460.231 B. A imagem OG de 492.677 B aparece somente nos metadados sociais. São bytes brutos, sem compressão. A folha de estilos e os scripts clássicos inline são potencialmente bloqueantes; o módulo é diferido. Não houve medição real de bloqueio ou LCP.

Para medir manualmente quando Lighthouse estiver disponível, abro a prévia publicada ou executo `npm run preview` após o build e acesso a URL local informada. No Chrome ou Edge, abro DevTools → Lighthouse e executo as auditorias Mobile e Desktop em perfil sem extensões. Registro versão do navegador e do Lighthouse, ambiente, URL, LCP, CLS, TBT e relatório. Repito as execuções para observar variabilidade. Esses resultados são de laboratório; dados reais do CrUX dependem de disponibilidade e devem ser registrados separadamente. O procedimento permanece pendente e não foi executado nesta missão. Não exige instalação de dependências.

### Aceite humano subsequente no localhost

Depois do registro acima, o autor confirmou o aceite integral da versão local no localhost, incluindo o sistema visual documentado em `DESIGN_SYSTEM.md`, a navegação ClientRouter e a transição compartilhada entre a página inicial e o estudo de caso do LilacKeys, além dos refinamentos de apresentação do projeto e das métricas. O estado anterior “aceite humano pendente” descreve a etapa inicial e foi superado por esse aceite posterior. Trata-se de validação humana relatada pelo autor; SENTINEL revisou evidências sob modo somente leitura e não repetiu cliques nem a inspeção visual integral no navegador.

O diff local observado nesta etapa corresponde aos refinamentos de métricas, composição responsiva e compartilhamento das transições nomeadas `lilackeys-surface`, `lilackeys-title` e `lilackeys-image`. Esses ajustes seguem no worktree sem commit e não fazem parte do baseline publicado `v1.0.0`.

## MISSÃO 010.4.3 | Validação do Preview

Segundo o autor, o Preview do commit `ee3146f` ficou Ready em 6 s. `git ls-remote` confirmou a feature em `ee3146f` e `main` em `d2a7413`. O diff `7c67f25..ee3146f` contém apenas README e os dois documentos, sem alterações de código ou assets. A evidência anterior de build com cinco rotas permanece válida para o código daquele checkpoint.

O autor reportou Lighthouse 13.6.0 Mobile no Preview, com Moto G Power e Slow 4G. Na segunda execução, informou Performance 95, Accessibility 100, Best Practices 100, SEO 69 e Agentic Browsing 2/2. FCP e LCP foram 1,0 s, TBT 260 ms, CLS 0 e Speed Index 1,0 s. A primeira execução teve Performance 78 e TBT 1010 ms. Na segunda, apenas Bitwarden foi informado. O Lighthouse relatou interferência de extensões, sem comprovar causalidade exclusiva para a variação.

Em 28/12/2026, o autor forneceu resultados Desktop do Preview `ee3146f`, com Lighthouse 13.6.0, Chromium 159.0.0.0, Navigation e throttling personalizado. Na sessão normal, Performance, Accessibility e Best Practices foram 100, SEO 69 e Agentic Browsing 2/2. FCP e LCP foram 0,3 s, TBT 80 ms, CLS 0, Speed Index 0,5 s e houve 2 tarefas longas. Na sessão anônima, as pontuações foram 100/100/100/69 e Agentic Browsing 2/2. FCP e LCP foram 0,3 s, TBT 0 ms, CLS 0, Speed Index 0,4 s e houve 1 tarefa longa.

São dados de laboratório fornecidos pelo autor, sem reprodução independente. A auditoria Mobile anterior não é diretamente equivalente. As diferenças observadas não podem ser atribuídas exclusivamente a extensões ou ao código.

O SEO 69 foi atribuído ao `noindex` do Preview. A indexabilidade oficial deve ser verificada após a integração e publicação. O campo de aceite visual do Preview permanece sem resposta. A aprovação anterior da imagem social não cobre a aparência do Preview. O único critério obrigatório ainda pendente é o aceite visual explícito. O parecer permanece **BLOCKED** até esse aceite. As missões 011 e 012 continuam propostas pós-release, e as verificações pós-integração permanecem futuras.

### Resolução do parecer da 010.4.3

O autor confirmou explicitamente a inspeção visual e funcional do Preview `ee3146f`, a conferência do checklist e a ausência de problemas impeditivos no escopo. Concedeu o aceite. O bloqueio histórico acima fica preservado como registro da avaliação anterior.

O parecer atual é **APPROVED** para o escopo do Preview. A evidência de build com cinco rotas e validação funcional local da 010.4.2 permanece aplicável, pois não houve alteração funcional desde então. Os resultados Lighthouse Mobile e Desktop são evidências de laboratório fornecidas pelo autor, sem reprodução independente. O aceite resolve a pendência visual e funcional registrada, sem ampliar a cobertura dos testes anteriores.

A indexabilidade oficial e as verificações de produção ficam para após integração e publicação. Otimizações e verificações futuras não impedem o aceite deste escopo. As missões 011 e 012 permanecem propostas pós-release, sem início de implementação.

## Release v1.0.0 | Production Sign-off

Segundo o autor, o PR #2 foi integrado e o deploy de produção do commit `58acc5d` ficou Ready em 6 s. O build gerou cinco páginas em 5,26 s. O Production Acceptance registrou 17/17, sem impedimentos visuais ou funcionais no escopo conferido. A consulta `git ls-remote --heads` executada por ATLAS nesta etapa mostrou somente `main` em `58acc5d`, após a remoção remota da feature.

Em 28/12/2026, o autor forneceu resultados de laboratório do Lighthouse 13.6.0, Chromium 159, em aba anônima, para https://gufvr.vercel.app/pt-br/. Desktop registrou Performance 100, Accessibility 100, Best Practices 100, SEO 100 e Agentic Browsing 2/2. FCP e LCP foram 0,3 s, TBT 40 ms, CLS 0 e Speed Index 0,4 s. Mobile registrou 94, 100, 100, 100 e 2/2, respectivamente, com FCP e LCP de 1,1 s, TBT 300 ms, CLS 0 e Speed Index 1,1 s. Houve aviso sobre extensões, sem causalidade estabelecida. SEO 100 não garante indexação e Accessibility 100 não certifica conformidade WCAG. Esses números são a baseline de laboratório informada para a release; não foram reproduzidos independentemente nesta etapa.

No LinkedIn Post Inspector, o autor observou a imagem recuperada, o título `Portfólio | Gustavo Favero` e o domínio reconhecido. O aviso editorial sobre a descrição de 100 caracteres não foi impeditivo.

No momento deste sign-off, o parecer de prontidão era **APPROVED** para o escopo validado. O autor reportou que a release v1.0.0 foi publicada em 28/12/2026. A API pública do GitHub confirma a release `v1.0.0` como publicada em `2026-12-29T01:42:26Z` (28/12/2026 22:42:26 BRT); a tag local `v1.0.0` resolve ao commit `aa624e5`. O Production Acceptance **17/17**, o deploy Ready em 6 s, o build de cinco páginas em 5,26 s e os resultados Lighthouse acima permanecem evidências informadas pelo autor, não reproduzidas nesta etapa documental. O ciclo pré-release está concluído; as propostas 011 e 012 permanecem pós-release, sem início de implementação. A v1.1.0 continua apenas proposta.

Na consulta remota de 30/12/2026, a API do GitHub confirmou `main` em `d36f190`, merge do PR #3 (`docs/simplify-readme`) sobre `aa624e5`. O PR #3 está fechado e integrado. Localmente, esta sessão permaneceu em `docs/simplify-readme`/`959ba98`; `main` e a tag local `v1.0.0` estavam em `aa624e5`, com a branch local `main` dois commits atrás de `origin/main`. Não fiz fetch nem atualizei refs locais; a confirmação de `main` remoto veio do recurso GitHub, sem substituir o estado local.

### Notas da release proposta

O portfólio estático reúne versões PT-BR e EN, temas claro e escuro, navegação com suporte a movimento reduzido, projetos com destaque para LilacKeys, catálogo de tecnologias, trajetória profissional e acadêmica e Agentic AI Lab. Inclui links externos em nova guia, favicons e metadados sociais, sitemap e robots. Os limites históricos de testes e pareceres BLOCKED e APPROVED permanecem registrados nas missões anteriores.

## MISSÃO 010.5 | Motion Foundations

No checkpoint local `feat/motion-foundations` / `7bc45c0`, as fases A e B cobriram a fundação e o refinamento de motion. O autor relatou aceite humano do resultado. SENTINEL examinou estaticamente o diff e emitiu **APPROVED WITH NOTES**. Também foi relatado build com cinco rotas; não o reexecutei nesta etapa documental. Não houve inspeção de browser nem teste da presença ou ausência de WAAPI, portanto as conclusões de fallback e concorrência abaixo são leitura estática, não validação dinâmica.

Os três refinamentos registrados são:

1. Transições gerais de controles, foco e estados hover/active foram limitadas a `prefers-reduced-motion: no-preference`; regras de `reduce` removem transições e transformação ativa. Page transitions e lightbox também só animam com movimento permitido.
2. `ShowcaseDisclosure` conserva o comportamento nativo de `<details>/<summary>` e aprimora a abertura com WAAPI somente quando `animate`, `getAnimations` e `no-preference` estão disponíveis. O caminho sem esses recursos permanece sem animação e usa o estado nativo.
3. A sequência de abertura/fechamento do showcase invalida a geração anterior, cancela animações correntes e limpa estilos temporários no assentamento. O disclosure de métricas usa a transição CSS de `details::details-content` apenas sob `@supports` e movimento permitido, preservando o comportamento nativo como fallback.

A leitura de `src/styles/global.css` confirmou que os valores-base dos tokens de motion no HEAD e no worktree são iguais: `--page-fade-out: 250ms`, `--page-fade-in: 450ms`, `--page-blur: 6px`, `--page-shift: 8px`, `--page-easing: cubic-bezier(0.22,1,0.36,1)`, `--micro-duration: 300ms`, `--micro-easing: cubic-bezier(0.22,1,0.36,1)`, `--lightbox-open: 400ms`, `--lightbox-close: 300ms` e `--lightbox-ease: cubic-bezier(.22,1,.36,1)`. ShowcaseDisclosure usa 400 ms e `cubic-bezier(.22,1,.36,1)` diretamente em WAAPI; o chevron do showcase e o de métricas usam 400 ms com `--micro-easing`. Os keyframes do backdrop da lightbox usam `ease`.

O pedido de modelo/esforço foi `gpt-6-luna` / `Medium`; o runtime efetivo informado para esta etapa é `gpt-6-luna` / `Low`. Phase C segue como próxima fase proposta, sem início de implementação. As missões 011 e 012 continuam no backlog e a v1.1.0 segue proposta, não publicada.

No início desta etapa documental, o worktree já continha alterações locais em `src/components/ImageLightbox.astro`, `src/components/LilacMetrics.astro`, `src/components/ShowcaseDisclosure.astro` e `src/styles/global.css`; foram preservadas e não modificadas por esta tarefa. As alterações desta etapa limitam-se a `DESIGN_SYSTEM.md`, `docs/roadmap.md` e este log.

### Phase C | Advanced motion and scroll interactions

No estado observado em `feat/motion-foundations`, HEAD `b9005cc`, há alterações em `src/layouts/Layout.astro`, `src/styles/global.css` e o novo `src/scripts/section-reveal.ts`. O autor relata aceite em localhost dos seis critérios desta fase; não recebi uma enumeração dos critérios e não os trato como validação independente. A leitura estática desta etapa conferiu os seletores, estados, stagger e limpeza de ciclo de página. Não executei browser, não reproduzi os seis critérios e não confirmei suporte real a IntersectionObserver. Não há resultado de build específico de Phase C nesta etapa documental.

O script é importado pelo `Layout.astro`. Na `main`, alvos são as seções de primeiro nível exceto `#projects`; dentro de `#journey`, cada `.timeline-entry`; dentro de `#tech-stack`, cada `.tech-group`. Nas demais seções, são os filhos diretos `.row` quando existirem; se não houver rows, a própria seção. O CSS reage aos estados `data-section-reveal="pending"`, `visible` e `immediate`: o estado pending usa opacidade `.38` e `translateY(10px)`, visible usa opacidade 1 e posição zero, e immediate usa apresentação normal sem transição.

O stagger aplica `--section-reveal-delay` em incrementos de 70 ms e limita o índice a 3, portanto os valores são 0, 70, 140 e no máximo 210 ms. A duração vem de `--micro-duration: 300ms` e o easing de `--micro-easing: cubic-bezier(0.22,1,0.36,1)`. O maior atraso somado à duração permite até 510 ms entre a mudança para visible e o fim da transição do alvo mais atrasado. O alvo que recebe foco passa a immediate, retirando atraso e transição.

A inicialização exige `window.matchMedia('(prefers-reduced-motion: no-preference)')` correspondente e `IntersectionObserver`. Sem JavaScript executado, sem `matchMedia`, sem IntersectionObserver ou com preferência por movimento reduzido, os atributos não são adicionados e o conteúdo fica visível sem reveal animado. Em `astro:before-swap`, a limpeza desconecta o observer, remove o listener de foco, apaga os atributos e a propriedade de delay e solta as referências aos alvos. `astro:page-load` inicia a página seguinte; a inicialização também cobre o carregamento inicial. Uma mudança para movimento reduzido limpa a página; o retorno para `no-preference` sem navegação não reinicia o observer até o próximo `astro:page-load`.

O registro dos seis critérios aceitos é relato do autor. A validação desta etapa foi somente leitura estática; browser e comportamento real sob ausência das APIs permanecem não verificados. O pedido de modelo para a implementação de Phase C não veio especificado nas evidências recebidas; o runtime efetivo desta etapa SCRIBE é `gpt-6-luna` / `Low`. Phase D não foi iniciada. O backlog 011/012 permanece preservado, e v1.1.0 continua não publicada.

## Back-to-top navigation

No estado observado em `feat/motion-foundations`, HEAD `dc63265`, o controle novo `src/components/BackToTop.astro` foi ligado pelo `src/layouts/Layout.astro`, junto com um `id="page-top"` na marca. Home e Case usam esse layout nas versões PT-BR e EN, totalizando quatro rotas localizadas; a raiz é um redirect e não inclui o componente. O componente apresenta um link com `href="#page-top"`, rótulo “Voltar ao topo” ou “Back to top”, e SVG marcado `aria-hidden`.

Em `src/styles/global.css`, o controle é fixo a `20px + safe-area-inset-right/bottom`, z-index 10, dimensões 44 × 44 px, borda de 1 px, raio 999 px, `--line`, `--surface` e `--text`; o SVG mede 22 × 22 px. O limiar de visibilidade é `window.scrollY >= 400`, e foco mantém o link visível. Hover usa `--accent`; active reduz a escala a `.96`. Com `prefers-reduced-motion: no-preference`, opacity, transform, color, background e border transitam por `--micro-duration: 300ms` e `--micro-easing: cubic-bezier(0.22,1,0.36,1)`. Em `reduce`, transições e escala active são removidas; o contorno de foco de 2 px, `--accent`, offset de 4 px permanece.

O handler só intercepta clique não prevenido, do botão primário, sem Ctrl/Meta/Shift/Alt, cujo alvo pertence ao link. Se a preferência é reduzir movimento, `matchMedia` não existe ou a página já está no topo, usa scroll instantâneo; nos demais casos usa scroll suave. Com o link focado e suporte a `scrollend`, aguarda o fim do scroll e então move o foco para o primeiro `main h1`. Se esse heading ainda não tiver tabindex, adiciona `-1` temporariamente e remove no blur. Sem `scrollend`, não agenda a transferência depois do scroll suave. Sem JavaScript, a classe de aprimoramento não é aplicada: o link continua visível e a âncora nativa continua disponível.

Visibilidade é atualizada em scroll passivo, focusin/focusout, resize e `astro:page-load`. Antes de troca do `ClientRouter`, a espera por `scrollend` é removida. Teclado, wheel, touch, pointerdown fora do controle e a mudança de preferência para `reduce` também interrompem e limpam o estado pendente; no último caso, o scroll restante é imediato. Os filtros de evento e o retorno/temporização do foco foram inspecionados estaticamente, sem reproduzir combinações especializadas em browser.

Conforme o registro fornecido para esta etapa, SENTINEL emitiu **APPROVED** para revisão estática. O build com cinco rotas foi relatado, não executado por SCRIBE nesta etapa. O autor confirmou funcionamento geral em localhost; isso não comprova os cenários especializados de scroll, eventos, foco, leitor de tela ou movimento reduzido. A Hero permaneceu inalterada. Spotlight não foi implementado nem rejeitado e continua sem decisão de escopo. Não houve inclusão de dependências.

O modelo solicitado para a implementação não consta no handoff recebido; o runtime efetivo desta etapa SCRIBE é `gpt-6-luna` / `Low`. As missões 011 e 012 permanecem no backlog; v1.1.0 não foi publicada.
