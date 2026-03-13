import { defineCollection, z } from 'astro:content';

const servicios = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    price: z.number().optional(),
    frequency: z.enum(['unica', 'semanal', 'quincenal', 'mensual']),
    includes: z.array(z.string()),
    duration: z.string(),
  }),
});

const testimonios = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    company: z.string().optional(),
    rating: z.number().min(1).max(5),
    text: z.string(),
    date: z.string(),
    service: z.string(),
  }),
});

const tips = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['hogar', 'oficina', 'cocina', 'baño', 'exterior']),
    tags: z.array(z.string()),
    draft: z.boolean().default(false),
  }),
});

export const collections = { servicios, testimonios, tips };
