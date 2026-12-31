# Sistema de design

O portfólio usa uma direção de minimalismo técnico: hierarquia tipográfica clara, superfícies discretas, linhas finas e acento lilás. Conteúdo e evidências têm prioridade sobre efeitos decorativos.

## Fundamentos

Os tokens em `src/styles/global.css` definem cores semânticas para fundo, superfície, texto, texto secundário, acento e divisórias em temas escuro e claro, além de tipografia, espaçamento, raio e movimento. Ao alterar cores, confira contraste de texto, controles e estados de foco nos dois temas. A família atual usa Inter quando disponível e fontes de sistema como alternativa; não depende de uma fonte remota.

## Componentes e composição

Use os componentes existentes para tecnologias, métricas, imagens de tema, apresentação expansível e linha do tempo. A página inicial apresenta projetos em destaque e listas legíveis; o estudo de caso mantém hierarquia de títulos e capturas reais. Preserve rótulos PT-BR e EN equivalentes, conteúdo verificável, créditos e links do portfólio anterior.

## Interação e acessibilidade

Links e botões mantêm foco visível. A navegação usa `ClientRouter`; título, superfície e imagem de LilacKeys associam as páginas inicial e de estudo de caso com `transition:name`. A apresentação da imagem começa recolhida e pode ser aberta; enquanto estiver recolhida não há imagem visível para associar na saída. O conteúdo e os links continuam utilizáveis sem animação ou suporte à API de transições. Respeite `prefers-reduced-motion` também em interações personalizadas, sem depender de movimento para comunicar estado.

## Verificação

Após mudanças visuais, execute `npm run build` e confira as cinco rotas, metadados, links e imagens. Inspecione PT-BR e EN, temas claro e escuro, tamanhos móvel e desktop, zoom de 200%, teclado, foco, movimento reduzido, troca de idioma, histórico e retorno do estudo de caso. Valide o resultado visual com o autor; uma geração estática bem-sucedida não substitui testes de navegador.

## Princípios: Engineering Minimalism e Technical Editorial

- Engineering Minimalism: use estrutura e detalhe para explicar conteúdo e comportamento. Reduza ornamento, superfícies redundantes e movimento sem função; mantenha área livre e limites de leitura claros.
- Technical Editorial: use títulos fortes, metadados discretos, alinhamento consistente e texto corrido legível para apresentar projetos como estudos de caso. A grade de fundo é um detalhe de baixa intensidade, restrito ao hero.
- Use o lilás como acento semântico para links, ênfase e foco. Contraste e estado não podem depender só da cor.
- Trate essas descrições como princípios de projeto. Os valores abaixo descrevem o CSS atual e não são metas de desempenho ou certificação.

## Referências de implementação

Não há um site externo declarado como fonte visual. As referências verificáveis do sistema são os arquivos do próprio projeto:

- `src/styles/global.css`: tokens, tipografia, layout, temas, foco, grid, movimento e regras de movimento reduzido.
- `src/layouts/Layout.astro`: estrutura global, tema, idioma, ClientRouter e metadados.
- `src/layouts/Home.astro` e `src/layouts/Case.astro`: composição da home e do estudo de caso; transições compartilhadas do LilacKeys.
- `src/components/ShowcaseDisclosure.astro`: apresentação expansível com elemento nativo `details`, aprimoramento opcional por WAAPI e fallback nativo sem animação.
- `src/components/LilacMetrics.astro`, `ThemeImage.astro`, `ImageLightbox.astro`, `BackToTop.astro`, `JourneyTimeline.astro` e `TechnologyBadge.astro`: componentes de conteúdo e apresentação.
- `docs/development-log.md`: evidências históricas, baselines, autoria e limites dos checks. Relatos Lighthouse não substituem medições reproduzidas.

## Tokens e medidas implementadas

Os valores efetivos de cor são os últimos declarados em `global.css`:

| Token | Escuro | Claro |
| --- | --- | --- |
| `--bg` | `#09090b` | `#fafafa` |
| `--surface` | `#111113` | `#fff` |
| `--text` | `#fafafa` | `#18181b` |
| `--muted` | `#a1a1aa` | `#52525b` |
| `--line` | `#27272a` | `#e4e4e7` |
| `--accent` | `#c4b5fd` | `#6d28d9` |
| `--grid-line` | `rgba(196,181,253,.045)` | `rgba(109,40,217,.04)` |

Outras medidas atuais:

