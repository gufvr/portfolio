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
- [x] Concluir a validação dos cenários de regressão.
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

**Atividades:**

- [x] Implementei o showcase com capturas e dados de métricas.
- [x] Acrescentei expansão e lightbox localizados.

**Validação técnica:**

- [x] Executei o build e confirmei cinco rotas.
- [ ] Confirmar regressões de navegação e tema ainda pendentes.

**Validação humana:**

- [x] Confirmei a inspeção mobile e desktop do showcase.
- [ ] Concluir inspeções restantes de teclado, foco, animação e navegação.
- [ ] Concluir revisão independente.

**Status:** Implementada; inspeção mobile e desktop do autor confirmada; demais validações e revisão independente pendentes.

**Especialistas:** ATLAS e FORGE.

**Objetivo:** apresentar a interface, o contexto e indicadores do LilacKeys no portfólio.

**Atividades e decisões:** utilizei o SVG original transparente e as capturas originais dos temas claro e escuro. Organizei imagens por CSS conforme o tema, sem novos listeners, e centralizei os indicadores em dados tipados. Apresentei a configuração da macro BV sem afirmar que a captura mostra sua execução externa.

**Assets:** logo SVG, capturas dashboard, editor e snippet BV em ambos os temas e arte metrics-showcase fornecidos pelo autor. Mantive os PNGs originais; a otimização WebP ainda requer avaliação visual e ferramenta disponível.

**Métricas:** capturas do painel fornecidas pelo autor, período de 22/11/2026 a 21/12/2026. O painel reporta 787 instalações e 15 usuários semanais; a definição exata de instalações permanece pendente. A avaliação de cinco estrelas não está confirmada. A arte é uma visualização gráfica baseada nos dados, não captura do painel.

**Validação e limitações:** build e inspeção visual devem ser conferidos no resultado desta missão. Preservar a pendência de compatibilidade do astro check com TypeScript. Verificar legibilidade, alternância de tema, responsividade e links em navegador.

**Aprendizados:** mantive os dados acessíveis em texto e separei a identidade do produto dos mecanismos de navegação e tema.

**Refinamento interativo:** compactei o destaque e acrescentei controle acessível de expansão da interface, com transição de altura, opacidade e seta, respeitando movimento reduzido. Integrei um lightbox reutilizável às capturas e à arte de métricas, com dialog, zoom, controles localizados e limpeza na navegação. Contextualizei BV como exemplo configurável em português e inglês. Mantive a fonte e o período dos indicadores, os assets originais e a pendência de typecheck.

**Validação e limitações do refinamento:** executei npm run build após as mudanças; as cinco rotas foram geradas. A inspeção de animações, teclado, foco, rolagem, troca de tema e navegação no navegador permanece pendente. Aprendi que a troca do DOM pelo ClientRouter exige limpar estados transitórios como o modal antes da navegação.

**Inspeção do autor:** validei o showcase em mobile e desktop. A revisão independente permanece pendente.

### MISSÃO 009 | Tech Stack

**Especialista:** FORGE; modelo solicitado gpt-6.1-terra, esforço Medium; efetivos não confirmados.

**Objetivo:** apresentar tecnologias em uma seção localizada e reutilizável.

**Atividades:**

- [x] Implementei componente e dados tipados da Tech Stack.
- [x] Retomei a implementação após bloqueio da sandbox.

**Validação técnica:**

- [x] Executei o build e confirmei cinco rotas.

**Validação humana:**

- [ ] Concluir inspeção visual final e revisão independente.

**Decisão e aprendizado:** separei dados de apresentação para preservar a equivalência entre idiomas.

**Status:** Implementação concluída; inspeção visual final e revisão independente pendentes.

Organizei tecnologias presentes nos meus projetos em dados reutilizáveis, distinguindo áreas em aprendizado. A primeira tentativa foi bloqueada por restrições da sandbox; retomei a implementação após autorização. Mantive a incompatibilidade do astro check como pendência.

### MISSÃO 009.1 | Tech Stack Refinement

**Status:** Implementada; inspeção visual final e revisão independente pendentes.

**Especialista:** FORGE; modelo solicitado gpt-6.1-terra, esforço Low; efetivos não confirmados.

**Objetivo:** melhorar a distribuição e a legibilidade da Tech Stack.

**Atividades:**

- [x] Ajustei categorias, legibilidade e distinção entre uso e aprendizado.
- [x] Removi QA Quest como tecnologia e retomei o trabalho após bloqueio de escrita.

**Validação técnica:**

- [x] Executei o build e confirmei cinco rotas.

**Validação humana:**

- [ ] Concluir inspeção visual final e revisão independente.

**Aprendizado:** uma grade responsiva e nomes legíveis ajudam a apresentar tecnologias sem criar indicadores arbitrários.

