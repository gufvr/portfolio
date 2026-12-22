import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema: z.object({ title: z.string(), category: z.enum(['featured','selected','lab','early']), order: z.number(), caseStudy: z.object({ 'pt-br': z.string(), en: z.string() }).optional(), github: z.string().url().optional(), live: z.string().url().optional(), pt: z.string(), en: z.string() }) });
export const collections = { projects };
