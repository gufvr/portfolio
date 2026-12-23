# Portfolio | Development Roadmap

Este documento registra o planejamento, a evolução técnica, as decisões e os próximos passos do desenvolvimento do meu portfólio profissional.

Utilizo um fluxo de desenvolvimento incremental apoiado pelo ATLAS, meu ambiente de desenvolvimento agêntico, no qual cada missão possui um objetivo, um escopo definido e critérios de validação.

Meu objetivo é evoluir o projeto de maneira sustentável, documentando não apenas as funcionalidades implementadas, mas também os problemas encontrados, as decisões tomadas e os aprendizados adquiridos durante o processo.

## Histórico de missões

### MISSÃO 000 | Project Initialization

**Status:** Concluída.

**Objetivo:** preparar o ambiente inicial de desenvolvimento.

- [x] Criar o diretório do projeto.
- [x] Inicializar o repositório Git.
- [x] Configurar a branch `main`.
- [x] Criar o README inicial.
- [x] Realizar o commit inicial.
- [x] Abrir o projeto no Orca ADE.

**Resultado:**

Preparei o ambiente para desenvolver uma nova versão do meu portfólio, preservando a publicação anterior como registro da minha evolução.

### MISSÃO 001 | Discovery

**Status:** Concluída.

**Objetivo:** definir o posicionamento profissional, a arquitetura e a direção do projeto.

- [x] Definir o objetivo do portfólio.
- [x] Definir meu posicionamento profissional.
- [x] Escolher a stack tecnológica.
- [x] Definir a arquitetura de informação.
- [x] Delimitar o escopo do MVP.
- [x] Estabelecer a direção visual.
- [x] Reconhecer os especialistas globais do ATLAS.

**Decisões:**

- Astro e TypeScript.
- Geração estática.
- CSS nativo.
- Markdown e coleções de conteúdo.
- Internacionalização PT-BR e EN.
- Dark e Light Mode.
- Design editorial, técnico e minimalista.
- Mobile First.

**Resultado:**

Defini uma arquitetura enxuta e sustentável, alinhada à minha trajetória em desenvolvimento de software e à minha evolução em AI Agent Engineering.

### MISSÃO 002 | Content & Briefing

**Status:** Concluída.

**Objetivo:** organizar o conteúdo e estabelecer uma narrativa profissional coerente com minha trajetória.

- [x] Consolidar meu posicionamento profissional.
- [x] Consultar os repositórios dos projetos.
- [x] Identificar tecnologias e funcionalidades documentadas.
- [x] Definir a hierarquia dos projetos.
- [x] Estruturar o estudo de caso do LilacKeys.
- [x] Definir a apresentação do Agentic AI Lab.
- [x] Planejar as coleções de conteúdo.
- [x] Definir os critérios de apresentação de métricas.
- [x] Consolidar o escopo do MVP.

**Projetos selecionados:**


| Projeto             | Categoria         |
| ------------------- | ----------------- |
| LilacKeys           | Featured Project  |
| StepScript          | Selected Projects |
| QA Quest            | Selected Projects |
| ATLAS               | Agentic AI Lab    |
| ClayTech            | Early Projects    |
| MB Fisioterapeuta   | Early Projects    |
| Eduardo Serralheiro | Early Projects    |


**Resultado:**

Organizei meus projetos de acordo com sua relevância e com os diferentes momentos da minha evolução técnica, estabelecendo o LilacKeys como principal estudo de caso.

### MISSÃO 003 | Project Foundation

**Status:** Implementada.

**Objetivo:** construir a primeira versão funcional do portfólio.

**Especialista:** FORGE.

