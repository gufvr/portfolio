# Portfolio | Roadmap

Acompanho estado, entregas e releases planejadas. Distingo implementação, checks técnicos, revisão independente e validação humana.

## Direção do projeto

Evoluo um portfólio estático em Astro e TypeScript, com CSS nativo, conteúdo equivalente em PT-BR e EN, temas claro e escuro e suporte a movimento reduzido. Mantenho fatos profissionais verificáveis, preservo a versão anterior e não uso build como prova de interação ou aprovação visual.

## Documentação

- [README](../README.md): apresentação, estrutura e execução do projeto.
- [Roadmap](roadmap.md): estado, entregas, releases, histórico e backlog.
- [Development Log](development-log.md): especialistas, modelos, diagnósticos, testes, resultados e limites por missão.
- [Créditos de assets](asset-credits.md): fontes, atribuições e condições de uso.

## Estado atual

- Segundo o autor, o ciclo 009 foi consolidado em seis commits. Antes da Missão 010, `main` estava sincronizada com `origin/main`, limpa no checkpoint `7283986`.
- A revisão estática independente da 009.7.1 recebeu **APPROVED WITH NOTES**, sem defeitos confirmados. A cobertura de navegador reportada por FORGE não foi repetida por SENTINEL; voltar/avançar, Cmd no macOS, Alt-download e validações completas de case/CTA continuam pendentes.
- As Missões 010.3, 010.4 e 010.4.1 estão concluídas localmente. Na 010.4.1, o build local gerou cinco rotas e os metadados foram verificados; SENTINEL emitiu **APPROVED WITH NOTES**.
- O Preview foi reportado como Ready na 010.4.3. O autor forneceu auditorias Mobile e Desktop e confirmou a inspeção visual e funcional, a conferência do checklist e o aceite explícito, sem impedimentos no escopo. O sitemap é estático e exige manutenção manual quando as rotas mudarem.
- Cypress e OpenAI Codex continuam textuais enquanto condições de marca e créditos não forem resolvidas. A definição das 787 instalações, avaliações do produto e 2 por cento sem atribuição de sistemas seguem sem confirmação.
- O autor reportou o Production Acceptance **17/17**, deploy Ready e ausência de impedimentos visuais ou funcionais em [gufvr.vercel.app](https://gufvr.vercel.app/). A API pública do GitHub confirma a publicação v1.0.0 em 28/12/2026, horário de Brasília; as métricas Lighthouse e o aceite de produção continuam identificados como relatos do autor.
- A tag local `v1.0.0` aponta para `aa624e5`. O GitHub confirma o PR #3 integrado em `main` no merge `d36f190`; a cópia local de `main` continua em `aa624e5` e está dois commits atrás. Não atualizei referências locais.
- A Missão 010.5 Motion Foundations mantém o parecer **APPROVED WITH NOTES** de SENTINEL para A/B após revisão estática e o build de cinco rotas anteriormente relatado. Para Phase C, o autor relata aceite localhost dos seis critérios; esta etapa SCRIBE fez leitura estática, sem validação independente em browser. O reveal escalonado permanece condicionado a `prefers-reduced-motion: no-preference`, com conteúdo visível como fallback. Phase D não foi iniciada; 011 e 012 permanecem no backlog e v1.1.0 não foi publicada.
- O controle BackToTop foi incluído no `Layout` compartilhado de Home e Case. Conforme informado para esta etapa, SENTINEL emitiu **APPROVED** em revisão estática, houve relato de build com cinco rotas e o autor confirmou o funcionamento geral em localhost. Os cenários especializados de eventos/foco não foram reproduzidos independentemente em browser. Hero permaneceu inalterado; Spotlight não foi implementado nem rejeitado. 011/012 continuam preservadas e v1.1.0 segue não publicada.

## Próximas entregas

- **011 Engineering Notes**. Pós-release, proposta sem implementação. Reavaliar finalidade, relevância, nomes PT-BR/EN, navegação, formato e conteúdo real antes de definir a entrega.
- **012 Agentic AI Lab Expansion**. Pós-release, proposta sem implementação. Estudar ATLAS, especialistas, delegação, contexto, supervisão, governança, modelos e custos, experimentos, limites e migração como estudo de caso.

## Releases

| Versão proposta | Conteúdo | Status |
| --- | --- | --- |
| v0.1.0 Initial Preview | Prévia inicial do portfólio | Proposta, não publicada. Depende de configurar a Vercel e validar a prévia. |
| v1.0.0 Initial Public Release | Primeira release pública | Publicada em 28/12/2026 (BRT); publicação confirmada pela API do GitHub. O aceite de produção 17/17 e Lighthouse foram informados pelo autor. |
| v1.1.0 Engineering Notes | Engineering Notes e novos conteúdos | Proposta futura, não publicada e sem início de implementação. |

## Histórico de missões

| Missão | Entrega | Status |
| --- | --- | --- |
| 000 Project Initialization | Novo portfólio e preservação da publicação anterior | Concluída. |
| 001 Discovery | Escopo, stack, conteúdo e direção visual | Concluída; efetivos não registrados. |
| 002 Content & Briefing | Projetos, narrativa, ATLAS e métricas | Concluída; efetivos não registrados. |
| 003 Project Foundation | Base Astro, coleções, rotas e tema | Implementação e primeira inspeção visual relatadas. |
| 004 Visual Refinement | Identidade, navegação e movimento | Implementação registrada; diagnóstico encaminhado. |
| 005 Motion Troubleshooting | Diagnóstico de animações e preferência do sistema | Causa ambiental identificada e validação relatada. |
| 006 Theme Lifecycle Fix | Persistência e ciclo de tema no ClientRouter | Correção e validação humana relatadas. |
| 007 Foundation Review | QA-001 a QA-004 | Revisão inicial sem achados críticos ou altos. |
| 007.1 Foundation Corrections | Rotas, query, fragmento, tema e destino de case | Implementação registrada; testes humanos pendentes. |
| 007.2 Targeted Review | Correções de QA-001 a QA-004 | **APPROVED WITH NOTES**; validações humanas pendentes. |
| 008 Project Showcase | LilacKeys, capturas, expansão e métricas | Implementação e inspeção mobile/desktop relatadas pelo autor. |
| 009 Ciclo Tech Stack, conteúdo e navegação | Entregas 009 a 009.7.1, consolidadas em seis commits segundo o autor | 009.7.1 **APPROVED WITH NOTES** em revisão estática independente; sem defeitos confirmados, com validações de navegador ainda pendentes. |
| 010 Professional & Academic Timeline | Timeline bilíngue profissional e acadêmica | **APPROVED WITH NOTES** após revisão estática independente; build e Edge são evidências FORGE, não reexecutadas por SENTINEL. Tab sequencial e inspeção visual pendentes. |
| 010.1 External Links Behavior | Links externos em nova guia com `noopener noreferrer` | FORGE reportou auditoria de 50 links nas cinco rotas; um caso Edge confirmou nova página externa e CTA interno na página atual. Inspeção visual e revisão independente pendentes. |
| 010.3 Favicon | ICO regenerado com transparência e referências ICO/PNG versionadas como `v=3` | Concluída; inspeção visual no navegador em 16/32/48 px e validação publicada seguem pendentes. |
| 010.4 SEO pré-release | Metadados, robots e sitemap estático | Concluída; SENTINEL verificou independentemente build e cinco páginas e emitiu **APPROVED WITH NOTES**. Sem navegador ou auditoria dedicada de acessibilidade/desempenho; imagem social própria e manutenção manual do sitemap pendentes. |
| 010.4.1 Imagem social | Imagem social fornecida pelo autor, gerada com IA e aprovada; metadados sociais | Concluída localmente; build com cinco rotas e metadados verificados; SENTINEL **APPROVED WITH NOTES**. Produção e inspeção visual independente pendentes. |
| 010.4.2 Validação pré-release | Build, navegação, temas e recursos locais | **APPROVED WITH NOTES** para validação local, com lacunas de acessibilidade, desempenho, inspeção visual e publicação. Aceite humano pendente. |
| 010.4.3 Validação do Preview | Preview Ready e Lighthouse Mobile e Desktop reportados pelo autor | **APPROVED** para o escopo do Preview. O autor confirmou a inspeção visual e funcional, o checklist e o aceite explícito. Verificações de produção permanecem futuras. |
| 010.5 Motion Foundations | Fases A/B e Phase C de reveals de seção com rolagem, foco e limpeza de ciclo de página | A/B: **APPROVED WITH NOTES** de SENTINEL após revisão estática; build de cinco rotas relatado, browser/WAAPI não testados. Phase C: autor relata aceite dos seis critérios localhost; leitura estática SCRIBE, sem browser independente. Phase D não iniciada. |
| Release v1.0.0 Production Sign-off | Integração, deploy e Production Acceptance reportados pelo autor | **APPROVED** para prontidão. Release e tag aguardam autorização. |

A evidência detalhada, a autoria, os modelos, os diagnósticos, os testes e seus limites estão no [Development Log](development-log.md). A execução de uma missão não implica publicação.

## Backlog

### Navegação e acessibilidade
- [ ] Validar independentemente os casos de 009.7.1, inclusive hash válido fora da viewport, hash inexistente, Ctrl ou clique do meio, query e cancelamento.
- [ ] Testar voltar e avançar com hash e query antes e depois da troca de idioma.
- [ ] Testar Cmd no macOS, Alt-download, nova aba, tema claro, páginas de case e CTA.
- [ ] Investigar o risco residual de fragmentos especiais ou de texto e o estado se a navegação falhar.
- [ ] Verificar foco, tema e posição depois da navegação e testar listeners em transições ClientRouter repetidas.
- [ ] Validar teclado, leitores de tela, movimento reduzido, PT-BR, EN e ambos os temas.
- [ ] Inspecionar visualmente darkIcon explícito e o fallback em ambos os temas.
- [ ] Distinguir zoom real de 200 por cento de aproximações de CSS viewport e DPR.

### Qualidade, conteúdo e métricas
- [ ] Resolver o bloqueio de astro check e registrar a validação de tipos sem instalar ou mudar dependências sem autorização.
- [ ] Inspecionar no navegador a legibilidade do favicon em 16, 32 e 48 px.
- [ ] Confirmar a definição das 787 instalações, as avaliações do LilacKeys e os 2 por cento sem atribuição de sistemas.
- [ ] Atualizar capturas somente com evidência e autorização.

### Assets, créditos e publicação
- [ ] Confirmar as condições de uso e créditos dos ícones comunitários, Cypress e OpenAI Codex.
- [ ] Reavaliar os créditos de assets-staging antes de confirmar em commit as sete deleções staged.
- [ ] Verificar referências externas em SVGs, paths, contraste, temas e responsividade antes de publicação.
- [ ] Configurar a Vercel e validar uma prévia antes de propor uma publicação.

## Manutenção

- Registro experiência, formação, métricas e afirmações profissionais somente com fontes verificáveis.
- Distingo implementação, build, inspeção estática, revisão independente, relatos de navegador e verificação humana.
- Registro modelos solicitados e efetivos separadamente. Não infiro valores ausentes.
- Mantenho versões PT-BR e EN equivalentes, acessibilidade, temas e movimento reduzido.
- Preservo atribuições e condições de marca. A licença do arquivo não implica licença da marca.
- Preservo mudanças staged e unstaged. Não faço stage, commit, push, descarte ou mudança de configuração sem autorização.
- Amplio aprovação visual somente quando o autor confirmar a nova condição.
