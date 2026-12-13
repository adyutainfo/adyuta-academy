/**
 * Single source of truth for Adyuta Academy service catalog and renewal tariffs.
 *
 * Update service prices and publication state here only. Service Markdown files
 * contain editorial content and serviceSlug identifiers, never tariff amounts.
 */

export const serviceTariffs = {
  skpAhliK3Umum: {
    id: 'skp-ahli-k3-umum',
    name: 'Perpanjangan SKP Ahli K3 Umum',
    amount: 2_650_000,
    unit: 'per orang',
    status: 'public',
    label: 'Tarif layanan per orang',
    description: 'Tarif layanan standar perpanjangan SKP Ahli K3 Umum, sudah termasuk biaya resmi pemerintah/PNBP yang berlaku untuk proses standar.',
    includes: [
      'Konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.',
      'Biaya resmi pemerintah/PNBP yang berlaku untuk proses standar.',
      'Pemeriksaan awal kategori dan status dokumen.',
      'Pendampingan administrasi dan pengajuan sesuai SOP serta akses resmi.',
      'Informasi perkembangan proses dan tindak lanjut administrasi.',
    ],
    excludes: [
      'Pajak yang berlaku dan biaya eksternal yang disetujui.',
      'Penanganan kasus khusus seperti dokumen kedaluwarsa, mutasi, atau koreksi data kompleks; dikenakan penawaran terpisah.',
    ],
  },
  sioOperator: {
    id: 'sio-operator',
    name: 'Perpanjangan Lisensi K3 Operator',
    amount: 2_250_000,
    unit: 'per orang',
    status: 'public',
    label: 'Tarif layanan per orang',
    description: 'Tarif layanan standar perpanjangan Lisensi K3 Operator untuk kategori yang telah diverifikasi dapat ditangani, termasuk PNBP yang berlaku untuk proses standar. Kelayakan setiap dokumen diperiksa sebelum penawaran.',
    includes: [
      'Konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.',
      'Biaya resmi pemerintah/PNBP yang berlaku untuk proses standar.',
      'Identifikasi jenis dokumen, rumpun alat, kelas, dan status masa berlaku.',
      'Pendampingan administrasi dan pengajuan sesuai SOP serta akses resmi.',
      'Informasi perkembangan proses dan tindak lanjut administrasi.',
    ],
    excludes: [
      'Pajak yang berlaku dan biaya eksternal yang disetujui.',
      'Kasus kedaluwarsa, mutasi, kehilangan dokumen, atau koreksi data kompleks; dikenakan penawaran terpisah.',
    ],
  },
  skpAhliK3Spesialis: {
    id: 'skp-ahli-k3-spesialis',
    name: 'Perpanjangan SKP Ahli K3 Spesialis',
    amount: 2_800_000,
    unit: 'per orang',
    status: 'internal',
    label: 'Acuan tarif kategori spesialis',
    description: 'Acuan tarif untuk kategori SKP Ahli K3 spesialis. Penawaran dan publikasi hanya dilakukan setelah nomenklatur, regulasi, SOP, persyaratan, dan kelayakan kategori diverifikasi.',
    includes: ['Konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.'],
    excludes: ['Pajak dan biaya eksternal yang benar-benar timbul, jika ada, dijelaskan terpisah.'],
  },
  lisensiTeknisiPetugas: {
    id: 'lisensi-teknisi-petugas-k3',
    name: 'Perpanjangan Lisensi Teknisi/Petugas K3',
    amount: 1_700_000,
    unit: 'per orang',
    status: 'internal',
    label: 'Acuan tarif kategori teknisi/petugas',
    description: 'Acuan tarif kategori Lisensi Teknisi/Petugas K3. Kategori, nomenklatur, regulasi, SOP, persyaratan, dan kelayakan harus diverifikasi sebelum penawaran.',
    includes: ['Konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.'],
    excludes: ['Pajak dan biaya eksternal yang benar-benar timbul, jika ada, dijelaskan terpisah.'],
  },
  sioRigger: {
    id: 'sio-rigger',
    name: 'Perpanjangan Lisensi K3 Juru Ikat (Rigger)',
    amount: 1_700_000,
    unit: 'per orang',
    status: 'internal',
    label: 'Acuan tarif kategori Rigger',
    description: 'Acuan tarif kategori Lisensi K3 Juru Ikat (Rigger). Penawaran hanya setelah kualifikasi, dokumen kompetensi, SOP, dan kelayakan kasus diverifikasi.',
    includes: ['Konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.'],
    excludes: ['Pajak dan biaya eksternal yang benar-benar timbul, jika ada, dijelaskan terpisah.'],
  },
} as const;

