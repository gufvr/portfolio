export type Technology = { name: string; icon?: string };
export const technologies: Record<string, Technology> = {
  "JavaScript": { name: "JavaScript", icon: "/images/tech-stack/javascript.svg" },
  "TypeScript": { name: "TypeScript", icon: "/images/tech-stack/typescript.svg" },
  "Astro": { name: "Astro", icon: "/images/tech-stack/astro.svg" },
  "React": { name: "React", icon: "/images/tech-stack/react.svg" },
  "CSS": { name: "CSS", icon: "/images/tech-stack/css.svg" },
  "Web Components": { name: "Web Components", icon: "/images/tech-stack/webcomponentsdotorg.svg" },
  "Git": { name: "Git", icon: "/images/tech-stack/git.svg" },
  "Vite": { name: "Vite", icon: "/images/tech-stack/vite.svg" },
  "Chrome Extensions": { name: "Chrome Extensions", icon: "/images/tech-stack/googlechrome.svg" },
  "Orca ADE": { name: "Orca ADE" },
  "OpenAI Codex": { name: "OpenAI Codex" },
};
export const technology = (name: string): Technology => technologies[name] ?? { name };
