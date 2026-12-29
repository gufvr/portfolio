
# Gustavo Favero | Portfolio

Meu espaço na internet para compartilhar projetos, experiências, aprendizados e minha evolução profissional em tecnologia.

Site oficial: [gufvr.vercel.app](https://gufvr.vercel.app/).

Atualmente, atuo em suporte técnico e venho construindo minha trajetória em desenvolvimento de software, automação e engenharia de sistemas agênticos.

Acredito que a tecnologia ganha valor quando é utilizada para resolver problemas reais. Por isso, busco transformar necessidades do cotidiano, curiosidades e aprendizados em projetos que possam contribuir tanto para minha evolução quanto para outras pessoas.

## Sobre o projeto

Decidi desenvolver uma nova versão do meu portfólio do zero, buscando uma identidade que representasse melhor meu momento profissional e a direção que quero seguir.

Mais do que apresentar tecnologias e projetos, quero construir um espaço onde possa documentar minha evolução, compartilhar decisões técnicas e demonstrar como aplico meus conhecimentos na prática.

Para isso, escolhi uma abordagem visual minimalista, contemporânea e inspirada em interfaces editoriais, priorizando clareza, acessibilidade e uma experiência de navegação agradável.

## Meus projetos

O portfólio reúne projetos de diferentes momentos da minha trajetória em tecnologia.

### Featured Project


| Projeto                                          | Descrição                                                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| [LilacKeys](https://github.com/gufvr/lilac-keys) | Extensão de produtividade que desenvolvi a partir de uma necessidade real durante minha atuação em suporte técnico. |


### Selected Projects


| Projeto                                           | Descrição                                                                                                         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| [StepScript](https://github.com/gufvr/stepscript) | Extensão que transforma fluxos de navegação em testes para Playwright e Cypress.                                  |
| [QA Quest](https://github.com/gufvr/qa-quest)     | Plataforma educacional gamificada que desenvolvo para explorar e compartilhar conhecimentos em Quality Assurance. |


### Agentic AI Lab


| Projeto | Descrição                                                                                                                                                             |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ATLAS   | Meu ambiente pessoal de desenvolvimento agêntico, estruturado sobre Orca ADE e OpenAI Codex, com agentes especializados, delegação de tarefas e revisão independente. |


### Early Projects


| Projeto                                                             | Descrição                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [ClayTech](https://github.com/gufvr/ClayTech)                       | Projeto extensionista desenvolvido para um cliente real.                        |
| [MB Fisioterapeuta](https://github.com/gufvr/mb-fisioterapeuta)     | Landing page desenvolvida durante meus estudos iniciais de desenvolvimento web. |
| [Eduardo Serralheiro](https://github.com/gufvr/eduardo-serralheiro) | Landing page voltada à apresentação de serviços e presença digital.             |


Cada projeto representa uma etapa diferente do meu aprendizado, desde os primeiros contatos com desenvolvimento web até a criação de ferramentas de produtividade, automação e a exploração de sistemas agênticos.

## Tecnologias utilizadas


| Tecnologia | Finalidade                                      |
| ---------- | ----------------------------------------------- |
| Astro      | Arquitetura e geração de páginas estáticas.     |
| TypeScript | Tipagem e organização do código.                |
| CSS        | Estilização, responsividade, temas e animações. |
| Markdown   | Organização do conteúdo dos projetos.           |
| Node.js    | Ambiente de desenvolvimento.                    |
| Git        | Controle de versão.                             |
| GitHub     | Versionamento e hospedagem do código-fonte.     |


Escolhi uma stack relativamente enxuta para manter o projeto simples, sustentável e fácil de evoluir.

## Funcionalidades

- Interface em português brasileiro e inglês.
- Navegação contextual entre idiomas.
- Temas claro e escuro.
- Persistência da preferência de tema.
- Sincronização com a preferência do sistema.
- Transições suaves entre páginas.
- Microinterações e rolagem suave.
- Estrutura responsiva.
- Coleções de conteúdo tipadas.
- Estudos de caso.
- Espaço dedicado a experimentos com inteligência artificial.
- Respeito à preferência de movimento reduzido do usuário.

## Desenvolvimento agêntico

Este portfólio também faz parte da minha jornada de aprendizado em AI Agent Engineering.

Durante seu desenvolvimento, utilizo o ATLAS, um ambiente de desenvolvimento agêntico que configurei inicialmente sobre Orca ADE e OpenAI Codex. A migração para Codex Desktop teve validação local de delegações nativas; Orca permanece como alternativa de contingência.

Minha arquitetura é composta por um supervisor e seis especialistas:


| Agente   | Responsabilidade                            |
| -------- | ------------------------------------------- |
| ATLAS    | Orquestração e coordenação.                 |
| FORGE    | Desenvolvimento e implementação.            |
| SENTINEL | Qualidade, segurança e revisão de código.   |
| PULSE    | Diagnóstico e resolução de problemas.       |
| NEXUS    | Infraestrutura, DevOps e Cloud.             |
| SCRIBE   | Documentação e organização do conhecimento. |
| MENTOR   | Aprendizado e orientação técnica.           |


Utilizo essa estrutura para experimentar conceitos como:

- Supervisor Pattern.
- Agent Orchestration.
- Context Engineering.
- Intelligent Model Routing.
- Model Escalation.
- Agent Handoff.
- Human-in-the-Loop.
- Code Review.
- Evidence-Based Debugging.

Meu objetivo não é simplesmente utilizar inteligência artificial para gerar código, mas aprender a estruturar processos de desenvolvimento nos quais agentes possam colaborar de maneira organizada, segura e supervisionada.

Continuo responsável pelas decisões do projeto, pela avaliação das implementações e pela aprovação das alterações realizadas.

## Executando localmente

### Pré-requisitos

- Node.js compatível com as dependências do projeto.
- npm.
- Git.

## Estrutura do projeto

```
portfolio/
├── docs/
│   └── roadmap.md
├── src/
│   ├── content/
│   │   └── projects/
│   ├── layouts/
│   ├── pages/
│   │   ├── en/
│   │   └── pt-br/
│   ├── styles/
│   └── content.config.ts
├── AGENTS.md
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Organizei o projeto separando conteúdo, apresentação, estilos e rotas, buscando facilitar sua manutenção e permitir a inclusão de novos projetos sem alterações desnecessárias na arquitetura.

## Internacionalização

O portfólio possui versões em português brasileiro e inglês.

As páginas são organizadas em rotas localizadas:

```
/pt-br/
/en/
```

Busquei preservar o contexto da navegação durante a troca de idioma, permitindo que o visitante permaneça na página que estava visualizando sempre que houver uma versão equivalente disponível.

## Temas e experiência de navegação

Implementei um sistema de temas que considera tanto a preferência do dispositivo quanto a escolha manual do visitante.

Também utilizo o ClientRouter do Astro para proporcionar transições suaves entre páginas, preservando o estado do tema durante a navegação.

As animações respeitam a configuração `prefers-reduced-motion`, permitindo uma experiência mais adequada para pessoas que preferem interfaces com menos movimento.

## Roadmap

Este projeto está em desenvolvimento contínuo e será atualizado conforme minha evolução profissional e técnica.

- Fundação do projeto.
- Identidade visual inicial.
- Internacionalização.
- Dark e Light Mode.
- Organização dos projetos.
- Motion Design.
- Estudo de caso inicial do LilacKeys.
- Screenshots e demonstrações dos projetos.
- Indicadores de impacto do LilacKeys.
- Seção Tech Stack.
- Timeline profissional e acadêmica.
- Visualização da arquitetura ATLAS.
- Engineering Notes.
- Validação de tipagem e revisão técnica final.
- SEO, acessibilidade e desempenho.
- Publicação.

Mantenho o planejamento detalhado no [roadmap do projeto](docs/roadmap.md).

## Desenvolvimento contínuo

Encaro este portfólio como um projeto vivo.

À medida que aprendo novas tecnologias, desenvolvo soluções e exploro diferentes áreas da engenharia de software, pretendo incorporar essas experiências ao projeto.

Não quero apenas apresentar o que construí, mas também compartilhar como construí, quais problemas encontrei e o que aprendi durante o processo.

## Contato

Gustavo Favero

[LinkeDin](https://www.linkedin.com/in/gufvr/)
[GitHub](https://github.com/gufvr)
