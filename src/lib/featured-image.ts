export interface FeaturedImage {
  src: string;
  alt: string;
}

export const trainingFeaturedImageFallback = '/images/hero/training-featured-fallback.webp';

export function resolveTrainingFeaturedImage(title: string, value?: unknown, legacyImage?: unknown): FeaturedImage {
  const image = typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
  const src = typeof image?.src === 'string' && image.src.trim()
    ? image.src.trim()
    : typeof value === 'string' && value.trim()
      ? value.trim()
      : typeof legacyImage === 'string' && legacyImage.trim()
        ? legacyImage.trim()
        : trainingFeaturedImageFallback;
  const alt = typeof image?.alt === 'string' && image.alt.trim()
    ? image.alt.trim()
    : `${title} — gambar utama program pelatihan Adyuta Academy`;

  return { src, alt };
}
