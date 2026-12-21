import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const actualites = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/actualites' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      category: z.string().default('Communications'),
      // Toutes les catégories de l'article ; `category` reste la principale (filtres, « à lire aussi »)
      categories: z.array(z.string()).optional(),
      author: z.object({ name: z.string(), role: z.string().optional(), bio: z.string().optional(), photo: image().optional() }).optional(),
      cover: image().optional(),
      legacySlug: z.string().optional(),
    }),
});

export const collections = { actualites };
