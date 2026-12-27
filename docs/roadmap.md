# Portfolio | Development Roadmap

Este documento acompanha minhas missões, resultados verificáveis e pendências, separando implementação, validação técnica, inspeção humana e revisão independente.

## Documentos do projeto
- [README](../README.md): apresentação e execução.
- [Roadmap](roadmap.md): planejamento e estado das missões.
- [Development Log](development-log.md): decisões, diagnósticos e aprendizados.
- [Créditos de assets](asset-credits.md): fontes, licenças e atribuições.

## Direção atual
Evoluo um portfólio estático em Astro e TypeScript, CSS nativo, PT-BR/EN, temas claro/escuro e suporte a movimento reduzido. Priorizo apresentação de projetos, documentação de assets e validação sem confundir build com inspeção visual.

## Histórico de missões

### MISSÃO 000 | Project Initialization
**Status:** Concluída.
**Execução:** autor; modelo/effort não aplicáveis.
**Objetivo:** preparar o ambiente do novo portfólio.
- [x] Inicializei repositório Git em main e README.
- [x] Abri o projeto no Orca ADE e registrei o commit inicial.
- [x] Preservei a publicação anterior como registro da evolução.
**Resultado:** iniciei nova versão preservando a publicação anterior.

### MISSÃO 001 | Discovery
**Status:** Concluída.
**Execução:** planejamento ATLAS; efetivos não registrados.
**Objetivo:** definir posicionamento, escopo, stack e direção visual.
- [x] Defini arquitetura de informação, projetos e escopo.
- [x] Escolhi Astro, TypeScript, geração estática, CSS nativo e Markdown.
- [x] Defini PT-BR/EN, temas, mobile-first e visual editorial.
**Resultado:** estabeleci base enxuta alinhada à minha trajetória.

### MISSÃO 002 | Content & Briefing
**Status:** Concluída.
**Execução:** planejamento ATLAS; efetivos não registrados.
**Objetivo:** organizar projetos e narrativa.
- [x] Consultei projetos e identifiquei tecnologias documentadas.
- [x] Defini hierarquia dos sete projetos e LilacKeys como estudo de caso.
- [x] Planejei coleções, apresentação ATLAS e critérios de métricas.
**Resultado:** diferenciei etapas de aprendizado de experiência consolidada.

### MISSÃO 003 | Project Foundation
**Status:** Implementação e primeira inspeção visual registradas.
**Execução:** FORGE; efetivos não confirmados.
**Objetivo:** construir a primeira versão funcional.
- [x] Estruturei Astro, TypeScript, layouts, coleções e cinco rotas.
- [x] Implementei Home, sete projetos, estudo de caso e temas.
- [x] Registrei build e primeira inspeção visual.
**Resultado:** estabeleci a fundação reutilizável e a primeira delegação nativa fora do laboratório ATLAS.

### MISSÃO 004 | Visual Refinement
**Status:** Implementação registrada; animações encaminhadas para diagnóstico.
**Execução:** FORGE; efetivos não confirmados.
**Objetivo:** refinar identidade e navegação.
- [x] Ajustei tipografia, espaçamento, controles e microinterações.
- [x] Acrescentei transições ClientRouter e rolagem suave.
- [x] Preservei prefers-reduced-motion.
**Resultado:** o diagnóstico separou preferência de acessibilidade de falha de código.

### MISSÃO 005 | Motion Troubleshooting
**Status:** Diagnóstico e validação registrados.
**Execução:** PULSE; efetivos não confirmados.
**Objetivo:** explicar animações ausentes.
- [x] Investiguei transições, keyframes, ClientRouter e Console.
- [x] Identifiquei prefers-reduced-motion ativo no dispositivo.
- [x] Confirmei animações após habilitar efeitos no sistema.
**Resultado:** mantive o suporte à preferência e evitei alterar código sem necessidade.

### MISSÃO 006 | Theme Lifecycle Fix
**Status:** Correção validada por inspeção humana registrada.
**Execução:** FORGE; efetivos não confirmados.
**Objetivo:** corrigir regressão de tema após ClientRouter.
- [x] Centralizei o tema e usei Event Delegation para DOM substituído.
- [x] Preservei estado durante troca e escolha manual em localStorage.
- [x] Protegi contra listeners duplicados, executei build e validei no navegador.
**Resultado:** estabilizei o ciclo do tema sem referências a elementos removidos.