Refinei a distribuição das categorias e a legibilidade, distingui tecnologias em projetos de conhecimentos em aprendizado e removi QA Quest da lista de tecnologias. Mantive os textos equivalentes em português e inglês. A inspeção visual e a revisão independente permanecem pendentes.

No backlog, registrei o erro HTTP 404 de favicon.ico observado durante minha inspeção no navegador; sua correção permanece pendente.

### MISSÃO 009.2 | Tech Stack Final Polish

**Status:** Parcial; inspeção visual final, confirmação individual de marcas e revisão independente pendentes.

**Especialista:** FORGE; modelo solicitado gpt-6.1-terra, esforço Low; efetivos não confirmados.

**Objetivo:** integrar ícones locais e refinar nomenclatura e documentação.

**Atividades:**

- [x] Integrei nove SVGs locais da biblioteca comunitária Simple Icons.
- [x] Adotei Ferramentas e plataformas / Tools & Platforms e Aprendizado na prática / Applied learning.
- [ ] Confirmar origem individual e condições de marca para os ícones e os logos de Orca ADE e OpenAI Codex.

**Validação técnica:**

- [x] Executei o build e confirmei cinco rotas.
- [x] Verifiquei caminhos dos SVGs e ausência de scripts e referências externas relatadas na entrega.

**Validação humana:**

- [ ] Confirmar contraste e apresentação em ambos os idiomas e temas.
- [ ] Concluir revisão independente.

**Decisões e fontes:** os arquivos vieram de https://github.com/simple-icons/simple-icons; a licença geral e as marcas devem ser verificadas individualmente, conforme https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md. O símbolo Google Chrome é uma representação comunitária para Chrome Extensions, não um logo específico da API. Mantive Orca ADE e OpenAI Codex em texto por falta de asset e permissão confirmados.

**Resultado e aprendizado:** mantive os assets locais e aprendi a distinguir licença de arquivo de direitos sobre a marca.

### MISSÃO 009.2.1 | Final Corrections

**Status:** Parcial; validações humanas, revisão independente e licenças individuais pendentes.

**Especialista:** FORGE; modelo solicitado gpt-6.1-terra, esforço Low; efetivos não confirmados.

**Objetivo:** corrigir o alinhamento das métricas, investigar marcas e atualizar o roadmap oficial.

**Atividades:**

- [x] Organizei o componente de métricas em título, valor e descrição, mantendo os dados originais.
- [x] Consultei fontes de marca de Git, Google e OpenAI e mantive os nomes Orca ADE e OpenAI Codex em texto.
- [ ] Concluir a confirmação individual das licenças e diretrizes dos demais ícones comunitários.

**Validação técnica:**

- [x] Executei o build e confirmei as cinco rotas.
- [x] Inspecionei nove SVGs como XML e verifiquei caminhos e ausência de scripts e referências externas indevidas.
- [x] Executei git diff --check, com avisos de LF para CRLF.

**Validação humana:**

- [ ] Validar o alinhamento das métricas, responsividade e acessibilidade nos dois idiomas e temas.
- [ ] Concluir revisão independente.

**Decisões e fontes:** Git indica atribuição CC BY 3.0 para seu logo em https://git-scm.com/downloads/logos e política de marca em https://git-scm.com/about/trademark. Consultei https://openai.com/brand/ e https://about.google/brand-resource-center/guidance/. O uso da licença da biblioteca não confirma automaticamente direitos de terceiros.

**Resultado e aprendizado:** centralizei a apresentação das métricas e diferenciei licenças de arquivos e direitos de marca. Os percentuais de sistemas somam 98%; mantive os valores e não atribuí os 2% restantes.

**Limitações e pendências:** preservar a incompatibilidade de astro check com TypeScript, o HTTP 404 de favicon.ico, regressões e revisões independentes pendentes, definição das instalações, distribuição completa dos sistemas e avaliações LilacKeys não verificadas. A duplicidade histórica da MISSÃO 007.1 permanece sem alteração retroativa.

### MISSÃO 009.2.2 | Project Showcase & Component Reusability

**Status:** Parcial; inspeção visual e revisão independente pendentes. **Especialista:** FORGE; modelo solicitado gpt-6.1-terra, effort Medium; efetivos não confirmados.

**Objetivo:** reduzir a densidade do showcase e reutilizar a apresentação de tecnologias.

**Atividades:**

- [x] Centralizei os ícones existentes e criei badges de tecnologias para projetos e Tech Stack.
- [x] Separei indicadores principais e detalhes expansíveis, preservando os valores originais.
- [x] Corrigi checkboxes de validações ainda pendentes.

**Validação técnica:**

- [x] Executei npm run build e confirmei cinco rotas estáticas.
- [ ] Verificar regressões de interação e acessibilidade no navegador.

**Validação humana:**

- [ ] Inspecionar mobile, desktop, temas e idiomas.
- [ ] Solicitar revisão independente na missão 009.3.

