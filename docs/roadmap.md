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

- A Missão 009.6 continua historicamente **BLOCKED** para aceitação integral por cobertura incompleta.
- A implementação 009.6.1 foi revisada em 009.7. A primeira revisão reprovou o tratamento de fragmentos e de cliques especiais. A correção 009.7.1 recebeu **APPROVED WITH NOTES** na rodada 1/2, sem defeito confirmado.
- A correção 009.7.1 preserva fragmentos por existência de ID ou âncora, sem condicionar à visibilidade nem chamar replaceState na entrada atual. FORGE relatou checks e casos de navegador; esses testes ainda não foram validados independentemente.
- O autor relata 14 verificações humanas e um vídeo. A aprovação descrita limita-se ao hero desktop Light Mode em PT e EN e à troca de idioma sem salto nessa condição.
- O teste FORGE com 640 pixels CSS e DPR 2 foi uma aproximação, não zoom real de 200 por cento. A tentativa de ponteiro falhou com InvalidStateError em documento oculto. A hipótese sobre hash anterior não foi confirmada.
- O worker de validação relatou build com cinco rotas e git diff --check aprovado. FORGE também relatou os checks da 009.7.1. SENTINEL não executou esses builds nem validou os testes independentemente.
- O catálogo em src/data/technologies.ts contém 15 tecnologias e 13 entradas com ícone. Cypress e OpenAI Codex permanecem textuais até resolver condições de marca e créditos. As deleções dos sete assets-staging permanecem staged e as cópias locais ainda existem.
- As métricas reportadas para 22/11/2026 a 21/12/2026 incluem 787 instalações e 15 usuários semanais. A definição de instalações e as avaliações do produto seguem sem confirmação. Na distribuição de sistemas, 83 por cento e 15 por cento permanecem como reportados, com 2 por cento sem atribuição confirmada.
- O autor já cadastrou LinkedIn. Vercel ainda não está configurada. Não houve publicação ou release.

## Próximas entregas

- **010 Professional & Academic Timeline**. Status: planejada. Execução: não iniciada. Objetivo: apresentar uma linha do tempo profissional e acadêmica somente com fatos verificáveis.
- **Vercel Preview**. Status: planejada. Execução: Vercel ainda não configurada. Objetivo: preparar uma prévia, sem publicar nesta etapa documental.
- **Favicon e validação publicada**. Status: pendentes. Execução: não iniciada nesta etapa. Objetivo: verificar o favicon, validar uma publicação futura e registrar evidência antes de propor a primeira release pública.
- **011 Engineering Notes**. Status: futura proposta. Execução: não iniciada. Objetivo: definir um espaço para notas de engenharia e novos conteúdos.

## Releases

| Versão proposta | Conteúdo | Status |
| --- | --- | --- |
| v0.1.0 Initial Preview | Prévia inicial do portfólio | Proposta, não publicada. Depende de configurar a Vercel e validar a prévia. |
| v1.0.0 Initial Public Release | Primeira release pública | Proposta, não publicada. Depende de validação publicada e decisão do autor. |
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
| 009 Tech Stack | Catálogo tipado e componente reutilizável | Implementação; inspeção e revisão pendentes. |
| 009.1 Tech Stack Refinement | Categorias, nomes e legibilidade | Refinamentos implementados; inspeção e revisão pendentes. |
| 009.2 Tech Stack Final Polish | Ícones, nomes e documentação | Parcial; condições de marca e validações pendentes. |
| 009.2.1 Final Corrections | Métricas, marca e documentação | Parcial; validação humana ampla e condições de marca pendentes. |
| 009.2.2 Project Showcase & Component Reusability | Densidade e badges reutilizáveis | Implementação registrada; inspeção e revisão pendentes. |
| 009.2.3 Disclosure & Metrics Refinement | Disclosure e barras em escala 0 a 100 por cento | Implementação concluída; aprovação de barras relatada pelo autor. |
| 009.2.4 Technology Badges & Localization | Alinhamento e percentuais localizados | Parcial; aprovação visual limitada a desktop, PT-BR e Light Mode. |
| 009.2.5 Technology Asset Discovery | Fontes, marcas e condições de assets | Investigação concluída; condições de uso pendentes. |
| 009.2.6 Local Technology Asset Integration | Assets elegíveis, badges e imagem Orca ADE | Integração técnica concluída; inspeção humana e revisão pendentes. |
| 009.2.7 Documentation Refactoring | Roadmap, histórico e créditos | Refatoração documental concluída; aceite humano pendente. |
| 009.2.8 Theme-Aware Icon Regression Fix | Fallback de ícones em Dark Mode | Correção implementada; inspeção visual humana pendente. |
| 009.3 Independent Review | Implementação acumulada de 008 a 009.2.8 | **APPROVED WITH NOTES**, limitada à revisão estática. |
| 009.4 Editorial & QA Corrections | Conteúdo bilíngue, QA-005 e QA-006 | Implementada; QA-005/006 registrados como resolvidos. |
| 009.4.1 Decisão editorial do autor | Texto do hero e largura a partir de 1456 pixels | Concluída conforme relato FORGE; inspeção visual manual não realizada. |
| 009.5 Revisão independente SENTINEL | Conteúdo, build, assets e limites de inspeção | **CHANGES REQUESTED**. |
| 009.6 Evidências de histórico, assets e navegador | Histórico, estado de assets, build e método Edge reportado | **BLOCKED** para aceitação integral por cobertura incompleta; parecer histórico preservado. |
| 009.6.1 Implementação de troca de idioma | Primeira implementação do tratamento de fragmentos | Implementação registrada; revisão subsequente em 009.7 reprovou a lógica de fragmentos. |
| 009.7 Revisão da troca de idioma | Revisão da implementação 009.6.1 | Executada; reprovação inicial preservada e seguida pela correção 009.7.1. |
| 009.7.1 Correção e revisão focalizada | Correção FORGE e revisão SENTINEL da navegação | **APPROVED WITH NOTES**, rodada 1/2; casos reportados ainda não validados independentemente. |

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
- [ ] Investigar o favicon.ico HTTP 404.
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