### MISSÃO 007 | Foundation Review
**Status:** Revisão independente inicial concluída; sem achados críticos/altos.
**Execução:** SENTINEL; efetivos não confirmados.
**Objetivo:** revisar a fundação.
- [x] Revisei conteúdo, idiomas, temas, animações e Git.
- [x] Registrei QA-001–004: query/hash, tema do sistema, documentação e rota fixa.
- [x] A revisão não reportou achados críticos ou altos.
**Resultado:** os achados foram tratados na entrada consolidada 007.1; detalhes no [Development Log](development-log.md).

### MISSÃO 007.1 | Foundation Corrections
**Status:** Implementação registrada; revisão focada concluída em 007.2; testes humanos pendentes.
**Execução:** FORGE; efetivos não confirmados.
**Objetivo:** corrigir QA-001 a QA-004.
- [x] Corrigi rota localizada e preservação de query/fragmento.
- [x] Sincronizei tema do sistema priorizando escolha manual.
- [x] Desacoplei destaque de rota fixa e atualizei documentação.
- [x] Executei build com cinco rotas; astro check bloqueado por incompatibilidade com TypeScript.
**Resultado:** consolidei as entradas duplicadas sem renumerar; inspeções de navegação/tema/listeners seguem pendentes.

### MISSÃO 007.2 | Targeted Review
**Status:** Revisão independente concluída com ressalvas.
**Execução:** SENTINEL; efetivos não confirmados.
**Objetivo:** revisar correções QA-001–004.
- [x] Revisei navegação, tema, documentação e destino de case.
- [x] Executei build e confirmei cinco rotas.
- [x] Registrei APPROVED WITH NOTES.
- [ ] Confirmar query/hash, tema e reexecução de listener no navegador.
**Resultado:** sem bloqueio estático; foi observada possibilidade de listener de idioma duplicado.

### MISSÃO 008 | Project Showcase
**Status:** Implementada; inspeção mobile/desktop do autor confirmada; outros testes e revisão pendentes.
**Execução:** ATLAS/FORGE; efetivos não confirmados.
**Objetivo:** apresentar interface, contexto e indicadores LilacKeys.
- [x] Implementei showcase, expansão, lightbox localizado e dados tipados.
- [x] Executei build com cinco rotas.
- [x] Registrei validação mobile e desktop informada pelo autor.
- [ ] Validar teclado, foco, animação, navegação, temas e revisão independente.
**Resultado:** 787 instalações e 15 usuários semanais foram reportados para 22/11/2026–21/12/2026; definição de instalações e avaliação de cinco estrelas não confirmadas.

### MISSÃO 009 | Tech Stack
**Status:** Implementação concluída; inspeção final/revisão independente pendentes.
**Execução:** FORGE; gpt-6.1-terra/Medium solicitados; efetivos não confirmados.
**Objetivo:** apresentar tecnologias documentadas em seção reutilizável.
- [x] Criei componente e dados tipados localizados.
- [x] Diferenciei uso em projetos de conhecimentos em aprendizado.
- [x] Retomei após bloqueio de sandbox e executei build com cinco rotas.
- [ ] Concluir inspeção visual e revisão independente.
**Resultado:** separei conteúdo de apresentação; astro check continua pendente.

### MISSÃO 009.1 | Tech Stack Refinement
**Status:** Refinamentos implementados; inspeção final/revisão pendentes.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** melhorar distribuição e legibilidade.
- [x] Ajustei categorias e nomes.
- [x] Removi QA Quest como tecnologia e preservei PT-BR/EN.
- [x] Executei build com cinco rotas.
- [ ] Concluir inspeção visual e revisão independente.
**Resultado:** mantive apresentação minimalista e registrei favicon.ico HTTP 404.

### MISSÃO 009.2 | Tech Stack Final Polish
**Status:** Parcial; marcas, validações humanas e revisão pendentes.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** refinar ícones, nomes e documentação.
- [x] Integrei nove SVGs locais Simple Icons e atualizei rótulos.
- [x] Executei build com cinco rotas e verifiquei caminhos/estrutura reportados.
- [ ] Confirmar marcas; Orca ADE e OpenAI Codex ficaram em texto.
- [ ] Validar temas/idiomas e concluir revisão independente.
**Resultado:** Chrome é representação comunitária, não logo da API Chrome Extensions. Créditos em [asset-credits.md](asset-credits.md).

