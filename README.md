# Adyuta Academy

Portal informasi program pelatihan dan pengembangan kompetensi profesional. Frontend dibangun menggunakan Astro, TypeScript, dan Tailwind CSS v4.

## Persyaratan

- Node.js 22.22.0 atau lebih baru
- npm

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run check` | Memeriksa komponen dan tipe Astro |
| `npm run build` | Menjalankan pemeriksaan dan production build |
| `npm run preview` | Meninjau production build |

## Struktur awal

```text
src/
├── components/   # Komponen antarmuka bersama
├── layouts/      # Layout dokumen dan metadata
├── pages/        # Route Astro
└── styles/       # Design tokens dan global styles
public/           # Aset statis
docs/             # Keputusan desain dan tracker proyek
```

## Status data

Halaman awal dan route utama sudah disiapkan. Katalog, jadwal, artikel, layanan, profil, dan kontak masih menggunakan empty state yang disengaja. Materi sumber perlu diaudit dan dimigrasikan sebelum data aktual ditampilkan. Tidak ada jadwal, harga, kontak, testimoni, atau klaim organisasi rekaan.

## Dokumentasi

- [Tracker redesign](docs/FRONTEND-REDESIGN-TRACKER.md)
- [Keputusan kebutuhan dan desain](docs/REQUIREMENTS-AND-DESIGN-DECISIONS.md)\n- [Inventaris materi sumber](docs/SOURCE-CONTENT-INVENTORY.md)\n- [Model konten](docs/CONTENT-MODEL.md)\n- [Kebijakan identitas dan penyajian konten](docs/ORGANIZATION-AND-CONTENT-POLICY.md)

GitHub Actions menjalankan pemeriksaan dan production build pada push ke `main` serta pull request. Build belum dinyatakan lulus sampai ada hasil workflow yang berhasil.\n\n## Konfigurasi produksi

Domain produksi, aset identitas resmi, kanal kontak, dan adapter hosting belum ditetapkan. Canonical URL dan sitemap produksi akan dikonfigurasi setelah domain final dikonfirmasi.
