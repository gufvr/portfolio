# Portfolio | Development Log

Este registro preserva decisões técnicas, diagnósticos e aprendizados. O [roadmap](roadmap.md) é a fonte de status e pendências; [asset-credits.md](asset-credits.md) concentra procedência e condições conhecidas.

## MISSÕES 000–004 | Fundação
- 000 preservou a versão anterior como registro da evolução.
- 001 definiu Astro, TypeScript, geração estática, CSS nativo, Markdown, PT-BR/EN, temas e visual editorial mobile-first.
- 002 organizou sete projetos e estabeleceu LilacKeys como estudo de caso.
- 003 criou layouts/coleções reutilizáveis, cinco rotas localizadas, Home e páginas de projetos; o registro informa build e primeira inspeção visual.
- 004 refinou tipografia, espaçamento e transições ClientRouter. Em 005, prefers-reduced-motion ativo no dispositivo explicou animações ausentes; mantive o suporte.

## MISSÕES 005–006 | DOM, navegação e tema
Em 005 investiguei transições, keyframes, View Transitions, Console e estilos calculados. Habilitar efeitos no sistema confirmou a causa ambiental e preservou acessibilidade.

Em 006, o ClientRouter substituía DOM e invalidava referências do controle de tema. Centralizei gerenciamento, usei Event Delegation, preservei estado em astro:before-swap e escolha manual em localStorage e registrei proteção contra listeners duplicados. Build e validação humana foram relatados para esse fluxo, mas não comprovam regressões posteriores de query, fragmento e idioma.

## MISSÕES 007–007.2 | QA-001 a QA-004
A revisão de 007 não reportou achados críticos ou altos:
- QA-001: possível perda de query e fragmento ao trocar idioma.
- QA-002: falta de sincronização da preferência do sistema em sessão ativa.
- QA-003: documentação incompleta.
- QA-004: destaque de projeto preso a rota fixa.

A entrada consolidada 007.1 preserva correções: rota de idioma baseada na página, query/hash, sincronização de tema priorizando escolha manual, destino de case orientado por dados e documentação. O build gerou cinco rotas. astro check ficou bloqueado por incompatibilidade reportada com TypeScript 7; dependências não foram alteradas.

A revisão 007.2 foi APPROVED WITH NOTES. Não encontrou bloqueio funcional estático em tema ou dados localizados. Query/hash e preferência do sistema dependiam de inspeção humana. Observou possível duplicação do listener de idioma se script inline fosse reexecutado; o comportamento foi descrito como idempotente, mas não foi testado dinamicamente.

## MISSÃO 008 | Showcase e métricas LilacKeys
Implementei showcase, capturas, dados tipados, expansão localizada e lightbox. O autor confirmou inspeção mobile e desktop; teclado, foco, animação, navegação e revisão independente permaneceram pendentes.

Capturas do painel fornecidas pelo autor cobrem 22/11/2026–21/12/2026 e reportam 787 instalações e 15 usuários semanais. A definição exata de instalações e a avaliação de cinco estrelas não foram confirmadas. A arte de métricas é uma representação gráfica, não captura do painel. A configuração da macro BV foi contextualizada sem alegar execução externa comprovada. Imagens originais foram mantidas; otimização requer ferramenta e comparação visual.

## MISSÕES 009–009.2.4 | Tech Stack e disclosure
009 criou dados tipados e componente Tech Stack; após bloqueio de sandbox, a implementação foi retomada. 009.1 ajustou categorias/legibilidade, removeu QA Quest como tecnologia e foi retomada após bloqueio de escrita da sandbox. 009.2 centralizou tecnologias e criou TechnologyBadge sem duplicar classificação contextual. Projetos referenciam tecnologias documentadas pelo catálogo, aplicando Single Source of Truth.

009.2.1 organizou métricas em label, value e description. 009.2.2 reduziu densidade inicial com details/summary e manteve o case detalhado, aplicando Progressive Disclosure.

009.2.3 padronizou seta e criou sete barras em escala 0–100% para países, idiomas e sistemas. Valores permaneceram em texto e barras decorativas; 83% + 15% não foi normalizado, e 2% ficou sem atribuição. O autor aprovou visualmente as barras.

009.2.4 corrigiu stretch dos badges por alinhamento baseado no conteúdo e colunas consistentes, sem alturas fixas. Variações numéricas passaram a usar Intl.NumberFormat durante geração estática, duas casas decimais e convenção do idioma. O autor aprovou badges em desktop, PT-BR e Light Mode; isso não cobre mobile, EN ou Dark Mode.

Nas decisões de layout das missões de refinamento, Grid, Flexbox e Subgrid foram considerados para composição responsiva. O que o registro confirma para 009.2.4 é alinhamento flex e colunas consistentes; não afirmo que Subgrid tenha sido adotado.

## MISSÕES 009.2.5–009.2.6 | Assets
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

- **QA-005 | MEDIUM — descrição bilíngue do ATLAS:** `src/content/projects/atlas.md:5-6` ainda afirma em PT-BR e EN que a delegação nativa fora do laboratório não foi validada. O roadmap registra delegações a especialistas no Portfolio. Recomendo atualizar os dois textos com afirmações proporcionais às evidências e conferir a equivalência bilíngue.
- **QA-006 | LOW — sinal das variações:** `src/components/LilacMetrics.astro:12-13` prefixa `+` incondicionalmente. Os dados atuais são positivos e aparecem corretamente; um valor negativo poderia resultar em `+-...%`, e zero aparece com sinal positivo. Recomendo derivar o sinal do valor e validar casos positivo, negativo e zero.
- A variante explícita `darkIcon` não foi validada visualmente. O parecer técnico não equivale a validação humana integral nem a aprovação jurídica de assets.
