const PDF_DIRECTORY = '/downloads/pelatihan';

function normalizedTrainingSlug(slug: string) {
  return slug.trim().toLowerCase().replace(/^pelatihan-+/, '');
}

export function trainingPdfFileName(slug: string) {
  return `pelatihan-${normalizedTrainingSlug(slug)}.pdf`;
}

export function trainingPdfUrl(slug: string) {
  return `${PDF_DIRECTORY}/${trainingPdfFileName(slug)}`;
}