- [x] Inicializar Astro e TypeScript.
- [x] Configurar as dependências.
- [x] Criar o AGENTS.md local.
- [x] Estruturar layouts reutilizáveis.
- [x] Implementar as rotas localizadas.
- [x] Criar coleções de conteúdo tipadas.
- [x] Implementar a Home.
- [x] Implementar os sete projetos.
- [x] Criar o estudo de caso do LilacKeys.
- [x] Implementar Dark e Light Mode.
- [x] Implementar persistência do tema.
- [x] Criar a estrutura responsiva inicial.
- [x] Executar o primeiro build.
- [x] Realizar a primeira inspeção visual.

**Resultado:**

Construí a fundação funcional do portfólio, com geração de cinco páginas estáticas.

Esta missão também representou a primeira delegação nativa bem-sucedida ao FORGE em um projeto externo ao laboratório original do ATLAS.

### MISSÃO 004 | Visual Refinement

**Status:** Implementada.

**Objetivo:** aprimorar a identidade visual e a experiência de navegação.

**Especialista:** FORGE.

- [x] Refinar a escala tipográfica.
- [x] Reduzir os tamanhos excessivos dos títulos.
- [x] Ajustar os espaçamentos verticais.
- [x] Refinar os controles de navegação.
- [x] Implementar rolagem suave.
- [x] Adicionar microinterações.
- [x] Implementar transições entre páginas.
- [x] Configurar o ClientRouter do Astro.
- [x] Implementar efeitos de fade e blur.
- [x] Preservar a preferência de movimento reduzido.

**Resultado:**

Evoluí a experiência visual do portfólio, buscando um equilíbrio entre minimalismo, legibilidade e fluidez.

Durante a inspeção, identifiquei problemas relacionados à execução das animações, que deram origem à missão seguinte.

### MISSÃO 005 | Motion Troubleshooting

**Status:** Concluída.

**Especialista:** PULSE.

**Objetivo:** investigar por que as animações não estavam sendo executadas conforme esperado.

- [x] Analisar as transições CSS.
- [x] Investigar os keyframes.
- [x] Verificar o ClientRouter.
- [x] Investigar o suporte à View Transitions API.
- [x] Inspecionar o Console do navegador.
- [x] Verificar a preferência de movimento reduzido.
- [x] Identificar a causa da ausência das animações.
- [x] Validar o funcionamento após o diagnóstico.

**Causa identificada:**

A preferência `prefers-reduced-motion` estava habilitada no meu dispositivo, fazendo com que o Astro e o CSS desativassem as animações.

Após habilitar os efeitos de animação no sistema, confirmei o funcionamento esperado.

**Decisão técnica:**

Preservar o suporte a `prefers-reduced-motion`, respeitando as preferências de acessibilidade dos visitantes.

**Aprendizados:**

- Root Cause Analysis.
- Browser APIs.
- Feature Detection.
- Chrome DevTools.
- CSS Computed Styles.
- Evidence-Based Debugging.
- Acessibilidade.

### MISSÃO 006 | Theme Lifecycle Fix

**Status:** Validada por inspeção humana.

**Especialista:** FORGE.

**Objetivo:** corrigir uma regressão no sistema de temas após a introdução do ClientRouter.

**Problema identificado:**

Ao navegar entre a Home e o estudo de caso, o tema selecionado era perdido e o botão de alternância deixava de funcionar.

**Solução:**

- [x] Investigar o ciclo de vida do ClientRouter.
- [x] Centralizar o gerenciamento do tema.
- [x] Implementar Event Delegation.
- [x] Preservar o tema durante `astro:before-swap`.
- [x] Evitar referências a elementos removidos do DOM.
- [x] Adicionar proteção contra listeners duplicados.
- [x] Preservar a preferência em `localStorage`.
- [x] Executar o build.
- [x] Validar a correção no navegador.

**Aprendizados:**

- Event Delegation.
- DOM Lifecycle.
- Client-Side Navigation.
- State Persistence.
- Regression Testing.

### MISSÃO 007 | Foundation Review

**Status:** Revisão inicial concluída.

**Especialista:** SENTINEL.

**Objetivo:** realizar uma revisão independente da fundação antes de expandir o projeto.

Revisar a arquitetura.