- `--space-section`: `clamp(48px,5vw,72px)`; `--radius-card`: `10px`.
- `--type-hero`: `clamp(2.35rem,5.4vw,5rem)`; `--type-h2`: `clamp(1.7rem,3.1vw,2.625rem)`; `--type-h3`: `clamp(1.125rem,1.8vw,1.5rem)`; `--type-meta`: `.8rem`. Alguns seletores também têm valores diretos; confira o uso real antes de alterar uma escala.
- Texto usa `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`; não há dependência de fonte remota. Labels usam fonte monoespaçada, caixa alta e espaçamento entre letras.
- O conteúdo global usa `width: min(1120px, calc(100% - 40px))`. O hero recebe grade CSS de 64 px.
- O destaque do LilacKeys usa duas colunas `minmax(0,1fr)` acima de 650 px, uma coluna até 650 px e gap `clamp(24px,4vw,48px)`. O grid de distribuição usa colunas automáticas com mínimo de 180 px.

## Motion e fallback

- `ClientRouter` coordena a troca de páginas. Home e case compartilham `lilackeys-surface`, `lilackeys-title` e `lilackeys-image` por `transition:name`.
- Os tokens de página em `global.css` são `--page-fade-out: 250ms`, `--page-fade-in: 450ms`, `--page-blur: 6px`, `--page-shift: 8px` e `--page-easing: cubic-bezier(0.22,1,0.36,1)`. A saída usa os tokens de duração e easing; entrada e saída usam blur e deslocamento nos keyframes. As regras só animam com `prefers-reduced-motion: no-preference` e são desligadas para `reduce`.
- Microinterações usam `--micro-duration: 300ms` e `--micro-easing: cubic-bezier(0.22,1,0.36,1)`. Links e botões recebem transições de cor, fundo e borda; controles selecionados também transitam filtro e transformação. Hover muda borda/cor dos controles, o summary para `var(--text)` e a imagem para brilho; os controles selecionados encolhem em `:active`. O foco permanece indicado por contorno visível.
- A lightbox usa `--lightbox-open: 400ms`, `--lightbox-close: 300ms` e `--lightbox-ease: cubic-bezier(.22,1,.36,1)` na animação do diálogo. As animações do backdrop usam o easing CSS `ease`. Elas só são aplicadas com movimento permitido e ficam sem animação com `reduce`.
- `ShowcaseDisclosure` mantém `<details>/<summary>` como comportamento e semântica base. Se `panel.animate`, `panel.getAnimations` e `no-preference` estiverem disponíveis, usa WAAPI para altura e opacidade por 400 ms com `cubic-bezier(.22,1,.36,1)`. Sem essas condições, deixa o controle nativo abrir ou fechar sem animação. O componente invalida a geração anterior e cancela animações concorrentes antes de uma nova transição; ao terminar, limpa os estilos temporários. A mudança de preferência para movimento reduzido também assenta disclosures pendentes.
- O disclosure das métricas usa `--micro-duration` e `--micro-easing` para altura e opacidade apenas quando `details::details-content` e `interpolate-size: allow-keywords` são suportados e o movimento é permitido. Sem suporte, permanece o disclosure nativo; com movimento reduzido, não há transição. Os chevrons usam 400 ms e `--micro-easing`.
- O reveal por rolagem usa `src/scripts/section-reveal.ts`, importado por `Layout.astro`. Em `main`, seleciona seções de primeiro nível exceto `#projects`; em `#journey`, seleciona `.timeline-entry`; em `#tech-stack`, `.tech-group`; nas demais seções, seleciona filhos diretos `.row` quando existirem ou a própria seção quando não houver rows. Os estados `[data-section-reveal="pending"]`, `visible` e `immediate` controlam opacidade e deslocamento vertical de 10 px. A transição usa `--micro-duration` (300 ms) e `--micro-easing` (`cubic-bezier(0.22,1,0.36,1)`).
- O stagger escreve `--section-reveal-delay` em incrementos de 70 ms e limita o índice a 3: atrasos 0, 70, 140 e no máximo 210 ms. Com duração de 300 ms, o último alvo escalonado pode terminar até 510 ms após iniciar a transição. Um alvo que recebe foco é revelado imediatamente, sem delay.
- O script só instala observação com `prefers-reduced-motion: no-preference` e `IntersectionObserver` disponível. Sem JavaScript executado, sem `matchMedia`, sem `IntersectionObserver` ou com movimento reduzido, os atributos de estado não são aplicados e o conteúdo mantém sua apresentação normal. Ao mudar para movimento reduzido, limpa os alvos ativos. No ciclo de navegação do `ClientRouter`, desconecta o observer e remove os atributos e delays em `astro:before-swap`; inicializa a nova página em `astro:page-load` e no carregamento inicial. Se a preferência voltar a `no-preference` sem uma navegação, a implementação observada não reinicializa o observer até o próximo evento de carregamento de página.
- O reveal usa CSS e `IntersectionObserver`; não requer WAAPI. A presença dos fallbacks e a matemática de stagger foram conferidas por leitura estática, sem teste independente em navegador; comportamento, foco e preferência dinâmica devem ser validados no browser antes de ampliar o motion.
- `BackToTop.astro` é incluído pelo `Layout.astro` compartilhado pelas homes e cases PT-BR/EN (quatro rotas localizadas); a rota raiz é um redirect e não renderiza o layout. O link `href="#page-top"` aponta para a marca, que recebe esse id. Seu rótulo acessível é “Voltar ao topo” ou “Back to top”; o SVG é decorativo (`aria-hidden`). O script considera o controle visível a partir de `scrollY >= 400` ou quando está focado. Depois que o aprimoramento JavaScript ativa a classe `back-to-top-enhanced`, links não visíveis ficam com opacity zero, `visibility: hidden`, sem pointer events e deslocamento de 6 px; sem o script, essa regra de ocultação não entra em vigor.
- O controle é fixo a 20 px da direita e do fundo, somados aos respectivos `safe-area-inset`, z-index 10, 44 × 44 px, circular, com borda `--line`, fundo `--surface`, texto `--text` e ícone de 22 × 22 px. No hover, borda e texto usam `--accent`; no active escala para `.96`. Com movimento permitido, opacity, transform, color, background e border usam `--micro-duration: 300ms` e `--micro-easing: cubic-bezier(0.22,1,0.36,1)`; com `reduce`, não há transição e a escala ativa é removida. O foco visível usa contorno de 2 px em `--accent` com offset de 4 px.
- Clique só é interceptado quando não foi prevenido, veio do botão primário sem Ctrl, Meta, Shift ou Alt e o alvo corresponde ao link. Movimento reduzido, `matchMedia` ausente ou página já no topo levam a `scrollTo` instantâneo; nos demais casos o scroll é suave. Se o link estiver focado e `scrollend` existir, o script aguarda esse evento e transfere o foco para `main h1`; quando não há tabindex, aplica `tabindex="-1"` temporário e o remove no blur. Sem suporte a `scrollend`, não agenda essa transferência após o scroll suave. O fallback sem JavaScript mantém o link visível e a âncora nativa utilizável.
- Os listeners globais reavaliam visibilidade em scroll, foco, resize e `astro:page-load`. A navegação `ClientRouter` e interrupções por teclado, roda, toque ou pointer fora do controle limpam o listener pendente de `scrollend`; a mudança para movimento reduzido durante scroll pendente interrompe com scroll instantâneo e finaliza o foco quando aplicável. A implementação e esses limites foram conferidos estaticamente; os cenários especializados de eventos, foco e leitores de tela não foram reproduzidos independentemente em browser.
- Conteúdo, controles e hierarquia continuam utilizáveis sem View Transitions, sem WAAPI ou com movimento reduzido. Os fallbacks acima foram conferidos estaticamente; esta conferência não comprova comportamento em navegador. Propostas de motion para fases futuras devem ser identificadas como propostas e não como comportamento atual.
- Movimento não substitui rótulos nem estado acessível. Controles mantêm foco visível e o `summary` continua operável por teclado.

