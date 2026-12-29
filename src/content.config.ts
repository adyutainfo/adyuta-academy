import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { organization } from './lib/organization';

const identity = {
  id: z.number().int().positive(),
  ulid: z.string().regex(/^[0-9A-HJKMNP-TV-Z]{26}$/, 'ULID harus terdiri dari 26 karakter Crockford Base32.'),
};

const editorial = {
  pubDate: z.string().datetime({ precision: 0 }),
  updatedDate: z.string().datetime({ precision: 0 }),
  draft: z.boolean().default(false),
};

const metaDescription = z.string().trim().min(1).optional();


function isValidScheduleDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match) return false;

  const [, yearText, monthText, dayText, hourText, minuteText, secondText, , offset] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const calendarDate = new Date(0);
  calendarDate.setUTCHours(0, 0, 0, 0);
  calendarDate.setUTCFullYear(year, month - 1, day);

  if (
    calendarDate.getUTCFullYear() !== year ||
    calendarDate.getUTCMonth() !== month - 1 ||
    calendarDate.getUTCDate() !== day
  ) return false;

  if (hourText === undefined) return true;

  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = secondText === undefined ? 0 : Number(secondText);
  if (hour > 23 || minute > 59 || second > 59) return false;

  if (offset && offset !== 'Z') {
    const offsetHours = Number(offset.slice(1, 3));
    const offsetMinutes = Number(offset.slice(4, 6));
    if (offsetHours > 14 || offsetMinutes > 59 || (offsetHours === 14 && offsetMinutes !== 0)) return false;
  }

  return !Number.isNaN(Date.parse(value));
}

