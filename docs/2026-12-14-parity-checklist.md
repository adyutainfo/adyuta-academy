# Checklist Parity Adyuta Academy (lanjutan dari adyuta.info)

Tanggal mulai: 2026-12-14
Repo: /www/wwwroot/adyuta-academy (origin: https://github.com/adyutainfo/adyuta-academy.git)
Status: IN PROGRESS

Tujuan: menerapkan 7 item pekerjaan yang sudah dikerjakan di adyuta.info ke repo adyuta-academy, dengan penyesuaian struktur repo ini (Astro 7.4.0, koleksi `schedules/`, ada `pages` collection, belum ada sitemap/JSON-LD/validator tanggal).

## Konteks cepat (audit awal)

- Koleksi konten: `articles`, `pages`, `schedules`, `services`, `trainings`.
- Audit tanggal frontmatter: semuanya di-normalisasi ke UTC Z detik, `updatedDate > pubDate`, dan unik global (400 file).
- Belum ada: `src/pages/sitemap.xml.ts`, validator tanggal konten, structured data JSON-LD (sebelum pekerjaan ini).
- Nav saat ini hardcoded di `src/components/SiteHeader.astro` (dipakai bersama lewat `SiteLayout`), jadi homepage/non-homepage sudah satu sumber nav.
- Halaman kontak (`src/pages/kontak/index.astro`) masih hardcoded, belum YAML-driven dari `src/content/pages`.

## 7 Item Target

- [x] 1. Schedule: pubDate/updatedDate + schema/validasi + sitemap lastmod
  - [x] Cek konten schedule (336/336 punya pubDate/updatedDate, format Z).
  - [x] Aturan format/unik/valid (UTC detik, updatedDate > pubDate, unik global) tervalidasi oleh `scripts/check-content-dates.mjs` dan di-wire ke `npm run check`.
  - [x] Buat sitemap (`src/pages/sitemap.xml.ts`) dan sertakan lastmod schedule.
  - [x] Konfirmasi sitemap ter-generate di build (`/sitemap.xml` ada di `dist/`).
- [x] 2. Training: pubDate/updatedDate + schema/validasi + sitemap lastmod
  - [x] Cek konten training (28/28 punya pubDate/updatedDate, UTC Z).
  - [x] Normalisasi tanggal training ke UTC Z detik (tanpa offset/milidetak).
  - [x] Pastikan unik global dan updatedDate > pubDate.
  - [x] Masukkan training ke validator tanggal.
  - [x] Sertakan lastmod training di sitemap (`/pelatihan/<slug>/`).
- [x] 3. Main menu pages YAML
  - [x] Cek koleksi `pages` (ada di schema, folder kosong).
  - [x] Tentukan set halaman menu utama (beranda, pelatihan, jadwal, artikel, layanan, tentang-kami, kontak).
  - [x] Buat file YAML `src/content/pages/*.md` (id numerik unik, ulid unik, pubDate/updatedDate UTC Z, YAML-only).
  - [x] Pastikan schema pages sesuai kebutuhan dan lolos check/build.
  - [ ] (Opsional/lanjut) pertimbangkan nav dari data pages tanpa mengubah perilaku UI.
- [x] 4. Hapus folder legacy schedules yang tidak dipakai
  - [x] Cek: `src/content/schedules/` adalah koleksi AKTIF di repo ini (bukan legacy).
  - [x] Tidak ada aksi hapus untuk `schedules/` (akan merusak konten).
  - [x] Cek apakah ada folder legacy lain yang benar-benar tidak dipakai (tidak ditemukan).
- [ ] 5. Service JSON-LD mengikuti pola training (tanpa Event)
  - [x] Cek: belum ada structured-data/JSON-LD di halaman layanan/pelatihan (selain BreadcrumbList dari komponen Breadcrumb).
  - [x] Tambah util structured data `src/lib/structured-data.ts` (grafik dasar: Organization, WebPage, BreadcrumbList; tanpa Event/CourseInstance untuk service).
  - [x] Terapkan JSON-LD di halaman detail layanan (sumber data dari frontmatter) dengan node Service.
  - [x] Terapkan JSON-LD di halaman detail pelatihan (tanpa Event; sesuaikan data yang tersedia).
  - [ ] Pastikan WebPage/Organization/Breadcrumb/Service/Course/FAQ/HowTo/DefinedTerm sesuai data frontmatter (penuahan untuk pola lengkap; data saat ini belum mendukung semua node). Service node sudah ditambahkan untuk halaman layanan; tidak ada Event/CourseInstance.
- [x] 6. Halaman kontak YAML-driven + JSON-LD + sitemap/nav
  - [x] Cek: `/kontak/` ada tapi hardcoded (`src/pages/kontak/index.astro`).
  - [x] Buat konten YAML kontak di `src/content/pages/kontak.md`.
  - [x] Refactor `src/pages/kontak/index.astro` agar membaca YAML (komponen hanya menampilkan data).
  - [x] Tambah JSON-LD (WebPage + Organization + BreadcrumbList; jenis ContactPage sesuai permintaan, output memuat tipe `ContactPage` bersama `WebPage`).
  - [x] Pastikan masuk sitemap dan nav konsisten.
- [x] 7. Nav beranda vs bukan beranda selaras
  - [x] Cek: SiteHeader dipakai global lewat SiteLayout (sumber nav sama).
  - [x] Verifikasi halaman beranda tidak punya nav hardcoded berbeda (index.astro memakai SiteLayout).

## Tambahan wajib (dari AGENTS repo ini)

- [x] Normalisasi semua pubDate/updatedDate ke UTC Z detik (`YYYY-MM-DDTHH:mm:ssZ`) di koleksi yang non-UTC (services, trainings, dan cek lainnya).
- [x] Pastikan semua content `.md` YAML-only (tidak ada body/trailing content/markdown syntax).
- [x] Pastikan semua content punya id + ulid unik global.
- [x] Jalankan validasi: `npm run check`, `npm test`, `npm run build` (catat hasil).

## Hasil validasi (2026-12-15)

- `npm run check`: lulus (astro sync, content date check: 400 file, tsc --noEmit).
- `npm test`: lulus (42 tests, 0 fail).
- `npm run build`: lulus (432 halaman, `/sitemap.xml` ter-generate).

## Progress Log

- 2026-12-14: Audit awal repo, remote, schema, content counts, layout/nav, kontak, sitemap/JSON-LD (belum ada). Checklist dibuat.
- 2026-12-15: Normalisasi tanggal (393 file) + pembuatan `scripts/check-content-dates.mjs` (di-wire ke `npm run check`), pembuatan sitemap (`src/pages/sitemap.xml.ts`), pembuatan 7 file YAML halaman menu (`src/content/pages/*.md`), refaktor halaman kontak agar membaca YAML, penambahan JSON-LD via `src/lib/structured-data.ts` di halaman layanan (node Service, tanpa Event), pelatihan (tanpa Event), dan kontak (jenis `ContactPage` + `WebPage`). `npm run build` lulus (432 halaman, `/sitemap.xml` ter-generate).