## Acessibilidade, desempenho e governança

- Mantenha conteúdo equivalente em PT-BR e EN, sem mudar fatos, métricas ou créditos sem fonte. Preserve links e conteúdo sem animação, contraste dos dois temas, foco visível, nomes claros e alternativas textuais para imagens informativas.
- Em revisão visual, percorra os dois idiomas e temas, viewport móvel e desktop, zoom real de 200%, teclado, leitores de tela, foco, movimento reduzido, troca de idioma, voltar/avançar e transição entre home e case. Declare checks não executados e sua cobertura; não apresente build como evidência de interação.
- A saída Astro é estática. Prefira assets dimensionados e recursos locais, evite fonte remota e JavaScript desnecessário. Builds e bytes estáticos não medem LCP, CLS, TBT ou desempenho percebido; registre Lighthouse com versão, perfil, URL e condições, separando laboratório de dados reais.
- O baseline da release e as pontuações Lighthouse no Development Log são relatos históricos do autor, salvo marcação explícita de reprodução independente. Um score não certifica WCAG nem garante indexação.
- `global.css` e os componentes são a fonte dos valores implementados; este documento descreve o que existe, não substitui o código. Ao mudar o sistema, atualize esta referência na mesma alteração documental, preserve regras de projeto e diferencie valores atuais de propostas. Peça validação humana visual e registre separadamente revisão independente e limites.
