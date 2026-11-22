import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Projects shown in the Work showcase. `stage` drives the Concept → Build → Pilot → Live tracker.
// Only set a stage the founder has confirmed (C-09: never overstate status).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    statusLabel: z.string(),
    stage: z.enum(['concept', 'build', 'pilot', 'live']),
    year: z.string(),
    category: z.string(),
    summary: z.string(),
    disciplines: z.array(z.string()),
    stack: z.array(z.string()),
    visual: z.enum(['smartslot', 'autobill', 'ailab']),
    tone: z.enum(['green', 'orange', 'blue']),
    linkLabel: z.string(),
    // P-35: cross-link from the engineering view (Work) to the market view (Products).
    productHref: z.string().optional(),
    productLabel: z.string().optional(),
    // Case-study sections (all optional so a project can be published before every section is known).
    problem: z.string().optional(),
    context: z.string().optional(),
    architecture: z.array(z.object({ layer: z.string(), detail: z.string() })).optional(),
    security: z.array(z.string()).optional(),
    next: z.string().optional(),
  }),
});

export const collections = { projects };
