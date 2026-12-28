# Portfolio | Créditos de assets

Este documento centraliza procedência e condições conhecidas. Semelhança visual ou download não comprovam origem individual. O [roadmap](roadmap.md) acompanha pendências; o [development log](development-log.md) registra decisões.

## Ícones existentes
A MISSÃO 009.2 registrou nove SVGs locais originados da biblioteca comunitária [Simple Icons](https://github.com/simple-icons/simple-icons): JavaScript, TypeScript, Astro, React, CSS, Web Components, Git, Vite e Google Chrome (representação de Chrome para Chrome Extensions).

- A licença geral da biblioteca não concede automaticamente direitos de terceiros sobre marcas. Consultar o [disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) e as regras individuais.
- O ícone Google Chrome é comunitário, não um logo específico da API Chrome Extensions.
- A origem exata de cada arquivo e referências externas não foram novamente verificadas nesta missão; condições individuais seguem pendentes.

### Git
A documentação anterior atribui o logo a Jason Long sob CC BY 3.0. O ícone local é descrito como distribuição Simple Icons; licença de arquivo e direitos de marca são separados.

- Atribuição registrada no site: Jason Long.
- Referências registradas: [Git community logos](https://git-scm.com/community/logos) e [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- O crédito existente no rodapé foi mantido; sua apresentação visual não foi inspecionada nesta etapa.

## Seis assets fornecidos pelo autor
O autor informou as fontes de aquisição dos arquivos; essa declaração não substitui a confirmação das condições de marca.

| Tecnologia | Arquivo fornecido | Referência documentada | Situação |
|---|---|---|---|
| HTML5 | html.svg | [W3C logo](https://www.w3.org/html/logo/) e [FAQ](https://www.w3.org/html/logo/faq.html) | Integrado como html5.svg; origem W3C declarada pelo autor, CC BY 3.0 com atribuição pública. |
| Playwright | playwright.svg | [SVG oficial](https://github.com/microsoft/playwright.dev/blob/main/static/img/playwright-logo.svg); [LICENSE do repositório](https://github.com/microsoft/playwright.dev/blob/main/LICENSE) | Repositório publica conteúdo sob CC BY 4.0; arquivo é distribuído sem alteração. Marcas não são licenciadas pelo CC. Uso identificativo, sem sugerir endosso; crédito e links em [avisos públicos](../public/asset-attributions.txt). |
| Cypress | cypress-light.svg, cypress-dark.svg (mantidos em assets-staging) | [Cypress Press Kit](https://www.cypress.io/press-kit); [termos do site](https://www.cypress.io/terms-of-use) | Os termos dizem que marcas Cypress só podem ser usadas publicamente com permissão (seção 2). Nenhuma permissão foi fornecida; não publiquei os SVGs e mantive Cypress textual. |
| Tailwind CSS | tailwind-css.svg | [Brand assets e diretrizes](https://tailwindcss.com/brand) | Asset da fonte oficial. Orientação permite usos informativos como artigos/tutoriais e proíbe confusão ou aparência de vínculo/endosso. Usado como identificação de tecnologia, sem alteração; não há licença de arquivo separada indicada na página. |
| Orca ADE | orca-ade.png | [ícone no repositório](https://github.com/stablyai/orca/blob/main/resources/build/icon.png); [MIT License](https://github.com/stablyai/orca/blob/main/LICENSE) | Arquivo redimensionado localmente de 1024 × 1024/361.480 bytes para 72 × 72/3.951 bytes; original preservado. O LICENSE do repositório declara MIT e copyright Lovecast Inc.; não encontrei política separada de marca. Uso identificativo sem alegação de endosso, com aviso público. |
| OpenAI Codex | openai-codex.svg (mantido apenas em assets-staging) | [Dashboard Icons](https://dashboardicons.com/icons/openai); [licença Dashboard Icons](https://dashboardicons.com/license); [diretrizes OpenAI](https://openai.com/brand/) | Apache 2.0 cobre o arquivo da biblioteca, não a marca. Diretrizes OpenAI vedam variantes não aprovadas e recoloração; como a variante comunitária e contraste no Dark Mode não foram confirmados, mantive o item textual e não publiquei o SVG. |

HTML5, Playwright, Tailwind CSS e Orca ADE estão integrados em `public/images/tech-stack`. Cypress e OpenAI Codex permanecem textuais; os SVGs fornecidos continuam em `assets-staging`, fora da distribuição pública. Não inferir licença de marca pela licença de código ou do arquivo.

## HTML5
A FAQ do W3C informa CC BY 3.0 e atribuição para o logo HTML5. O autor declarou origem W3C; o arquivo foi integrado com atribuição pública, sem comparação direta com a fonte.

## Manifest V3
Manifest V3 é uma versão da especificação de extensões Chromium, não uma marca investigada. Mantive em texto.

## Registro
- 009.2 registrou os ícones comunitários e a distinção entre biblioteca e marca.
- 009.2.6 manteve o crédito Git; posteriormente integrou HTML5.
- 009.2.7 consolidou estas notas sem modificar imagens ou pesquisar fontes novas.

## Integração HTML5
O autor declarou que html.svg foi obtido em https://www.w3.org/html/logo/downloads/HTML5_Badge.svg. Integrei como html5.svg sem modificar o arquivo, com crédito público ao W3C e licença CC BY 3.0: https://www.w3.org/html/logo/faq.html. A comparação direta com a fonte não foi possível nesta execução.

## Favicon
O autor forneceu `public/favicon.png` como arte GF gerada com apoio de IA e aprovada por ele. `public/favicon.ico` e `public/apple-touch-icon.png` são derivados locais dessa arte; não registrei fonte externa ou licença de terceiros para esses arquivos. A inspeção visual final do favicon em navegador nos tamanhos 16, 32 e 48 px permanece pendente.

## Imagem social
O autor forneceu `public/og-image.png`, imagem gerada com apoio de IA e aprovada por ele. O arquivo foi redimensionado para 1200 × 630 px e tem 492677 bytes. Não foi informada fonte externa nem licença de terceiros; publicação em produção e inspeção visual independente permanecem pendentes.

## Avisos acessíveis na distribuição
As atribuições do HTML5 e Git continuam no rodapé. Os avisos de Playwright (CC BY 4.0) e Orca ADE (MIT) estão em [`public/asset-attributions.txt`](../public/asset-attributions.txt), linkado no rodapé. Tailwind é identificado sem sugerir afiliação. Cypress permanece textual por falta da permissão de uso público exigida por seus termos.
