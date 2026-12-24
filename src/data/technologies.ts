export type Technology = { name: string; icon?: string; darkIcon?: string };
export const technologies: Record<string, Technology> = {
  "HTML": { name: "HTML", icon: "/images/tech-stack/html5.svg" },
  "Playwright": { name: "Playwright", icon: "/images/tech-stack/playwright.svg" },
  "Cypress": { name: "Cypress" },
  "Tailwind CSS": { name: "Tailwind CSS", icon: "/images/tech-stack/tailwind-css.svg" },
  "Orca ADE": { name: "Orca ADE", icon: "/images/tech-stack/orca-ade.png" },
  "JavaScript": { name: "JavaScript", icon: "/images/tech-stack/javascript.svg" },
  "TypeScript": { name: "TypeScript", icon: "/images/tech-stack/typescript.svg" },
  "Astro": { name: "Astro", icon: "/images/tech-stack/astro.svg" },
  "React": { name: "React", icon: "/images/tech-stack/react.svg" },
  "CSS": { name: "CSS", icon: "/images/tech-stack/css.svg" },
  "Web Components": { name: "Web Components", icon: "/images/tech-stack/webcomponentsdotorg.svg" },
  "Git": { name: "Git", icon: "/images/tech-stack/git.svg" },
  "Vite": { name: "Vite", icon: "/images/tech-stack/vite.svg" },
  "Chrome Extensions": { name: "Chrome Extensions", icon: "/images/tech-stack/googlechrome.svg" },
  "OpenAI Codex": { name: "OpenAI Codex" },
};
export const technology = (name: string): Technology => technologies[name] ?? { name };
