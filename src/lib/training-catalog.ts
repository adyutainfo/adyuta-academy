import type manifest2027 from '../data/training-catalogs/2027.json';

export type TrainingCatalogProgram = {
  order: number;
  slug: string;
  title: string;
  pdf: string;
};

export type TrainingCatalogManifest = {
  year: number;
  title: string;
  cover: string;
  toc: string;
  programs: TrainingCatalogProgram[];
};

const catalogModules = import.meta.glob('../data/training-catalogs/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, TrainingCatalogManifest>;

export function getTrainingCatalog(year = 2027): TrainingCatalogManifest {
  const key = `../data/training-catalogs/${year}.json`;
  const catalog = catalogModules[key];
  if (!catalog) throw new Error(`Manifest katalog pelatihan edisi ${year} tidak ditemukan: ${key}`);
  return catalog;
}

export function getTrainingCatalogYears(): number[] {
  return Object.keys(catalogModules)
    .map((key) => Number(key.match(/\/(\d+)\.json$/)?.[1]))
    .filter(Number.isInteger)
    .sort((a, b) => a - b);
}

// Alias kompatibilitas untuk pemakaian lama; data tetap berasal dari manifest.
const catalog2027 = getTrainingCatalog(2027);
export const TRAINING_CATALOG_SLUGS = catalog2027.programs.map(({ slug }) => slug);
export const TRAINING_CATALOG_TITLES = catalog2027.programs.map(({ title }) => title);