**Decisões e aprendizado:** reutilizei ícones locais e details/summary; aprendi a separar os indicadores principais da distribuição detalhada. Para novos projetos, associe tecnologias documentadas em projectTechnologies na Home e use TechnologyBadge.

**Limitações:** preservar pendências do favicon, astro check, licenças de marcas, definição das instalações e distribuição de sistemas que soma 98%.

### MISSÃO 009.2.3 | Disclosure & Metrics Refinement

**Status:** Implementação concluída; inspeção humana e revisão independente pendentes.

**Especialista:** FORGE. **Modelo e effort solicitados:** gpt-6.1-terra, Low; valores efetivos não confirmados.

**Objetivo:** uniformizar os controles expansíveis e tornar as distribuições do LilacKeys mais fáceis de interpretar.

**Atividades:**

- [x] Removi visualmente o marcador nativo e adicionei seta que gira conforme a abertura dos detalhes.
- [x] Apresentei barras individuais de países, idiomas e sistemas usando os valores originais, sem normalizar os 98% de sistemas.
- [x] Mantive a fonte, o período, as ressalvas e a apresentação detalhada do estudo de caso.

**Validação técnica:**

- [x] Executei npm run build e confirmei cinco rotas estáticas.
- [x] Conferi sete barras e a seta no HTML gerado de cada idioma, os estilos no CSS e executei git diff --check.

**Validação humana:**

- [ ] Inspecionar expansão, teclado, temas, idiomas e responsividade no navegador.
- [ ] Solicitar revisão independente na missão 009.3.

**Decisões e resultado:** usei details e summary sem JavaScript adicional, trilhos discretos e texto visível para cada percentual. Mantive as barras decorativas para evitar informação redundante aos leitores de tela.

**Aprendizado:** uma escala comum de 0 a 100% preserva a proporção dos dados e evidencia distribuições incompletas.

**Limitações e pendências:** não confirmei os 2% restantes dos sistemas nem a definição de instalações. Permanecem pendentes inspeção visual, revisão independente, favicon, astro check e condições individuais das marcas.


### MISSÃO 009.2.4 | Technology Badges & Localization

**Status:** Parcial; inspeção visual, revisão independente e ícones adicionais pendentes.
**Especialista:** FORGE. **Modelo e effort solicitados:** gpt-6.1-terra, Low; efetivos não confirmados.
**Objetivo:** padronizar badges e localizar as variações percentuais.

**Atividades:**

- [x] Ajustei alinhamento dos badges e colunas dos projetos sem altura fixa.
- [x] Armazenei as variações como números e formatei duas casas por idioma durante a geração.
- [ ] Confirmar assets e condições de marca dos ícones adicionais antes de integrá-los.
- [x] Registrei a aprovação visual das barras da MISSÃO 009.2.3 informada pelo autor.

**Validação técnica:**

- [x] Executei npm run build e confirmei as cinco rotas.
- [x] Conferi no HTML gerado as duas variações na Home e no estudo de caso em PT-BR e EN.
- [x] Executei git diff --check, com avisos de conversão LF para CRLF.

**Validação humana:**

- [ ] Verificar alinhamento, responsividade, contraste e temas no navegador.
- [ ] Solicitar revisão independente na MISSÃO 009.3.

**Decisões e resultado:** usei alinhamento flex e colunas consistentes, sem altura fixa. Mantive nomes textuais para ícones não confirmados. O portfólio não deve sugerir associação ou endosso das marcas.
**Fontes avaliadas:** https://www.cypress.io/press-kit oferece assets de imprensa; https://playwright.dev/ e https://github.com/microsoft/playwright/blob/main/LICENSE distinguem licença do código e marcas; https://www.w3.org/html/logo/faq.html descreve atribuição CC BY 3.0 para HTML5; https://tailwindcss.com/brand estabelece regras de uso; https://openai.com/brand/ descreve condições para a marca Codex. Não confirmei asset e condições adequadas para Orca ADE ou Manifest V3.
**Aprendizado:** a licença de código ou de um arquivo visual não substitui a análise das regras de marca.
**Limitações e pendências:** ícones novos não integrados; favicon, astro check, regressões, acessibilidade e licenças anteriores continuam pendentes. O build não comprova validação visual.
### MISSÃO 009.3 | Independent Review

**Status:** Planejada. **Especialista:** SENTINEL. **Modelo recomendado:** Terra. **Effort recomendado:** Medium; execução e valores efetivos ainda não confirmados.

**Objetivo:** revisar independentemente a Tech Stack, as métricas e a documentação após autorização.

**Atividades:**

- [ ] Revisar o escopo e as evidências das alterações.

**Validação técnica:**

- [ ] Verificar regressões, assets, fontes e acessibilidade.

**Validação humana:**

- [ ] Aguardar inspeção e aceite do autor.

**Decisão e aprendizado esperado:** farei revisão independente após autorização, distinguindo build de validação visual.

Nos próximos registros de missão, manterei checkboxes de execução e validação.