- [x] Revisar as coleções de conteúdo.
- [x] Revisar a internacionalização.
- [x] Revisar o sistema de temas.
- [x] Revisar as animações.
- [x] Revisar a configuração do Git.
- [x] Identificar riscos e oportunidades de melhoria.
- [x] Executar o build.

**Achados:**


| ID     | Descrição                                                           | Prioridade |
| ------ | ------------------------------------------------------------------- | ---------- |
| QA-001 | Possível perda de query parameters e fragmentos na troca de idioma. | Média      |
| QA-002 | Preferência de tema do sistema não acompanhada durante a sessão.    | Média      |
| QA-003 | Documentação incompleta.                                            | Baixa      |
| QA-004 | Projeto em destaque vinculado a uma rota fixa.                      | Baixa      |


Nenhum problema crítico ou de prioridade alta foi reportado nesta revisão.

### MISSÃO 007.1 | Foundation Corrections

**Status:** Implementada, aguardando revisão focada.

**Especialista:** FORGE.

- [x] Corrigir a preservação de query parameters e fragmentos.
- [x] Implementar sincronização com o tema do sistema.
- [x] Preservar a prioridade da escolha manual.
- [x] Atualizar o README.
- [x] Atualizar o roadmap.
- [x] Desacoplar o projeto em destaque da rota fixa.
- [x] Preservar as animações.
- [x] Executar o build.
- [x] Verificar a presença das cinco rotas geradas.
- [x] Realizar uma busca inicial por credenciais evidentes.
- [ ] Concluir a validação dos cenários de regressão.
- [x] Realizar revisão independente focada.

**Limitação identificada:**

A execução de `astro check` foi bloqueada por uma incompatibilidade reportada com a versão instalada do TypeScript.

A investigação dessa incompatibilidade permanece no backlog técnico.

### MISSÃO 007.1 | Foundation Review Corrections

**Status:** Implementada; revisão focada concluída na missão 007.2.

**Especialista:** FORGE.

**Objetivo:** corrigir os quatro achados QA-001 a QA-004 da revisão independente.

- [x] Gerar a rota equivalente de idioma a partir da página atual e preservar query e fragmento no clique.
- [x] Acompanhar mudanças da preferência do sistema sem substituir preferência manual.
- [x] Centralizar o destino localizado do estudo de caso nos dados opcionais do projeto.
- [x] Atualizar o README preservando a narrativa em primeira pessoa.
- [x] Registrar no roadmap as métricas e materiais pendentes de confirmação.
- [x] Executar o build, que gerou cinco rotas.

**Decisões:**

- Mantive os valores de instalações e avaliação como pendentes de confirmação de origem e data.
- Mantive `astro check` como pendência técnica: a ferramenta disponível reportou incompatibilidade com TypeScript 7; não alterei dependências.
- Mantive animações, ClientRouter e suporte a `prefers-reduced-motion`.

**Limitações:**

A missão 007.1 não validou todos os cenários de navegação contextual em navegador. O tema e as animações tinham validações humanas anteriores; isso não cobre query/hash nem mudança da preferência do sistema durante a sessão.

### MISSÃO 007.2 | Targeted Review

**Status:** Revisão focada concluída; ver parecer abaixo.

**Especialistas:** ATLAS e SENTINEL.

**Objetivo:** revisar exclusivamente as correções QA-001 a QA-004 e regressões diretamente relacionadas.

- [x] Confirmar branch, commit, remoto e estado Git: `main`, `cf6cf8d`, `origin` configurado; árvore limpa antes da revisão.
- [x] Revisar navegação localizada, query e fragmento, tema, documentação e destino de estudo de caso orientado pelos dados.
- [x] Executar `npm run build`; cinco rotas estáticas foram geradas.
- [x] Registrar a incompatibilidade de `astro check` com TypeScript 7 como pendência técnica.

**Decisões:**

