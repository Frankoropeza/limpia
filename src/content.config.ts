import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { FOTOS, type NombreFoto } from "./data/fotos";

const foto = z.enum(Object.keys(FOTOS) as [NombreFoto, ...NombreFoto[]]);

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
    seo: z.string().max(60),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['hogar', 'oficina', 'cocina', 'baño', 'exterior']),
    tags: z.array(z.string()),
    foto,
    foto2: foto,
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(8),
    draft: z.boolean().default(false),
  }).strict(),
});

export const collections = { servicios, testimonios, tips };
