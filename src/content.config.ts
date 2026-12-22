import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const servicios = defineCollection({
  loader: glob({ base: "./src/content/servicios", pattern: "**/*.{json,yaml,yml}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    price: z.number().optional(),
    frequency: z.enum(['unica', 'semanal', 'quincenal', 'mensual']),
    includes: z.array(z.string()),
    duration: z.string(),
  }).strict(),
});

const testimonios = defineCollection({
  loader: glob({ base: "./src/content/testimonios", pattern: "**/*.{json,yaml,yml}" }),
  schema: z.object({
    name: z.string(),
    company: z.string().optional(),
    rating: z.number().min(1).max(5),
    text: z.string(),
    date: z.string(),
    service: z.string(),
  }).strict(),
});

const tips = defineCollection({
  loader: glob({ base: "./src/content/tips", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['hogar', 'oficina', 'cocina', 'baño', 'exterior']),
    tags: z.array(z.string()),
    draft: z.boolean().default(false),
  }).strict(),
});

export const collections = { servicios, testimonios, tips };
