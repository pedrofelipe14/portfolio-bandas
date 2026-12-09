import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const trabajos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/trabajos' }),
  schema: z.object({
    title: z.string(),
    tipo: z.enum(['Flyer', 'Spotify Canvas', 'Logo/Tipografía', 'Merch/Remera', 'Presskit', 'Landing Web', 'Otro']),
    banda: z.string(),
    fecha: z.string().transform((str) => new Date(str)),
    tags: z.array(z.string()).default([]),
    cover: z.string(),
    gallery: z.array(z.string()).default([]),
    spotifyCanvas: z.string().url().optional(),
    instagramPost: z.string().url().optional(),
    behanceUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    cliente: z.string().optional(),
    descripcionCorta: z.string().max(200).optional(),
  }),
});

export const collections = { trabajos };