### MISSÃO 009.2.1 | Final Corrections
**Status:** Parcial; validação humana ampla, licenças e revisão pendentes.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** alinhar métricas, investigar marcas e corrigir documentação.
- [x] Organizei métricas em título, valor e descrição.
- [x] Consultei fontes; mantive Orca ADE e Codex em texto.
- [x] Executei build, confirmei rotas, inspecionei nove SVGs e diff check.
- [ ] Validar alinhamento, responsividade e acessibilidade em temas/idiomas.
**Resultado:** mantive sistemas em 98% sem inferir os 2% restantes.

### MISSÃO 009.2.2 | Project Showcase & Component Reusability
**Status:** Implementação registrada; inspeção visual e revisão pendentes.
**Execução:** FORGE; gpt-6.1-terra/Medium solicitados; efetivos não confirmados.
**Objetivo:** reduzir densidade e reutilizar badges.
- [x] Centralizei tecnologias e apliquei badge compartilhado.
- [x] Separei métricas principais de detalhes expansíveis sem mudar valores.
- [x] Corrigi checkboxes e executei build com cinco rotas.
- [ ] Validar interação, acessibilidade, temas e idiomas no navegador.
**Resultado:** usei details/summary e documentei reutilização do catálogo.

### MISSÃO 009.2.3 | Disclosure & Metrics Refinement
**Status:** Implementação concluída; autor aprovou barras; revisão independente pendente.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** padronizar disclosure e visualizar distribuições.
- [x] Removi marcador e acrescentei seta coerente com estado.
- [x] Apresentei sete barras sem normalizar 98% de sistemas.
- [x] Executei build e confirmei rotas, barras e CSS gerado.
- [ ] Concluir revisão independente e testes de interação.
**Resultado:** mantive fonte, período e ressalvas; instalações e 2% sem confirmação.

### MISSÃO 009.2.4 | Technology Badges & Localization
**Status:** Parcial; aprovação visual limitada; ícones e revisão pendentes.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** padronizar badges e localização de percentuais.
- [x] Corrigi stretch e alinhei colunas sem alturas fixas.
- [x] Usei Intl.NumberFormat com duas casas decimais.
- [x] Executei build, confirmei rotas, HTML localizado e diff check.
- [x] Autor aprovou desktop, PT-BR e Light Mode.
- [ ] Confirmar outros cenários e condições dos ícones.
**Resultado:** build não substitui validação visual.

### MISSÃO 009.2.5 | Technology Asset Discovery
**Status:** Investigação concluída; condições de uso pendentes.
**Execução:** NEXUS /root/nexus_assets; gpt-6.1-terra/Low solicitados; efetivos não confirmados.
**Objetivo:** investigar fontes e condições de assets.
- [x] Investiguei HTML5, Playwright, Cypress, Tailwind, Orca ADE, OpenAI Codex e Manifest V3.
- [x] Registrei referências e distinção entre licença e direitos de marca.
- [x] Autor obteve seis arquivos manualmente depois; não atribuo a obtenção ao NEXUS.
- [ ] Confirmar origem individual e condições antes da integração.
**Resultado:** Manifest V3 permanece textual; nenhum dos seis assets foi considerado integrado. Ver [asset-credits.md](asset-credits.md).

### MISSÃO 009.2.6 | Local Technology Asset Integration
**Status:** Integração técnica concluída; inspeção humana e revisão independente pendentes.
**Execução:** FORGE; gpt-6.1-terra/Low solicitados; modelo e effort efetivos não confirmados.
**Objetivo:** integrar assets locais elegíveis e reutilizá-los na Tech Stack e nos projetos.
- [x] Integrei Playwright e Tailwind CSS; mantive Cypress em texto por exigência de permissão pública não obtida. HTML5 permanece com crédito público ao W3C.
- [x] Otimizei Orca ADE de 1024 × 1024 (361.480 bytes) para 72 × 72 (3.951 bytes), preservando o original.
- [x] Adicionei suporte compartilhado a darkIcon e incluí HTML e Tailwind na categoria Front-end e Playwright/Cypress em aprendizado prático.
- [x] Documentei as fontes e os créditos; OpenAI Codex permanece textual enquanto o uso do símbolo e sua variante para Dark Mode não estiverem resolvidos.
- [x] Build e verificação do diff concluídos; cinco rotas geradas.
- [ ] Inspecionar visualmente os dois temas e mobile; concluir revisão independente.
**Resultado:** mantive nomes textuais e arquivos originais; Manifest V3 continua textual. Fontes, termos e atribuições estão em [asset-credits.md](asset-credits.md).

