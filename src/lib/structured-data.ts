import { organization } from './organization';

export interface StructuredDataBreadcrumb {
  name: string;
  item: string;
}

export type StructuredDataPageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';

export interface CreatePageGraphOptions {
  url: string;
  title: string;
  description: string;
  breadcrumbs?: StructuredDataBreadcrumb[];
  pageType?: StructuredDataPageType;
  primaryEntity?: Record<string, unknown>;
}

export interface CreateServiceGraphOptions extends CreatePageGraphOptions {
  service: {
    id?: string;
    name: string;
    description: string;
    url: string;
  };
}

function organizationNode(url: string): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${url}#organization`,
    name: organization.legalName,
    url: new URL('/', url).href,
  };
}

function breadcrumbListNode(breadcrumbs: StructuredDataBreadcrumb[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

/** Membuat grafik JSON-LD (Organization, WebPage, BreadcrumbList) tanpa Event/CourseInstance. */
export function createPageGraph({
  url,
  title,
  description,
  breadcrumbs = [],
  pageType = 'WebPage',
  primaryEntity,
}: CreatePageGraphOptions): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [organizationNode(url)];

  const webPageType = pageType === 'WebPage' ? 'WebPage' : [pageType, 'WebPage'];
  graph.push({
    '@type': webPageType,
    '@id': url,
    url,
    name: title,
    description,
    ...(primaryEntity ? { mainEntity: { '@id': primaryEntity['@id'] } } : {}),
  });

  if (breadcrumbs.length) graph.push(breadcrumbListNode(breadcrumbs));

  if (primaryEntity) graph.push(primaryEntity);

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Membuat grafik JSON-LD untuk layanan (node Service, tanpa Event). */
export function createServiceGraph({
  url,
  title,
  description,
  breadcrumbs = [],
  service,
}: CreateServiceGraphOptions): Record<string, unknown> {
  const serviceId = service.id ?? `${url}#service`;
  const serviceNode: Record<string, unknown> = {
    '@type': 'Service',
    '@id': serviceId,
    name: service.name,
    description: service.description,
    url: service.url,
  };
  return createPageGraph({
    url,
    title,
    description,
    breadcrumbs,
    primaryEntity: serviceNode,
  });
}