function isIanaTimezone(value: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

const scheduleDate = z.string().refine(
  isValidScheduleDate,
  'Tanggal schedule harus berupa tanggal kalender ISO 8601 atau datetime dengan zona waktu.',
);

const contentBlocks = z.array(z.record(z.string(), z.unknown())).default([]);
const openRecord = z.record(z.string(), z.unknown());
const blockImage = z.object({
  src: z.string().trim().min(1),
  alt: z.string().trim().min(1),
});
const processImage = blockImage.extend({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
const featuredImage = blockImage.optional();
const serviceBlocks = z.array(z.record(z.string(), z.unknown()).superRefine((block, ctx) => {
  if (block.type !== 'article-process' || block.image === undefined) return;
  if (!processImage.safeParse(block.image).success) {
    ctx.addIssue({ code: 'custom', message: 'Gambar article-process wajib memiliki src, alt, width, dan height.' });
  }
})).default([]);

const nonEmptyBlockText = z.string().trim().min(1, 'Teks block tidak boleh kosong.');
const sectionId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const eyebrow = nonEmptyBlockText.optional();
const optionalDescription = nonEmptyBlockText.optional();

const summaryItem = z.object({
  label: nonEmptyBlockText,
  value: nonEmptyBlockText,
  detail: optionalDescription,
}).passthrough();

const contentItem = z.object({
  title: nonEmptyBlockText,
  description: optionalDescription,
}).passthrough();

const faqItem = z.object({
  question: nonEmptyBlockText,
  answer: nonEmptyBlockText,
}).passthrough();

const heroSegment = z.object({
  text: z.string().min(1),
  emphasis: z.boolean().default(false),
}).passthrough();

const howToStep = z.object({
  name: nonEmptyBlockText,
  text: nonEmptyBlockText,
}).passthrough();

const homeLink = z.object({
  label: nonEmptyBlockText,
  href: z.string().min(1),
}).passthrough();

const homeExploreCard = z.object({
  title: nonEmptyBlockText,
  description: nonEmptyBlockText,
  action: nonEmptyBlockText,
  href: z.string().min(1),
}).passthrough();

const trainingBlocks = z.array(z.discriminatedUnion('type', [
  z.object({
    type: z.literal('training-detail-intro'),
    component: z.literal('ocla-notice-panel').optional(),
    id: sectionId,
    variant: z.enum(['notice']),
    eyebrow,
    noticeTitle: nonEmptyBlockText,
    noticeDescription: nonEmptyBlockText,
  }).passthrough(),
  z.object({
    type: z.literal('training-summary'),
    component: z.literal('ocla-metric-grid').optional(),
    id: sectionId,
    variant: z.enum(['cards']),
    eyebrow,
    title: nonEmptyBlockText,
    items: z.array(summaryItem).min(1),
  }).passthrough(),
  z.object({
    type: z.literal('training-content-section'),
    component: z.enum(['ocla-editorial-list', 'cerry-card-grid', 'ocla-numbered-list', 'cerry-risk-grid', 'cerry-audience-grid', 'ocla-requirements-checklist', 'cerry-legal-references', 'cerry-program-outcomes', 'ocla-program-brief', 'ocla-objective-path', 'editorial-list', 'feature-grid', 'numbered-list', 'two-column', 'risk-grid', 'learning-path', 'compact-list', 'objective-path']).optional(),
    id: sectionId,
    variant: z.enum(['default', 'cards', 'numbered', 'two-column', 'risk-grid', 'learning-path', 'compact-list']),
    eyebrow,
    title: nonEmptyBlockText,
    description: optionalDescription,
    items: z.array(contentItem).min(1),
  }).passthrough(),
  z.object({
    type: z.literal('training-faq'),
    component: z.literal('cerry-accordion').optional(),
    id: sectionId,
    variant: z.enum(['accordion']),
    eyebrow,
    title: nonEmptyBlockText,
    description: optionalDescription,
    items: z.array(faqItem).min(1),
  }).passthrough(),
  z.object({
    type: z.literal('training-schedule-list'),
    component: z.literal('ocla-schedule-grid').optional(),
    id: sectionId,
    variant: z.enum(['cards']),
    eyebrow,
    title: nonEmptyBlockText,
    emptyMessage: optionalDescription,
  }).passthrough(),
  z.object({
    type: z.literal('training-cta'),
    component: z.literal('cerry-contact-banner').optional(),
    id: sectionId,
    variant: z.enum(['banner']),
    eyebrow,
    title: nonEmptyBlockText,
    description: optionalDescription,
    actionLabel: optionalDescription,
  }).passthrough(),
])).default([]);

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('page'),
    ...identity,
    pageType: z.enum(['category', 'standard']).default('standard'),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    metaDescription,
    image: z.string().optional(),
    hero: z.object({
      eyebrow: nonEmptyBlockText,
      titleSegments: z.array(heroSegment).min(1),
      lead: nonEmptyBlockText,
      imageAlt: nonEmptyBlockText,
      ctas: z.array(homeLink).min(2),
      searchLabel: nonEmptyBlockText,
      searchPlaceholder: nonEmptyBlockText,
      searchButton: nonEmptyBlockText,
      searchButtonAria: nonEmptyBlockText,
    }).optional(),
    faq: z.array(faqItem).default([]),
    howTo: z.object({
      name: nonEmptyBlockText,
      steps: z.array(howToStep).min(1),
    }).optional(),
    home: z.object({
      definition: z.object({
        eyebrow: nonEmptyBlockText,
        titleSegments: z.array(heroSegment).min(1),
        description: nonEmptyBlockText,
        footer: z.array(nonEmptyBlockText).min(1),
      }),
      intro: z.object({
        eyebrow: nonEmptyBlockText,
        title: nonEmptyBlockText,
        lead: nonEmptyBlockText,
        link: homeLink,
      }),
      knowledge: z.object({
        imageAlt: nonEmptyBlockText,
        eyebrow: nonEmptyBlockText,
        titleSegments: z.array(heroSegment).min(1),
        description: nonEmptyBlockText,
        link: homeLink,
      }),
      catalogue: z.object({
        coverAlt: nonEmptyBlockText,
        coverAriaLabel: nonEmptyBlockText,
        coverLabel: nonEmptyBlockText,
        eyebrow: nonEmptyBlockText,
        titleSegments: z.array(heroSegment).min(1),
        lead: nonEmptyBlockText,
        button: homeLink,
      }),
      explore: z.object({
        eyebrow: nonEmptyBlockText,
        title: nonEmptyBlockText,
        description: nonEmptyBlockText,
        cards: z.array(homeExploreCard).min(3),
      }),
      articles: z.object({
        eyebrow: nonEmptyBlockText,
        title: nonEmptyBlockText,
        description: nonEmptyBlockText,
      }),
      schedule: z.object({
        eyebrow: nonEmptyBlockText,
        title: nonEmptyBlockText,
        intro: nonEmptyBlockText,
        link: homeLink,
        emptyTitle: nonEmptyBlockText,
        emptyLink: homeLink,
      }),
      faqHowto: z.object({
        faqEyebrow: nonEmptyBlockText,
        faqTitle: nonEmptyBlockText,
        howtoEyebrow: nonEmptyBlockText,
        howtoTitle: nonEmptyBlockText,
      }),
      closing: z.object({
        eyebrow: nonEmptyBlockText,
        title: nonEmptyBlockText,
        description: nonEmptyBlockText,
        button: homeLink,
      }),
    }).optional(),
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
    metaDescription,
    categoryIds: z.array(z.number().int().positive()).default([]),
    ...editorial,
    featuredImage,
    image: z.string().optional(),
    hero: openRecord.optional(),
    trainingId: z.number().int().positive().optional(),
    blocks: trainingBlocks,
    related: z.array(z.string()).optional(),
  }).passthrough(),
});