export type ServiceTariffId = keyof typeof serviceTariffs;

export interface ServiceManifestEntry {
  category: string;
  productName: string;
  activation: 'active' | 'consultation' | 'guide';
  tariffId?: ServiceTariffId;
  tariffIds?: ServiceTariffId[];
  showTariff: boolean;
}

export const serviceManifest: Record<string, ServiceManifestEntry> = {
  'perpanjangan-skp-ahli-k3': {
    category: 'SKP Ahli K3 Umum',
    productName: 'Perpanjangan SKP Ahli K3 Umum',
    activation: 'active',
    tariffId: 'skpAhliK3Umum',
    showTariff: true,
  },
  'perpanjangan-sio-operator': {
    category: 'Lisensi K3 Operator',
    productName: 'Perpanjangan Lisensi K3 Operator',
    activation: 'active',
    tariffId: 'sioOperator',
    showTariff: true,
  },
  'perpanjangan-skp-ahli-k3-paa': {
    category: 'SKP Ahli K3 PAA',
    productName: 'Perpanjangan SKP Ahli K3 Bidang PAA',
    activation: 'consultation',
    tariffId: 'skpAhliK3Spesialis',
    showTariff: false,
  },
  'perpanjangan-skp-ahli-k3-elevator-eskalator': {
    category: 'SKP Ahli K3 Elevator dan Eskalator',
    productName: 'Perpanjangan SKP Ahli K3 Elevator dan Eskalator',
    activation: 'consultation',
    tariffId: 'skpAhliK3Spesialis',
    showTariff: false,
  },
  'perpanjangan-sio-juru-ikat-rigger': {
    category: 'Lisensi K3 Juru Ikat/Rigger',
    productName: 'Perpanjangan Lisensi K3 Juru Ikat/Rigger',
    activation: 'consultation',
    tariffId: 'sioRigger',
    showTariff: false,
  },
  'perpanjangan-lisensi-teknisi-bejana-tekanan': {
    category: 'Lisensi Teknisi Bejana Tekanan/Tangki Timbun',
    productName: 'Perpanjangan Lisensi Teknisi Bejana Tekanan/Tangki Timbun',
    activation: 'consultation',
    tariffId: 'lisensiTeknisiPetugas',
    showTariff: false,
  },
  'perpanjangan-lisensi-teknisi-k3-elevator-eskalator': {
    category: 'Lisensi Teknisi K3 Elevator dan Eskalator',
    productName: 'Perpanjangan Lisensi Teknisi K3 Elevator dan Eskalator',
    activation: 'consultation',
    tariffId: 'lisensiTeknisiPetugas',
    showTariff: false,
  },
  'perpanjangan-lisensi-ptp': {
    category: 'Lisensi Operator/Teknisi PTP',
    productName: 'Perpanjangan Lisensi PTP',
    activation: 'consultation',
    tariffIds: ['sioOperator', 'lisensiTeknisiPetugas'],
    showTariff: false,
  },
  'perpanjangan-sio-paa': {
    category: 'Lisensi K3 Operator PAA',
    productName: 'Perpanjangan Lisensi K3 Operator PAA',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-pesawat-uap': {
    category: 'Lisensi K3 Operator Pesawat Uap',
    productName: 'Perpanjangan Lisensi K3 Operator Pesawat Uap',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-gondola': {
    category: 'Lisensi K3 Operator Gondola',
    productName: 'Perpanjangan Lisensi K3 Operator Gondola',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-mobile-crane': {
    category: 'Lisensi K3 Operator Mobile Crane',
    productName: 'Perpanjangan Lisensi K3 Operator Mobile Crane',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-overhead-crane': {
    category: 'Lisensi K3 Operator Overhead Crane',
    productName: 'Perpanjangan Lisensi K3 Operator Overhead Crane',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-tower-crane': {
    category: 'Lisensi K3 Operator Tower Crane',
    productName: 'Perpanjangan Lisensi K3 Operator Tower Crane',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-lisensi-operator-crane': {
    category: 'Panduan Lisensi Operator Crane',
    productName: 'Panduan Perpanjangan Lisensi Operator Crane',
    activation: 'guide',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-lisensi-operator-forklift': {
    category: 'Panduan Lisensi Operator Forklift',
    productName: 'Panduan Perpanjangan Lisensi Operator Forklift',
    activation: 'guide',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-lisensi-operator-k3-elevator-eskalator': {
    category: 'Panduan Lisensi Operator K3 Elevator dan Eskalator',
    productName: 'Panduan Perpanjangan Lisensi Operator K3 Elevator dan Eskalator',
    activation: 'guide',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-lisensi-elevator-eskalator': {
    category: 'Perpanjangan SIO dan SKP K3 Elevator dan Eskalator',
    productName: 'Perpanjangan SIO dan SKP K3 Elevator dan Eskalator',
    activation: 'guide',
    showTariff: false,
  },
  'perpanjangan-sio-operator-alat-berat': {
    category: 'Lisensi K3 Operator Alat Berat',
    productName: 'Perpanjangan Lisensi K3 Operator Alat Berat',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-dump-truck': {
    category: 'Lisensi K3 Operator Truk/Dump Truck',
    productName: 'Perpanjangan Lisensi K3 Operator Dump Truck',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-personal-basket': {
    category: 'Lisensi K3 Operator Personal Basket',
    productName: 'Perpanjangan Lisensi K3 Operator Personal Basket',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-kereta': {
    category: 'Lisensi K3 Operator Kereta',
    productName: 'Perpanjangan Lisensi K3 Operator Kereta dan Wahana',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-robotik-konveyor': {
    category: 'Lisensi K3 Operator Robotik dan Konveyor',
    productName: 'Perpanjangan Lisensi K3 Operator Robotik dan Konveyor',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-dongkrak-lier': {
    category: 'Lisensi K3 Operator Dongkrak dan Lier',
    productName: 'Perpanjangan Lisensi K3 Operator Dongkrak dan Lier',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-alat-angkat-pengatur-posisi': {
    category: 'Lisensi K3 Operator Alat Angkat Pengatur Posisi Benda Kerja',
    productName: 'Perpanjangan Lisensi K3 Operator Alat Angkat Pengatur Posisi Benda Kerja',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-passenger-hoist': {
    category: 'Lisensi K3 Operator Passenger Hoist',
    productName: 'Perpanjangan Lisensi K3 Operator Passenger Hoist',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
  'perpanjangan-sio-operator-hydraulic-drilling-piling': {
    category: 'Lisensi K3 Operator Hydraulic Drilling Rig dan Piling Crane',
    productName: 'Perpanjangan Lisensi K3 Operator Hydraulic Drilling Rig dan Piling Crane',
    activation: 'consultation',
    tariffId: 'sioOperator',
    showTariff: false,
  },
};

export function getServiceManifestEntry(serviceSlug: string): ServiceManifestEntry {
  const entry = serviceManifest[serviceSlug];
  if (!entry) throw new Error(`Service manifest entry missing for "${serviceSlug}".`);
  return entry;
}

export function getPublicServiceTariff(serviceSlug: string) {
  const entry = getServiceManifestEntry(serviceSlug);
  if (!entry.showTariff || !entry.tariffId) return undefined;
  return serviceTariffs[entry.tariffId];
}
