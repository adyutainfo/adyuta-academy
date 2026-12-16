import { getCollection } from 'astro:content';
import { assertContentRelations } from '@/lib/content-relations';
import { assertApprovedTrainingScope } from '@/lib/approved-training-programs';
import { assertTrainingBlockContract } from '@/lib/training-block-contract';
import { assertArticleBlockContract } from '@/lib/article-block-contract';
import { assertArticleImageContract } from '@/lib/article-image-contract';
import { assertServiceBlockContract } from '@/lib/service-block-contract';

export async function getValidatedContent() {
  const [pages, trainings, schedules, articles, services] = await Promise.all([
    getCollection('pages'),
    getCollection('trainings'),
    getCollection('schedules'),
    getCollection('articles'),
    getCollection('services'),
  ]);

  assertApprovedTrainingScope(trainings.map(({ data }) => data.trainingSlug));
  assertTrainingBlockContract(trainings.map(({ data }) => data));
  assertArticleBlockContract(articles.map(({ data }) => data));
  assertArticleImageContract(articles.map(({ data }) => data));
  assertServiceBlockContract(services.map(({ data }) => data));

  assertContentRelations({
    pages: pages.map(({ data }) => data),
    trainings: trainings.map(({ data }) => data),
    schedules: schedules.map(({ data }) => data),
    articles: articles.map(({ data }) => data),
    services: services.map(({ data }) => data),
  });

  return { pages, trainings, schedules, articles, services };
}
