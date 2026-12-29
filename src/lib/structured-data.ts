import { organization } from './organization.ts';

export interface StructuredDataBreadcrumbItem {
  label: string;
  href?: string;
}

export type StructuredDataPageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
export type StructuredDataAreaServed = string | { type: 'AdministrativeArea' | 'City'; name: string } | Array<{ type: 'AdministrativeArea' | 'City'; name: string }>;

export interface CreatePageGraphOptions {
  url: string;
  title: string;
  description: string;
  pageType?: StructuredDataPageType;
  primaryEntity?: Record<string, unknown>;
  scheduleItems?: StructuredDataScheduleItem[];
  howTo?: StructuredDataHowTo;
  faq?: StructuredDataFaq[];
  areaServed?: StructuredDataAreaServed;
}

export interface CreateServiceGraphOptions extends CreatePageGraphOptions {
  service: {
    id?: string;
    name: string;
    description: string;
    url: string;
  };
}

export interface StructuredDataCourseInstance {
  name?: string;
  url?: string;
  startDate: string;
  endDate: string;
  mode?: string;
  venue?: {
    name: string;
    address: string;
  };
}

export interface StructuredDataScheduleItem {
  name: string;
  description: string;
  url: string;
  startDate: string;
  endDate: string;
  image?: string;
  aboutUrl?: string;
  venue: {
    name: string;
    address: string;
  };
}

export interface StructuredDataHowTo {
  name: string;
  description?: string;
  id?: string;
  steps: { name: string; text: string }[];
}

export interface StructuredDataFaq {
  question: string;
  answer: string;
}

export interface CreateCourseGraphOptions extends CreatePageGraphOptions {
  course: {
    name: string;
    description: string;
    url: string;
    image?: string;
    instances?: StructuredDataCourseInstance[];
    participantRequirements?: Array<{ title: string; description?: string }>;
    faqs?: { question: string; answer: string }[];
  };
}

export interface CreateArticleGraphOptions {
  url: string;
  title: string;
  description: string;
  pubDate: string;
  updatedDate: string;
  author: string;
  image?: string;
  definedTerm: {
    name: string;
    description: string;
  };
  relatedCourse?: {
    name: string;
    description: string;
    url: string;
  };
  areaServed?: StructuredDataAreaServed;
}

function websiteNode(baseUrl: string): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${baseUrl}#website`,
    name: organization.legalName,
    url: baseUrl,
    inLanguage: 'id-ID',
    publisher: { '@id': `${baseUrl}#organization` },
  };
}

function schemaAreaServed(areaServed: StructuredDataAreaServed): Record<string, string> | Record<string, string>[] {
  const places = (Array.isArray(areaServed) ? areaServed : [areaServed]).map((area) =>
    typeof area === 'string'
      ? { '@type': 'Country', name: area }
      : { '@type': area.type, name: area.name },
  );
  return places.length === 1 ? places[0] : places;
}

function organizationNode(url: string, areaServed: StructuredDataAreaServed = organization.areaServed): Record<string, unknown> {
  const siteUrl = new URL('/', url).href;
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: organization.legalName,
    alternateName: organization.academyName,
    legalName: organization.legalName,
    url: siteUrl,
    logo: new URL(organization.logoMark, siteUrl).href,
    image: new URL(organization.logoMark, siteUrl).href,
    email: organization.email,
    telephone: organization.whatsappDisplay,
    areaServed: schemaAreaServed(areaServed),
    address: {
      '@type': 'PostalAddress',
      streetAddress: organization.address,
      addressLocality: 'Cilegon',
      addressRegion: 'Banten',
      postalCode: organization.postalCode,
      addressCountry: 'ID',
    },
  };
}

/** ItemList persyaratan peserta untuk sebuah program (pola adyutainfo createRequirementListNode). */
export function createRequirementListNode(
  items: Array<{ title: string; description?: string }>,
  pageUrl: string,
  programName: string,
): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#participant-requirements`,
    name: `Persyaratan peserta ${programName}`,
    description: `Persyaratan peserta untuk ${programName}.`,
    numberOfItems: items.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

/** Membuat grafik JSON-LD (Organization, WebPage, BreadcrumbList) tanpa Event/CourseInstance. */
/** ID stabil untuk node CourseInstance pada halaman kursus. */
function courseInstanceId(courseUrl: string, startDate: string): string {
  return `${courseUrl}#course-instance-${startDate}`;
}