### MISSÃO 009.2.7 | Documentation Refactoring
**Status:** Refatoração documental concluída; aceite humano pendente.
**Execução:** SCRIBE; Luna/Medium solicitados; efetivos não confirmados.
**Objetivo:** separar planejamento, histórico e créditos sem perder evidências.
- [x] Condensei missões e consolidei duplicidade 007.1.
- [x] Transferi decisões e aprendizados para [development-log.md](development-log.md).
- [x] Centralizei fontes e condições em [asset-credits.md](asset-credits.md).
- [x] Conferi links, checkboxes, histórico e diff documental.
- [ ] Confirmar se a síntese atende à necessidade do autor.
**Resultado:** roadmap registra status/backlog; log registra detalhes técnicos. Sem build por não alterar aplicação.

### MISSÃO 009.2.8 | Theme-Aware Icon Regression Fix
**Status:** Correção implementada; inspeção visual humana pendente.
**Execução:** PULSE e FORGE; Luna/Low solicitados; modelo e effort efetivos não confirmados.
**Objetivo:** restaurar ícones de tecnologias no Dark Mode mantendo variantes opcionais.
- [x] Renderizei um ícone escuro com fallback para o ícone padrão.
- [x] Preservei variantes explícitas, fallback textual e seletores do tema manual.
- [x] Build gerou as cinco rotas; `git diff --check` passou.
- [ ] Confirmar Light/Dark Mode e troca manual no navegador.
- [ ] Concluir revisão independente.
**Resultado:** a causa era a ausência de `darkIcon` no catálogo; o log técnico registra o diagnóstico e a correção.

### MISSÃO 009.3 | Independent Review
**Status:** Revisão estática concluída; validações complementares pendentes.
**Execução:** SENTINEL; `gpt-6.1-terra`/Medium solicitados; modelo e effort efetivos não confirmados. Commit revisado: `cc638dee`.
**Objetivo:** revisar independentemente a implementação acumulada das missões 008–009.2.8.
- [x] Registrei o parecer **APPROVED WITH NOTES**, limitado à revisão estática.
- [x] Documentei QA-005 (MEDIUM) e QA-006 (LOW) no Development Log.
- [x] `git diff --check` passou na revisão.
- [ ] Executar build, testes de navegador e validações complementares; verificar visualmente a variante `darkIcon` explícita.
**Resultado:** a revisão estática não substitui validação funcional; QA-005 e QA-006 permanecem pendentes de correção.

## Backlog técnico central

### Qualidade, navegação e acessibilidade
- [ ] Resolver incompatibilidade astro check/TypeScript sem alteração não autorizada de dependências.
- [ ] Investigar favicon.ico HTTP 404.
- [ ] Confirmar query/hash na troca de idioma (QA-001; 007–007.2).
- [ ] Confirmar tema do sistema e precedência manual (QA-002).
- [ ] Verificar possível listener de idioma duplicado em navegação repetida (nota 007.2).
- [ ] Testar teclado, foco, leitores de tela, movimento reduzido, temas, idiomas e regressões.
- [ ] Concluir validações complementares da revisão 009.3; a revisão estática não incluiu build nem testes de navegador.
- [ ] Avaliar otimização de imagens com ferramenta e comparação visual.

### Conteúdo e métricas
- [ ] Confirmar definição/contexto das 787 instalações reportadas.
- [ ] Confirmar 2% não atribuídos dos sistemas; preservar 83% e 15%.
- [ ] Confirmar avaliações do LilacKeys antes de tratá-las como fatos.
- [ ] Atualizar capturas com evidência e autorização.

### Assets e marcas
- [ ] Confirmar condições de publicação dos cinco ícones restantes e integrar apenas os aptos (009.2.5–009.2.6).
- [ ] Confirmar diretrizes de marca dos nove ícones comunitários.
- [ ] Verificar referências externas em SVGs antes da publicação.
- [ ] Avaliar otimização PNG Orca ADE sem alterar original antes da elegibilidade.
- [ ] Inspecionar créditos, badges, contraste, temas e responsividade.