const schedules = defineCollection({
  loader: glob({ base: './src/content/schedules', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('schedule'),
    ...identity,
    scheduleId: z.string().min(1),
    scheduleSlug: z.string().min(1),
    publisherId: z.string().min(1),
    trainingSlug: z.string().min(1),
    trainingId: z.number().int().positive(),
    batchNo: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().min(1),
    pageTitle: z.string().trim().min(1).optional(),
    description: z.string().min(1),
    metaDescription,
    startDate: scheduleDate,
    endDate: scheduleDate,
    dateLabel: z.string().min(1),
    timezone: z.string().default('Asia/Jakarta').refine(isIanaTimezone, 'Timezone harus berupa nama zona waktu IANA yang valid.'),
    ...editorial,
    status: z.enum(['scheduled', 'ongoing', 'completed', 'postponed', 'cancelled']),
    registration: openRecord.optional(),
    delivery: openRecord.optional(),
    venue: openRecord.optional(),
    source: z.enum(['training', 'paa']).optional(),
    month: z.string().optional(),
    program: z.string().optional(),
    days: z.string().optional(),
    duration: z.string().optional(),
    field: z.string().optional(),
    jp: z.string().optional(),
    note: z.string().optional(),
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
    pubDate: z.string().datetime({ precision: 0 }),
    updatedDate: z.string().datetime({ precision: 0 }),
    author: z.string().min(1),
    metaDescription,
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    definedTerm: z.object({
      name: z.string().trim().min(1),
      description: z.string().trim().min(1),
    }),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    images: z.array(z.object({
      src: z.string().trim().min(1),
      alt: z.string().trim().min(1),
    })).default([]),
    trainingId: z.number().int().positive().optional(),
    serviceId: z.number().int().positive().optional(),
    areaServed: z.union([
      z.literal(organization.areaServed),
      z.object({ type: z.enum(['AdministrativeArea', 'City']), name: z.string().trim().min(1) }),
      z.array(z.object({ type: z.enum(['AdministrativeArea', 'City']), name: z.string().trim().min(1) })).min(1),
    ]).optional(),
    relatedArticleIds: z.array(z.number().int().positive()).default([]),
    blocks: contentBlocks,
  }).passthrough(),
});

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: z.object({
    type: z.literal('service'),
    ...identity,
    serviceSlug: z.string().min(1),
    parentSlug: z.string().min(1).optional(),
    slug: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    metaDescription,
    ...editorial,
    featuredImage,
    image: z.string().optional(),
    hero: openRecord.optional(),
    sections: z.array(openRecord).default([]),
    blocks: serviceBlocks,
  }).passthrough(),
});

export const collections = { pages, trainings, schedules, articles, services };
