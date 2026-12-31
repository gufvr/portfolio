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
- `src/components/ShowcaseDisclosure.astro`: apresentação expansível com elemento nativo `details` e fallback sem animação.
- `src/components/LilacMetrics.astro`, `ThemeImage.astro`, `ImageLightbox.astro`, `JourneyTimeline.astro` e `TechnologyBadge.astro`: componentes de conteúdo e apresentação.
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
- Tokens de página incluem saída de 250 ms, entrada de 450 ms, blur de 6 px, deslocamento de 8 px e easing `cubic-bezier(0.22,1,0.36,1)`. Microinterações usam 300 ms; a lightbox abre em 400 ms e fecha em 300 ms.
- O `ShowcaseDisclosure` abre com a semântica nativa de `details`; com movimento permitido, anima altura e opacidade por 400 ms. Com `prefers-reduced-motion: reduce`, atualiza `open` sem animação.
- A lightbox e transições de página removem animações quando o usuário pede movimento reduzido. Conteúdo, controles e hierarquia precisam continuar utilizáveis se View Transitions ou animações não estiverem disponíveis.
- Movimento não substitui rótulos nem estado acessível. Controles mantêm foco visível e o `summary` continua operável por teclado.

## Acessibilidade, desempenho e governança

- Mantenha conteúdo equivalente em PT-BR e EN, sem mudar fatos, métricas ou créditos sem fonte. Preserve links e conteúdo sem animação, contraste dos dois temas, foco visível, nomes claros e alternativas textuais para imagens informativas.
- Em revisão visual, percorra os dois idiomas e temas, viewport móvel e desktop, zoom real de 200%, teclado, leitores de tela, foco, movimento reduzido, troca de idioma, voltar/avançar e transição entre home e case. Declare checks não executados e sua cobertura; não apresente build como evidência de interação.
- A saída Astro é estática. Prefira assets dimensionados e recursos locais, evite fonte remota e JavaScript desnecessário. Builds e bytes estáticos não medem LCP, CLS, TBT ou desempenho percebido; registre Lighthouse com versão, perfil, URL e condições, separando laboratório de dados reais.
- O baseline da release e as pontuações Lighthouse no Development Log são relatos históricos do autor, salvo marcação explícita de reprodução independente. Um score não certifica WCAG nem garante indexação.
- `global.css` e os componentes são a fonte dos valores implementados; este documento descreve o que existe, não substitui o código. Ao mudar o sistema, atualize esta referência na mesma alteração documental, preserve regras de projeto e diferencie valores atuais de propostas. Peça validação humana visual e registre separadamente revisão independente e limites.
