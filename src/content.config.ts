import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const identity = {
  id: z.number().int().positive(),
  ulid: z.string().regex(/^[0-9A-HJKMNP-TV-Z]{26}$/, 'ULID harus terdiri dari 26 karakter Crockford Base32.'),
};

const editorial = {
  pubDate: z.string().datetime({ offset: true }),
  updatedDate: z.string().datetime({ offset: true }),
  draft: z.boolean().default(false),
};

const contentBlocks = z.array(z.record(z.string(), z.unknown())).default([]);
const openRecord = z.record(z.string(), z.unknown());

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('page'),
    ...identity,
    pageType: z.enum(['category', 'standard']).default('standard'),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    image: z.string().optional(),
    ...editorial,
    trainingId: z.number().int().positive().optional(),
    blocks: contentBlocks,
  }).passthrough(),
});

const trainings = defineCollection({
  loader: glob({ base: './src/content/trainings', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('training'),
    ...identity,
    trainingSlug: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    categoryIds: z.array(z.number().int().positive()).default([]),
    ...editorial,
    image: z.string().optional(),
    hero: openRecord.optional(),
    trainingId: z.number().int().positive().optional(),
    blocks: contentBlocks,
    related: z.array(z.string()).optional(),
  }).passthrough(),
});

const schedules = defineCollection({
  loader: glob({ base: './src/content/schedules', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('schedule'),
    ...identity,
    scheduleId: z.string().min(1),
    publisherId: z.string().min(1),
    trainingSlug: z.string().min(1),
    batchNo: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    startDate: z.string().min(1),
    endDate: z.string().min(1),
    dateLabel: z.string().min(1),
    timezone: z.string().default('Asia/Jakarta'),
    ...editorial,
    status: z.enum(['scheduled', 'ongoing', 'completed', 'postponed', 'cancelled']),
    registration: openRecord.optional(),
    delivery: openRecord.optional(),
    venue: openRecord.optional(),
    completion: openRecord.optional(),
    sites: z.record(z.string(), openRecord).optional(),
  }).passthrough().refine((data) => Date.parse(data.endDate) >= Date.parse(data.startDate), {
    message: 'Tanggal akhir schedule tidak boleh lebih awal dari tanggal mulai.',
    path: ['endDate'],
  }).refine((data) => Date.parse(data.updatedDate) >= Date.parse(data.pubDate), {
    message: 'updatedDate tidak boleh lebih awal dari pubDate.',
    path: ['updatedDate'],
  }),
});

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({
    type: z.enum(['article', 'brochure']),
    ...identity,
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.string().datetime({ offset: true }),
    updatedDate: z.string().datetime({ offset: true }).optional(),
    author: z.string().min(1),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    trainingId: z.number().int().positive().optional(),
    serviceId: z.number().int().positive().optional(),
    blocks: contentBlocks,
  }).passthrough(),
});

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('service'),
    ...identity,
    serviceSlug: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    ...editorial,
    image: z.string().optional(),
    hero: openRecord.optional(),
    sections: z.array(openRecord).default([]),
    blocks: contentBlocks,
  }).passthrough(),
});

export const collections = { pages, trainings, schedules, articles, services };
