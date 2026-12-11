/**
 * Katalog resmi Adyuta Academy.
 *
 * Daftar ini adalah whitelist bisnis, bukan salinan katalog sumber.
 * Slug menjadi identitas route master pelatihan Adyuta dan tidak mewarisi ID
 * internal dari BETRACOM/Pusattraining.
 */
export const approvedTrainingPrograms = [
  { name: 'Calon Ahli K3 Listrik', slug: 'calon-ahli-k3-listrik' },
  { name: 'Calon Ahli K3 Umum', slug: 'calon-ahli-k3-umum' },
  { name: 'Operator Boiler Kelas I', slug: 'operator-boiler-kelas-i' },
  { name: 'Operator Boiler Kelas II', slug: 'operator-boiler-kelas-ii' },
  { name: 'Operator Penggerak Mula I', slug: 'operator-penggerak-mula-i' },
  { name: 'Operator Penggerak Mula II', slug: 'operator-penggerak-mula-ii' },
  { name: 'Operator PTP I', slug: 'operator-ptp-i' },
  { name: 'Operator PTP II', slug: 'operator-ptp-ii' },
  { name: 'Petugas Damkar Kelas A', slug: 'petugas-damkar-kelas-a' },
  { name: 'Petugas Damkar Kelas B', slug: 'petugas-damkar-kelas-b' },
  { name: 'Petugas Damkar Kelas C', slug: 'petugas-damkar-kelas-c' },
  { name: 'Petugas Damkar Kelas D', slug: 'petugas-damkar-kelas-d' },
  { name: 'Petugas K3 Penyelamat Ruang Terbatas (Rescuer)', slug: 'petugas-k3-penyelamat-ruang-terbatas' },
  { name: 'Supervisi Perancah', slug: 'supervisi-perancah' },
  { name: 'Teknisi K3 Deteksi Gas Ruang Terbatas', slug: 'teknisi-k3-deteksi-gas-ruang-terbatas' },
  { name: 'Teknisi K3 Listrik', slug: 'teknisi-k3-listrik' },
  { name: 'Teknisi K3 Ruang Terbatas (CSE)', slug: 'teknisi-k3-ruang-terbatas-cse' },
  { name: 'Teknisi Perancah', slug: 'teknisi-perancah' },
  { name: 'TKBT I', slug: 'tkbt-i' },
  { name: 'TKBT II', slug: 'tkbt-ii' },
  { name: 'TKPK I', slug: 'tkpk-i' },
  { name: 'TKPK II', slug: 'tkpk-ii' },
  { name: 'Juru Ikat (Rigger)', slug: 'juru-ikat-rigger' },
  { name: 'Operator Alat Berat', slug: 'operator-alat-berat' },
  { name: 'Operator Crane Kelas I', slug: 'operator-crane-kelas-i' },
  { name: 'Operator Crane Kelas II', slug: 'operator-crane-kelas-ii' },
  { name: 'Operator Crane Kelas III', slug: 'operator-crane-kelas-iii' },
  { name: 'Operator Forklift Kelas II', slug: 'operator-forklift-kelas-ii' },
] as const;

export type ApprovedTrainingSlug = (typeof approvedTrainingPrograms)[number]['slug'];

const approvedSlugs = new Set<string>(approvedTrainingPrograms.map((program) => program.slug));

export function isApprovedTrainingSlug(slug: string): slug is ApprovedTrainingSlug {
  return approvedSlugs.has(slug);
}

export function assertApprovedTrainingScope(slugs: string[]): void {
  const unexpected = [...new Set(slugs.filter((slug) => !isApprovedTrainingSlug(slug)))];
  if (unexpected.length > 0) {
    throw new Error(
      `Katalog memuat training di luar whitelist Adyuta Academy: ${unexpected.join(', ')}.`,
    );
  }
}
