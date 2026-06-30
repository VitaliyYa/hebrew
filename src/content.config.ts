import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  summary: z.string(),
  order: z.number().default(100),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: baseSchema.extend({
    level: z.string(),
    kind: z.enum(['basic', 'special']),
  }),
});

const materials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/materials' }),
  schema: baseSchema.extend({
    category: z.string(),
    oldUrl: z.url().optional(),
    externalUrl: z.url().optional(),
  }),
});

export const collections = { courses, materials };
