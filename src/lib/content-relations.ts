type Identity = {
  id: number;
  ulid: string;
  slug?: string;
};

type PageRecord = Identity & {
  pageType?: 'category' | 'standard';
};

type TrainingRecord = Identity & {
  trainingSlug: string;
  categoryIds?: number[];
  trainingId?: number;
};

type ScheduleRecord = Identity & {
  scheduleId: string;
  trainingSlug: string;
};

type ArticleRecord = Identity & {
  trainingId?: number;
  serviceId?: number;
  relatedArticleIds?: number[];
};

type ServiceRecord = Identity & {
  serviceSlug: string;
};

interface ContentRelations {
  pages: PageRecord[];
  trainings: TrainingRecord[];
  schedules: ScheduleRecord[];
  articles: ArticleRecord[];
  services: ServiceRecord[];
}

export function collectContentRelationIssues(data: ContentRelations): string[] {
  const issues: string[] = [];
  const allRecords = [
    ...data.pages.map((record) => ({ collection: 'pages', record })),
    ...data.trainings.map((record) => ({ collection: 'trainings', record })),
    ...data.schedules.map((record) => ({ collection: 'schedules', record })),
    ...data.articles.map((record) => ({ collection: 'articles', record })),
    ...data.services.map((record) => ({ collection: 'services', record })),
  ];

  const seenIds = new Map<number, string>();
  const seenUlids = new Map<string, string>();

  for (const { collection, record } of allRecords) {
    const label = `${collection}:${record.slug ?? record.id}`;
    const previousId = seenIds.get(record.id);
    if (previousId) issues.push(`ID ${record.id} duplikat pada ${previousId} dan ${label}.`);
    else seenIds.set(record.id, label);

    const previousUlid = seenUlids.get(record.ulid);
    if (previousUlid) issues.push(`ULID ${record.ulid} duplikat pada ${previousUlid} dan ${label}.`);
    else seenUlids.set(record.ulid, label);
  }

  const categoryIds = new Set(
    data.pages.filter((page) => page.pageType === 'category').map((page) => page.id),
  );
  const trainingIds = new Set(data.trainings.map((training) => training.id));
  const trainingSlugs = new Set<string>();
  const serviceIds = new Set(data.services.map((service) => service.id));
  const trainingUrlSlugs = new Map<string, string>();

  for (const page of data.pages.filter((item) => item.pageType === 'category')) {
    if (!page.slug) continue;
    const previous = trainingUrlSlugs.get(page.slug);
    if (previous) issues.push(`Slug katalog ${page.slug} bentrok antara ${previous} dan pages:${page.id}.`);
    else trainingUrlSlugs.set(page.slug, `pages:${page.id}`);
  }

  for (const training of data.trainings) {
    if (trainingSlugs.has(training.trainingSlug)) {
      issues.push(`trainingSlug ${training.trainingSlug} digunakan lebih dari satu master training.`);
    }
    trainingSlugs.add(training.trainingSlug);

    if (training.slug) {
      const previous = trainingUrlSlugs.get(training.slug);
      if (previous) issues.push(`Slug katalog ${training.slug} bentrok antara ${previous} dan trainings:${training.id}.`);
      else trainingUrlSlugs.set(training.slug, `trainings:${training.id}`);
    }

    for (const categoryId of training.categoryIds ?? []) {
      if (!categoryIds.has(categoryId)) {
        issues.push(`Training ${training.trainingSlug} merujuk categoryId ${categoryId} yang tidak ditemukan atau bukan page kategori.`);
      }
    }
  }

  const scheduleIds = new Set<string>();
  for (const schedule of data.schedules) {
    if (scheduleIds.has(schedule.scheduleId)) {
      issues.push(`scheduleId ${schedule.scheduleId} duplikat.`);
    }
    scheduleIds.add(schedule.scheduleId);

    if (!trainingSlugs.has(schedule.trainingSlug)) {
      issues.push(`Schedule ${schedule.scheduleId} merujuk trainingSlug ${schedule.trainingSlug} yang tidak ditemukan.`);
    }
  }

  const articleSlugs = new Set<string>();
  const articleIds = new Set(data.articles.map((article) => article.id));
  for (const article of data.articles) {
    if (article.slug && articleSlugs.has(article.slug)) issues.push(`Slug artikel ${article.slug} duplikat.`);
    if (article.slug) articleSlugs.add(article.slug);
    if (article.trainingId !== undefined && !trainingIds.has(article.trainingId)) {
      issues.push(`Article ${article.slug ?? article.id} merujuk trainingId ${article.trainingId} yang tidak ditemukan.`);
    }
    if (article.serviceId !== undefined && !serviceIds.has(article.serviceId)) {
      issues.push(`Article ${article.slug ?? article.id} merujuk serviceId ${article.serviceId} yang tidak ditemukan.`);
    }
    for (const relatedArticleId of article.relatedArticleIds ?? []) {
      if (!articleIds.has(relatedArticleId)) {
        issues.push(`Article ${article.slug ?? article.id} merujuk relatedArticleId ${relatedArticleId} yang tidak ditemukan.`);
      }
      if (relatedArticleId === article.id) {
        issues.push(`Article ${article.slug ?? article.id} tidak boleh merujuk dirinya sendiri sebagai relatedArticleId.`);
      }
    }
  }

  const serviceSlugs = new Set<string>();
  for (const service of data.services) {
    if (serviceSlugs.has(service.serviceSlug)) issues.push(`serviceSlug ${service.serviceSlug} duplikat.`);
    serviceSlugs.add(service.serviceSlug);
  }

  return issues;
}

export function assertContentRelations(data: ContentRelations): void {
  const issues = collectContentRelationIssues(data);
  if (issues.length > 0) {
    throw new Error(`Validasi relasi konten gagal ( ${issues.length} masalah ):\\n- ${issues.join('\\n- ')}`);
  }
}
