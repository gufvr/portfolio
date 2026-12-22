# Portfolio

Portfólio profissional bilíngue de Gustavo Favero, feito para apresentar projetos, experiência e direção de aprendizado em software e engenharia de agentes de IA. O conteúdo deve permanecer verificável; dados sem fonte confirmada não são publicados como fatos.

## Objetivo

Apresentar projetos e seus estudos de caso em português brasileiro e inglês, com páginas estáticas, navegação acessível e temas claro e escuro.

## Stack e pré-requisitos

- Astro 7 e TypeScript 7, declarados em `package.json`.
- Node.js e npm compatíveis com as versões instaladas de Astro e TypeScript. O projeto não fixa uma versão mínima própria.

## Instalação e execução

```sh
npm install
npm run dev
```

O servidor de desenvolvimento informa o endereço local no terminal.

## Build

```sh
npm run build
npm run preview
```

O build estático é gerado em `dist/`.

## Estrutura

- `src/pages/`: rotas localizadas.
- `src/layouts/`: layout compartilhado, home e estudo de caso.
- `src/content/projects/`: conteúdo Markdown dos projetos.
- `src/content.config.ts`: coleção e schema tipado.
- `src/styles/`: CSS global, temas, motion e responsividade.
- `docs/roadmap.md`: pendências e próximos passos conhecidos.

## Internacionalização

As rotas `/pt-br/` e `/en/` têm páginas correspondentes para Home e LilacKeys. O seletor de idioma aponta para a página equivalente quando disponível e mantém query e fragmento atuais.

## Temas e navegação

O layout usa o `ClientRouter` do Astro. O tema manual é salvo em `localStorage`; sem escolha manual, a preferência do sistema define o tema e suas mudanças são acompanhadas durante a sessão. A transição copia o tema para o documento de destino antes da troca. A delegação de eventos mantém o botão funcional após substituições do corpo.

O CSS mantém transições de página e microinterações e respeita `prefers-reduced-motion`.

## Conteúdo e projetos

Os projetos são registros Markdown validados por uma coleção Astro. Categoria e ordem controlam sua apresentação. Links opcionais de GitHub, publicação e estudo de caso vêm dos dados do projeto; um estudo de caso só aparece quando há destino localizado definido. LilacKeys é atualmente o projeto em destaque.

## Decisões e estado

A aplicação usa geração estática, CSS nativo e conteúdo separado das páginas. Não há framework de UI adicional declarado. O build atual gera cinco rotas: raiz, Home e LilacKeys em PT-BR e EN. Métricas, capturas e favicon continuam pendentes de confirmação ou implementação conforme o [roadmap](docs/roadmap.md).
