import { technology, type Technology } from './technologies';
export type TechGroup = { title: { pt: string; en: string }; items: Technology[]; learning?: boolean };

export const techStack: TechGroup[] = [
  { title: { pt: 'Linguagens', en: 'Languages' }, items: [technology('JavaScript'), technology('TypeScript')] },
  { title: { pt: 'Front-end', en: 'Front-end' }, items: [technology('HTML'), technology('CSS'), technology('Astro'), technology('React'), technology('Tailwind CSS'), technology('Web Components')] },
  { title: { pt: 'Testes e automação', en: 'Testing & Automation' }, items: [technology('Playwright'), technology('Cypress')], learning: true },
  { title: { pt: 'Ferramentas e plataformas', en: 'Tools & Platforms' }, items: [technology('Git'), technology('Vite'), technology('Chrome Extensions')] },
  { title: { pt: 'Engenharia agêntica', en: 'Agentic Engineering' }, items: [technology('Orca ADE'), technology('OpenAI Codex')], learning: true },
];
