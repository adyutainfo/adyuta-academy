import { organizationLinks } from './organization.ts';

const PDF_DIRECTORY = '/downloads/pelatihan';
const SITE_ORIGIN = 'https://www.adyuta-academy.id';
export const TRAINING_PDF_YEAR = 2027;

const PDF_SLUG_ALIASES: Record<string, string> = {
  'petugas-k3-penyelamat-ruang-terbatas': 'petugas-k3-penyelamat-ruang-terbatas-rescuer',
};

function normalizedTrainingSlug(slug: string) {
  const normalizedSlug = slug.trim().toLowerCase().replace(/^pelatihan-+/, '');
  return PDF_SLUG_ALIASES[normalizedSlug] ?? normalizedSlug;
}

export function trainingPdfFileName(slug: string) {
  return `pelatihan-${normalizedTrainingSlug(slug)}.pdf`;
}

export function trainingPdfUrl(slug: string, year = TRAINING_PDF_YEAR) {
  return `${PDF_DIRECTORY}/${year}/${trainingPdfFileName(slug)}`;
}

export function trainingPageUrl(slug: string) {
  return `${SITE_ORIGIN}${trainingPagePath(slug)}`;
}

export function trainingPagePath(slug: string) {
  return `/pelatihan/${slug.trim().toLowerCase()}/`;
}

export function trainingPageAnchorLabel(title: string) {
  const cleanTitle = title.trim();
  const trainingLabel = /^pelatihan\b/i.test(cleanTitle) ? cleanTitle : `Pelatihan ${cleanTitle}`;
  return `Kunjungi Halaman ${trainingLabel}`;
}

export function trainingWhatsappUrl(title: string) {
  const cleanTitle = title.trim();
  const trainingLabel = /^pelatihan\b/i.test(cleanTitle) ? cleanTitle : `Pelatihan ${cleanTitle}`;
  const message = `Halo Adyuta Academy, saya ingin mendapatkan informasi tentang ${trainingLabel}. Mohon informasi jadwal, persyaratan, dan pendaftaran.`;
  return `${organizationLinks.whatsapp}?text=${encodeURIComponent(message)}`;
}