/** Membuat node Event untuk jadwal yang direferensikan oleh ItemList. */
function scheduleEventNode(schedule: StructuredDataScheduleItem, pageUrl: string): Record<string, unknown> {
  return {
    '@type': 'Event',
    '@id': `${schedule.url}#event`,
    name: schedule.name,
    description: schedule.description,
    url: schedule.url,
    startDate: schedule.startDate,
    endDate: schedule.endDate,
    eventStatus: 'https://schema.org.EventScheduled',
    organizer: { '@id': `${new URL('/', pageUrl).href}#organization` },
    performer: { '@id': `${new URL('/', pageUrl).href}#organization` },
    ...(schedule.aboutUrl ? { about: { '@id': `${schedule.aboutUrl}#course` } } : {}),
    ...(schedule.image ? { image: schedule.image } : {}),
    location: {
      '@type': 'Place',
      name: schedule.venue.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: schedule.venue.address,
        addressCountry: 'ID',
      },
    },
    offers: {
      '@type': 'Offer',
      url: schedule.url,
      validFrom: schedule.startDate,
    },
  };
}

export function createPageGraph({
  url,
  title,
  description,
  pageType = 'WebPage',
  primaryEntity,
  scheduleItems = [],
  howTo,
  faq,
  areaServed,
}: CreatePageGraphOptions): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [organizationNode(url, areaServed)];
  const baseUrl = new URL('/', url).href;
  if (url === baseUrl) graph.push(websiteNode(baseUrl));

  const webPageType = pageType === 'WebPage' ? 'WebPage' : [pageType, 'WebPage'];
  graph.push({
    '@type': webPageType,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'id-ID',
    about: { '@id': `${baseUrl}#organization` },
    publisher: { '@id': `${baseUrl}#organization` },
    ...(url === baseUrl ? { isPartOf: { '@id': `${baseUrl}#website` } } : {}),
    ...(primaryEntity ? { mainEntity: { '@id': primaryEntity['@id'] } } : {}),
  });

  if (primaryEntity) graph.push(primaryEntity);

  if (scheduleItems.length) {
    const seenEventIds = new Set<string>();
    for (const schedule of scheduleItems) {
      const eventId = `${schedule.url}#event`;
      if (seenEventIds.has(eventId)) continue;
      seenEventIds.add(eventId);
      graph.push(scheduleEventNode(schedule, url));
    }
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#schedule-list`,
      name: 'Jadwal pelatihan terdekat',
      numberOfItems: scheduleItems.length,
      itemListElement: scheduleItems.map((schedule, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@id': `${schedule.url}#event` },
      })),
    });
  }

  if (howTo?.steps.length) {
    const base = new URL(url);
    const howToId = howTo.id
      ? new URL(howTo.id, base).href
      : `${url}#howto-registration`;
    graph.push({
      '@type': 'HowTo',
      '@id': howToId,
      name: howTo.name,
      description: howTo.description,
      step: howTo.steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  if (faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Membuat grafik JSON-LD untuk program pelatihan dan jadwal yang tersedia. */
export function createCourseGraph({
  url,
  title,
  description,
  scheduleItems = [],
  howTo,
  course,
}: CreateCourseGraphOptions): Record<string, unknown> {
  const courseId = `${url}#course`;
  const graph = createPageGraph({
    url,
    title,
    description,
    scheduleItems,
    howTo,
    faq: course.faqs,
    primaryEntity: {
      '@type': 'Course',
      '@id': courseId,
      name: course.name,
      description: course.description,
      url: course.url,
      ...(course.image ? { image: course.image } : {}),
      provider: { '@id': `${new URL('/', url).href}#organization` },
      inLanguage: 'id-ID',
      ...(course.instances?.length
        ? {
            hasCourseInstance: course.instances.map((instance) => ({ '@id': courseInstanceId(url, instance.startDate) })),
          }
        : {}),
    },
  });

  if (course.instances?.length) {
    const graphNodes = graph['@graph'] as Record<string, unknown>[];
    for (const instance of course.instances) {
      graphNodes.push({
        '@type': 'CourseInstance',
        '@id': courseInstanceId(course.url, instance.startDate),
        ...(instance.name ? { name: instance.name } : {}),
        ...(instance.url ? { url: instance.url } : {}),
        about: { '@id': courseId },
        startDate: instance.startDate,
        endDate: instance.endDate,
        ...(instance.mode ? { courseMode: instance.mode } : {}),
        ...(instance.venue
          ? {
              location: {
                '@type': 'Place',
                name: instance.venue.name,
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: instance.venue.address,
                  addressCountry: 'ID',
                },
              },
            }
          : {}),
      });
    }
  }

  if (course.participantRequirements?.length) {
    (graph['@graph'] as Record<string, unknown>[]).push(
      createRequirementListNode(course.participantRequirements, url, course.name),
    );
  }

  return graph;
}

/** Membuat grafik JSON-LD untuk layanan (node Service, tanpa Event). */
export function createServiceGraph({
  url,
  title,
  description,
  service,
}: CreateServiceGraphOptions): Record<string, unknown> {
  const serviceId = service.id ?? `${url}#service`;
  const siteUrl = new URL('/', url).href;
  const serviceNode: Record<string, unknown> = {
    '@type': 'Service',
    '@id': serviceId,
    name: service.name,
    description: service.description,
    url: service.url,
    provider: { '@id': `${siteUrl}#organization` },
    areaServed: { '@type': 'Country', name: organization.areaServed },
  };
  return createPageGraph({
    url,
    title,
    description,
    primaryEntity: serviceNode,
  });
}

/** Membuat grafik JSON-LD artikel dari metadata dan DefinedTerm pada frontmatter. */
export function createArticleGraph({
  url,
  title,
  description,
  pubDate,
  updatedDate,
  author,
  image,
  definedTerm,
  relatedCourse,
  areaServed,
}: CreateArticleGraphOptions): Record<string, unknown> {
  const siteUrl = new URL('/', url).href;
  const articleId = `${url}#article`;
  const termId = `${url}#defined-term`;
  const courseId = relatedCourse ? `${relatedCourse.url}#course` : undefined;
  const article: Record<string, unknown> = {
    '@type': 'Article',
    '@id': articleId,
    headline: title,
    description,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    datePublished: pubDate,
    dateModified: updatedDate,
    author: author === organization.academyName
      ? {
          '@id': `${siteUrl}#organization`,
          '@type': 'Organization',
          name: organization.legalName,
          url: siteUrl,
        }
      : { '@type': 'Person', name: author },
    publisher: { '@id': `${siteUrl}#organization` },
    inLanguage: 'id-ID',
    about: { '@id': termId },
    ...(courseId ? { mentions: { '@id': courseId } } : {}),
    ...(image ? { image: new URL(image, siteUrl).href } : {}),
  };

  const graph = createPageGraph({ url, title, description, primaryEntity: article, areaServed });
  (graph['@graph'] as Record<string, unknown>[]).push({
    '@type': 'DefinedTerm',
    '@id': termId,
    name: definedTerm.name,
    description: definedTerm.description,
    inDefinedTermSet: { '@id': `${siteUrl}#article-defined-terms` },
  });
  (graph['@graph'] as Record<string, unknown>[]).push({
    '@type': 'DefinedTermSet',
    '@id': `${siteUrl}#article-defined-terms`,
    hasPart: [{ '@id': termId }],
  });
  if (relatedCourse && courseId) {
    (graph['@graph'] as Record<string, unknown>[]).push({
      '@type': 'Course',
      '@id': courseId,
      name: relatedCourse.name,
      description: relatedCourse.description,
      url: relatedCourse.url,
      provider: { '@id': `${siteUrl}#organization` },
      inLanguage: 'id-ID',
    });
  }
  if (areaServed) {
    (graph['@graph'] as Record<string, unknown>[]).push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: title,
      description,
      url,
      provider: { '@id': `${siteUrl}#organization` },
      areaServed: schemaAreaServed(areaServed),
      subjectOf: { '@id': articleId },
    });
  }
  return graph;
}

/** Membuat node BreadcrumbList dari daftar label/href (digabung ke satu @graph). */
export function createBreadcrumbList(url: string, items: StructuredDataBreadcrumbItem[]): Record<string, unknown> {
  const base = new URL(url);
  const resolve = (href?: string): string => {
    if (!href) return base.href;
    if (/^https?:\/\//.test(href)) return href;
    return new URL(href, base).href;
  };
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: resolve(item.href),
    })),
  };
}

/** Menggabungkan node tambahan ke dalam satu @graph (ganti bila @id sama). */
export function withGraphNodes(
  graph: Record<string, unknown>,
  nodes: Record<string, unknown>[],
): Record<string, unknown> {
  const merged: Record<string, unknown>[] = Array.isArray(graph['@graph'])
    ? [...(graph['@graph'] as Record<string, unknown>[])]
    : [];
  const indexById = new Map<string, number>();
  merged.forEach((node, index) => {
    if (typeof node['@id'] === 'string') indexById.set(node['@id'], index);
  });
  for (const node of nodes) {
    if (typeof node['@id'] !== 'string') continue;
    const index = indexById.get(node['@id']);
    if (index === undefined) {
      indexById.set(node['@id'], merged.length);
      merged.push(node);
    } else {
      merged[index] = node;
    }
  }
  return { '@context': 'https://schema.org', '@graph': merged };
}