- Não publiquei como verificadas as métricas de 791 instalações ou cinco estrelas; continuam condicionadas à confirmação de origem e data.
- Não tratei como executados os cenários humanos que ainda não foram confirmados.
- Mantive a revisão no escopo QA-001 a QA-004.

**Limitações:**

A validação por build não comprova comportamento visual ou de navegação no navegador. A verificação de ausência de listeners duplicados é estática; a revisão identificou que o listener delegado de idioma não tem guarda global própria caso o script inline seja reexecutado.

**Parecer:** APPROVED WITH NOTES. O build passou e não foi identificado bloqueio funcional estático nos dados localizados de estudo de caso ou na sincronização de tema. Permanece como nota a possibilidade de listener de idioma duplicado em reexecução de script inline; o comportamento é idempotente, mas merece confirmação em navegação repetida. Os cenários de query/fragmento e mudança de preferência do sistema também dependem de inspeção humana.

**Pendências remanescentes:**

- Confirmar no navegador alternância de idioma com query e fragmento após navegação via ClientRouter.
- Confirmar mudança de tema do sistema durante a sessão sem preferência manual e precedência da preferência manual salva.
- Confirmar que navegações repetidas não acumulam listeners de idioma.
- Referência anterior de 791 instalações: superada pelo valor reportado de 787 para 22/11/2026 a 21/12/2026, conforme capturas fornecidas pelo autor. Confirmar a definição exata da métrica de instalações e obter evidência da avaliação de cinco estrelas antes de publicá-la.
- Adicionar capturas reais dos projetos e implementar o favicon.
- Resolver a compatibilidade de typecheck sem alterar dependências nesta missão.
- Corrigir listener duplicado somente se a inspeção confirmar impacto; não há revisão adicional iniciada.

### MISSÃO 008 | Project Showcase

**Status:** Implementada; inspeção visual e revisão independente pendentes.

**Especialistas:** ATLAS e FORGE.

**Objetivo:** apresentar a interface, o contexto e indicadores do LilacKeys no portfólio.

**Atividades e decisões:** utilizei o SVG original transparente e as capturas originais dos temas claro e escuro. Organizei imagens por CSS conforme o tema, sem novos listeners, e centralizei os indicadores em dados tipados. Apresentei a configuração da macro BV sem afirmar que a captura mostra sua execução externa.

**Assets:** logo SVG, capturas dashboard, editor e snippet BV em ambos os temas e arte metrics-showcase fornecidos pelo autor. Mantive os PNGs originais; a otimização WebP ainda requer avaliação visual e ferramenta disponível.

**Métricas:** capturas do painel fornecidas pelo autor, período de 22/11/2026 a 21/12/2026. O painel reporta 787 instalações e 15 usuários semanais; a definição exata de instalações permanece pendente. A avaliação de cinco estrelas não está confirmada. A arte é uma visualização gráfica baseada nos dados, não captura do painel.

**Validação e limitações:** build e inspeção visual devem ser conferidos no resultado desta missão. Preservar a pendência de compatibilidade do astro check com TypeScript. Verificar legibilidade, alternância de tema, responsividade e links em navegador.

**Aprendizados:** mantive os dados acessíveis em texto e separei a identidade do produto dos mecanismos de navegação e tema.

**Refinamento interativo:** compactei o destaque e acrescentei controle acessível de expansão da interface, com transição de altura, opacidade e seta, respeitando movimento reduzido. Integrei um lightbox reutilizável às capturas e à arte de métricas, com dialog, zoom, controles localizados e limpeza na navegação. Contextualizei BV como exemplo configurável em português e inglês. Mantive a fonte e o período dos indicadores, os assets originais e a pendência de typecheck.

**Validação e limitações do refinamento:** executei npm run build após as mudanças; as cinco rotas foram geradas. A inspeção de animações, teclado, foco, rolagem, troca de tema e navegação no navegador permanece pendente. Aprendi que a troca do DOM pelo ClientRouter exige limpar estados transitórios como o modal antes da navegação.
