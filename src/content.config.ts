import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalUrl = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.url().optional(),
);

const optionalPublicPath = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().regex(/^\/.+/).optional(),
);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    category: z.enum(['game-development']),
    featured: z.boolean().default(false),
    visible: z.boolean().default(true),
    year: z.number().int(),
    summary: z.string().min(1),
    coverImage: optionalPublicPath,
    coverAlt: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    role: z.string().optional(),
    engine: z.string().optional(),
    teamSize: z.number().int().positive().optional(),
    duration: z.string().optional(),
    projectType: z.string().optional(),
    github: optionalUrl,
    demo: optionalUrl,
    video: z.preprocess(
      (value) => (value === '' ? undefined : value),
      z.union([z.url(), z.string().regex(/^\/.+/)]).optional(),
    ),
    gallery: z
      .array(
        z.object({
          src: z.string().regex(/^\/.+/),
          alt: z.string().min(1),
          caption: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects };
