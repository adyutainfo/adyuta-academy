# Pelatihan PDF Download dan Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyediakan satu PDF profil A4 satu halaman untuk setiap pelatihan, menampilkannya sebagai preview portrait pada halaman pelatihan terkait, dan menyediakan tombol unduh untuk pengguna.

**Architecture:** Data PDF diambil langsung dari collection `trainings`, bukan dengan scraping HTML di `dist/`. Template cetak dibuat reusable untuk seluruh pelatihan; setiap PDF hasil render disimpan sebagai asset publik dengan nama yang stabil, lalu halaman pelatihan merujuk file berdasarkan slug record. Pembuatan, validasi, dan commit dilakukan satu pelatihan pada satu waktu.

**Tech Stack:** Astro, content collections YAML, CSS print/A4, Chromium/Playwright untuk render PDF, Sharp untuk optimasi image jika diperlukan, Git.

**Spec:** Keputusan produk dan implementasi pada percakapan ini; asset sampul katalog sudah dibuat di `public/images/hero/adyuta-academy-catalog-cover.webp`.

## Catatan keputusan dan revisi yang wajib dipertahankan

Bagian ini adalah catatan keputusan final agar pekerjaan dapat dilanjutkan tanpa mengulang diskusi atau menghidupkan kembali keputusan yang sudah dibatalkan.

### Format dan komposisi PDF

- Satu pelatihan menghasilkan satu file PDF dan satu halaman PDF.
- Ukuran wajib A4 portrait; ukuran yang telah tervalidasi oleh generator adalah sekitar `594.96 × 841.92 pt`.
- Setiap halaman memuat logo Adyuta Academy, nomor WhatsApp dari sumber organisasi repo, judul pelatihan, ringkasan, materi atau tujuan utama, informasi peserta, kontak, dan hero image kecil.
- Hero image tidak boleh mendominasi halaman, mengurangi keterbacaan, atau memakai background penuh yang boros tinta.
- PDF dibuat dari route HTML cetak Astro dengan Chromium/Playwright. Data sumber tetap collection `trainings`, bukan HTML hasil build di `dist/`.
- Folder `dist/` adalah docroot hasil build, bukan sumber konten atau tempat menyimpan source PDF.

### Nama file dan URL

- Nama file harus mengikuti pola `pelatihan-<slug>.pdf`, misalnya `pelatihan-calon-ahli-k3-listrik.pdf`.
- Slug memakai slug record pelatihan yang sudah ada; tidak membuat variasi slug baru.
- Jika judul sudah diawali “Pelatihan”, awalan tidak boleh digandakan.
- Asset publik berada di `public/downloads/pelatihan/<tahun>/` dan URL unduhnya berbentuk relatif terhadap situs, misalnya `/downloads/pelatihan/2027/pelatihan-calon-ahli-k3-listrik.pdf`.
- Tahun ditempatkan pada folder, bukan suffix nama file, sehingga asset tahun berikutnya dapat ditambahkan tanpa mengganti pola nama pelatihan.

### Anchor halaman pelatihan di dalam PDF

- Teks anchor yang terlihat bukan URL mentah. Format finalnya adalah:
  `Kunjungi Halaman Pelatihan <title>`.
- Jika `<title>` sudah diawali “Pelatihan”, kata tersebut tidak ditambahkan lagi.
- Link tersebut tetap memakai URL absolut agar tetap dapat diklik setelah PDF diunduh atau dibuka di perangkat lain.
- Domain produksi final yang wajib digunakan adalah `https://www.adyuta-academy.id`.
- Contoh target final:
  `https://www.adyuta-academy.id/pelatihan/calon-ahli-k3-listrik/`.
- `adyuta-academy.lan` hanya boleh digunakan sebagai host lokal saat proses generate/preview di VPS; domain tersebut tidak boleh tertanam di PDF produksi.
- URL kanonis yang direpresentasikan oleh target tetap memiliki path `/pelatihan/<slug>/` dengan trailing slash.

### WhatsApp pada PDF

- Nomor yang ditampilkan dan ditautkan adalah `+62 858-8358-3090` melalui sumber organisasi repo.
- Link WhatsApp harus dapat diklik atau ditap pada mobile.
- Pesan WhatsApp harus dibuat spesifik untuk pelatihan yang sedang ditampilkan, dengan isi yang meminta informasi jadwal, persyaratan, dan pendaftaran.
- Jika judul belum diawali “Pelatihan”, pesan menambahkan satu awalan “Pelatihan”; jika sudah ada, tidak boleh terjadi duplikasi.

### Urutan kerja dan status implementasi

- PDF 01 `pelatihan-calon-ahli-k3-listrik.pdf`, PDF 02 `pelatihan-calon-ahli-k3-umum.pdf`, PDF 03 `pelatihan-juru-ikat-rigger.pdf`, PDF 04 `pelatihan-operator-alat-berat.pdf`, PDF 05 `pelatihan-operator-boiler-kelas-i.pdf`, PDF 06 `pelatihan-operator-boiler-kelas-ii.pdf`, PDF 07 `pelatihan-operator-crane-kelas-i.pdf`, PDF 08 `pelatihan-operator-crane-kelas-ii.pdf`, PDF 09 `pelatihan-operator-crane-kelas-iii.pdf`, PDF 10 `pelatihan-operator-forklift-kelas-ii.pdf`, PDF 11 `pelatihan-operator-penggerak-mula-i.pdf`, PDF 12 `pelatihan-operator-penggerak-mula-ii.pdf`, PDF 13 `pelatihan-operator-ptp-i.pdf`, PDF 14 `pelatihan-operator-ptp-ii.pdf`, PDF 15 `pelatihan-petugas-damkar-kelas-a.pdf`, PDF 16 `pelatihan-petugas-damkar-kelas-b.pdf`, PDF 17 `pelatihan-petugas-damkar-kelas-c.pdf`, PDF 18 `pelatihan-petugas-damkar-kelas-d.pdf`, PDF 19 `pelatihan-petugas-k3-penyelamat-ruang-terbatas-rescuer.pdf`, PDF 20 `pelatihan-supervisi-perancah.pdf`, PDF 21 `pelatihan-teknisi-k3-deteksi-gas-ruang-terbatas.pdf`, PDF 22 `pelatihan-teknisi-k3-listrik.pdf`, PDF 23 `pelatihan-teknisi-k3-ruang-terbatas-cse.pdf`, PDF 24 `pelatihan-teknisi-perancah.pdf`, PDF 25 `pelatihan-tkbt-i.pdf`, PDF 26 `pelatihan-tkbt-ii.pdf`, PDF 27 `pelatihan-tkpk-i.pdf`, dan PDF 28 `pelatihan-tkpk-ii.pdf` untuk tahun 2027 sudah dibuat, diverifikasi A4 satu halaman, dipasang dengan anchor halaman pelatihan dan link WhatsApp, lalu dipush.
- PDF 02 memakai URL `/downloads/pelatihan/2027/pelatihan-calon-ahli-k3-umum.pdf` dan memuat ringkasan jadwal 12 angkatan tahun 2027.
- PDF 03 memakai URL `/downloads/pelatihan/2027/pelatihan-juru-ikat-rigger.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 04 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-alat-berat.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 05 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-boiler-kelas-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 06 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-boiler-kelas-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 07 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 08 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 09 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-iii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 10 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-forklift-kelas-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 11 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-penggerak-mula-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 12 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-penggerak-mula-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 13 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-ptp-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 14 memakai URL `/downloads/pelatihan/2027/pelatihan-operator-ptp-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 15 memakai URL `/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-a.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 16 memakai URL `/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-b.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 17 memakai URL `/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-c.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 18 memakai URL `/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-d.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 19 memakai URL `/downloads/pelatihan/2027/pelatihan-petugas-k3-penyelamat-ruang-terbatas-rescuer.pdf` dan memakai block `materi-pelatihan` melalui fallback template; slug halaman tetap `petugas-k3-penyelamat-ruang-terbatas` sesuai content repo.
- PDF 20 memakai URL `/downloads/pelatihan/2027/pelatihan-supervisi-perancah.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 21 memakai URL `/downloads/pelatihan/2027/pelatihan-teknisi-k3-deteksi-gas-ruang-terbatas.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 22 memakai URL `/downloads/pelatihan/2027/pelatihan-teknisi-k3-listrik.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 23 memakai URL `/downloads/pelatihan/2027/pelatihan-teknisi-k3-ruang-terbatas-cse.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 24 memakai URL `/downloads/pelatihan/2027/pelatihan-teknisi-perancah.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 25 memakai URL `/downloads/pelatihan/2027/pelatihan-tkbt-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 26 memakai URL `/downloads/pelatihan/2027/pelatihan-tkbt-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 27 memakai URL `/downloads/pelatihan/2027/pelatihan-tkpk-i.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- PDF 28 memakai URL `/downloads/pelatihan/2027/pelatihan-tkpk-ii.pdf` dan memakai block `materi-pelatihan` melalui fallback template.
- Build produksi terakhir menghasilkan 403 halaman statis tanpa error build. Peringatan tentang collection `pages` dan `services` kosong adalah kondisi repo yang sudah ada dan bukan kegagalan PDF.
- Test kontrak PDF mencakup nama file, URL publik, URL halaman produksi, label anchor, dan pesan WhatsApp spesifik.
- Commit implementasi terkait saat ini:
  - `6558a18` — rencana PDF pelatihan.
  - `3261b20` — implementasi awal PDF pelatihan 01.
  - `74c2f12` — link WhatsApp yang dapat diklik dengan pesan spesifik.
  - `179cf81` — anchor halaman pelatihan dengan domain produksi.
  - `1274d1c` — koreksi domain final menjadi `www.adyuta-academy.id`.
- Perubahan `src/pages/index.astro` dan upload image lama yang belum terkait tidak boleh ikut distage saat melanjutkan pekerjaan PDF.

### Riwayat koreksi domain

- `adyuta-academy.lan` sempat digunakan untuk lingkungan lokal dan kemudian dipastikan bukan domain produksi.
- `www.adyuta-academi.id` sempat tertulis karena salah ketik dan sudah dibatalkan.
- Domain produksi yang benar dan final adalah `www.adyuta-academy.id`.

## Global Constraints

- Setiap PDF individual harus berukuran A4 portrait dan tepat satu halaman.
- Satu PDF mewakili satu pelatihan.
- Data editorial harus berasal dari `src/content/trainings/`; jangan menjadikan HTML `dist/` sebagai sumber data.
- Setiap halaman PDF harus memuat logo Adyuta dan nomor telepon/WhatsApp sesuai sumber organisasi di repo.
- Hero image pelatihan boleh digunakan, tetapi ukurannya harus kecil dan tidak boleh mengalahkan keterbacaan informasi.
- Nama file wajib mengandung `pelatihan` dan judul pelatihan dalam format URL-safe lowercase dengan tanda hubung:
  `pelatihan-<title>.pdf`.
- Jika judul mengandung tanda baca atau singkatan, gunakan bentuk slug yang sudah dipakai record pelatihan; jangan membuat variasi nama file yang tidak stabil.
- Contoh: `pelatihan-calon-ahli-k3-listrik.pdf`, `pelatihan-operator-boiler-kelas-i.pdf`, `pelatihan-tkpk-ii.pdf`.
- Jika judul editorial sudah diawali kata “Pelatihan”, jangan menggandakan kata tersebut pada nama file.
- Asset PDF disimpan di `public/downloads/pelatihan/<tahun>/` agar setiap tahun dapat memiliki asset sendiri dan dilayani langsung oleh situs static.
- Halaman pelatihan harus menyediakan preview PDF portrait dan tombol unduh PDF yang merujuk asset yang sama.
- Preview harus memiliki fallback link untuk browser yang tidak mendukung embedded PDF, terutama perangkat mobile.
- Commit harus dibuat per pelatihan setelah PDF, preview, validasi, dan build untuk pelatihan tersebut selesai.
- Jangan men-stage atau menghapus upload lama yang tidak terkait di `public/images/`.
- Jangan memasukkan teks editorial baru langsung ke komponen jika seharusnya berasal dari content record.
- Perubahan pada homepage yang sedang berjalan di `src/pages/index.astro` tetap dipertahankan dan tidak boleh tertimpa saat mengerjakan PDF.

## Scope and non-goals

### Scope saat ini

- 28 PDF individual, urut dari 01 sampai 28.
- Satu halaman A4 per pelatihan.
- Preview dan tombol unduh pada halaman pelatihan terkait.
- Logo, nomor WhatsApp, judul, ringkasan, tujuan/kompetensi, peserta atau persyaratan, materi utama, dan kontak.
- Validasi ukuran kertas, jumlah halaman, keberadaan teks penting, dan keberadaan asset.
- Halaman sampul depan katalog gabungan 2027 sudah dibuat sebagai route cetak A4 dan asset PDF terpisah untuk digabungkan pada tahap final.
- Daftar isi katalog gabungan 2027 sudah dibuat sebagai halaman kedua dengan 28 baris program dan link internal menuju halaman pelatihan masing-masing.
- PDF katalog gabungan 2027 sudah dibuat menjadi 30 halaman A4: sampul, daftar isi, dan 28 halaman pelatihan.

### Bukan scope batch pertama

- PDF katalog gabungan 28 pelatihan sudah tersedia di `public/downloads/pelatihan/2027/katalog-pelatihan-2027.pdf`; daftar isi dan link internal sudah terpasang.
- Sampul depan dan sampul belakang katalog gabungan.
- Daftar isi katalog gabungan.

Asset sampul `adyuta-academy-catalog-cover.webp` dipakai oleh route `/cetak/katalog-pelatihan-2027/` dan output `public/downloads/pelatihan/2027/katalog-pelatihan-2027-sampul-depan.pdf`. Sampul sudah divalidasi A4 satu halaman, menggunakan logo, nomor WhatsApp yang dapat diklik, dan identitas edisi 2027. Sampul belakang belum dibuat dan tetap menjadi tahap berikutnya bila diperlukan.

Daftar isi memakai route `/cetak/katalog-pelatihan-2027/daftar-isi/` dan output sementara `public/downloads/pelatihan/2027/katalog-pelatihan-2027-daftar-isi.pdf`. Generator `scripts/generate-training-catalog.mjs` menggabungkan sampul, daftar isi, dan seluruh PDF pelatihan, lalu menambahkan 28 anotasi link internal pada halaman daftar isi. Karena jumlah halaman menjadi tepat 30, katalog ini siap dicetak bolak-balik dalam 15 lembar A4 tanpa halaman kosong.

## Target file and responsibilities

- Create: `src/components/training/TrainingPdfSection.astro` — section preview portrait, tombol unduh, fallback link, dan aksesibilitas.
- Create: `src/lib/training-pdf.ts` — fungsi penamaan file dan pemetaan asset PDF berdasarkan record training.
- Create: `src/pages/cetak/pelatihan/[slug].astro` atau template cetak setara — HTML print-only yang mengambil satu record training.
- Create: `scripts/generate-training-pdf.mjs` — render halaman cetak menggunakan Chromium/Playwright, memaksa format A4 portrait, dan menulis satu file PDF.
- Create: `tests/training-pdf-contract.test.mjs` — pengujian kontrak nama file, pemetaan slug, dan markup/link preview.
- Modify: `src/pages/pelatihan/[slug]/index.astro` — sisipkan `TrainingPdfSection` pada posisi yang konsisten setelah informasi utama dan sebelum CTA akhir.
- Create per batch: `public/downloads/pelatihan/<tahun>/pelatihan-<title>.pdf` — output final satu pelatihan untuk satu tahun.
- Do not modify: file upload lama yang tidak terkait dan file hasil build `dist/` sebagai source.

## PDF page contract

Setiap halaman PDF harus memiliki komposisi tetap:

1. Header: logo Adyuta Academy, label katalog/profil pelatihan, dan nomor WhatsApp.
2. Judul: judul record training secara konsisten.
3. Hero image kecil: rasio terjaga, tidak memenuhi halaman, dan memiliki alt text yang menjelaskan pelatihan.
4. Ringkasan: blok pertama menjelaskan apa pelatihan tersebut dan dimulai dengan judul record.
5. Informasi inti: tujuan/kompetensi, peserta atau persyaratan, serta materi atau cakupan utama.
6. Footer: nomor WhatsApp, email atau kontak yang tersedia dari `src/lib/organization.ts`, dan nomor halaman bila diperlukan.
7. Jadwal ringkas: tahun jadwal dan rentang tanggal pelaksanaan dari collection `schedules`, ditampilkan dalam grid padat agar tidak mengganggu komposisi satu halaman.

Aturan layout:

- Gunakan `@page { size: A4 portrait; margin: ... }`.
- Gunakan ukuran font cetak yang terbaca dan kontras tinggi.
- Gunakan `break-inside: avoid` pada blok informasi.
- Jangan membiarkan satu blok heading terpisah dari isi utamanya.
- Hero image menggunakan ukuran terbatas; hindari background image penuh yang mengurangi keterbacaan dan boros tinta.
- Semua isi harus muat satu halaman. Jika record terlalu panjang, gunakan ringkasan terstruktur dan item utama yang sudah ada di data; jangan mengecilkan font sampai tidak terbaca.
- Jadwal pada PDF hanya menampilkan tahun dan rentang tanggal singkat. Detail lengkap tetap tersedia pada halaman jadwal situs.

## Web preview contract

`TrainingPdfSection` harus:

- Menerima `pdfUrl`, `pdfFileName`, `trainingTitle`, dan bila diperlukan `downloadLabel` sebagai props.
- Menampilkan heading yang jelas, misalnya “Profil pelatihan dalam PDF”.
- Menampilkan preview portrait dengan rasio A4, bukan container landscape.
- Memiliki tombol `Unduh PDF` dengan `download` atau perilaku unduh yang konsisten.
- Memiliki link fallback “Buka PDF di tab baru”.
- Menyediakan teks bantuan singkat jika embedded viewer tidak tersedia.
- Tidak membuat request ke URL yang tidak ada.
- Tidak menggandakan isi PDF secara penuh di HTML; halaman web tetap menjadi sumber informasi utama yang dapat diakses dan dicari.

## Training order and output names

Gunakan urutan ini dan commit satu per satu:

1. 01 — Calon Ahli K3 Listrik → `pelatihan-calon-ahli-k3-listrik.pdf`
2. 02 — Calon Ahli K3 Umum → `pelatihan-calon-ahli-k3-umum.pdf`
3. 03 — Juru Ikat (Rigger) → `pelatihan-juru-ikat-rigger.pdf`
4. 04 — Operator Alat Berat → `pelatihan-operator-alat-berat.pdf`
5. 05 — Operator Boiler Kelas I → `pelatihan-operator-boiler-kelas-i.pdf`
6. 06 — Operator Boiler Kelas II → `pelatihan-operator-boiler-kelas-ii.pdf`
7. 07 — Operator Crane Kelas I → `pelatihan-operator-crane-kelas-i.pdf`
8. 08 — Operator Crane Kelas II → `pelatihan-operator-crane-kelas-ii.pdf`
9. 09 — Operator Crane Kelas III → `pelatihan-operator-crane-kelas-iii.pdf`
10. 10 — Operator Forklift Kelas II → `pelatihan-operator-forklift-kelas-ii.pdf`
11. 11 — Operator Penggerak Mula I → `pelatihan-operator-penggerak-mula-i.pdf`
12. 12 — Operator Penggerak Mula II → `pelatihan-operator-penggerak-mula-ii.pdf`
13. 13 — Operator PTP I → `pelatihan-operator-ptp-i.pdf`
14. 14 — Operator PTP II → `pelatihan-operator-ptp-ii.pdf`
15. 15 — Petugas Damkar Kelas A → `pelatihan-petugas-damkar-kelas-a.pdf`
16. 16 — Petugas Damkar Kelas B → `pelatihan-petugas-damkar-kelas-b.pdf`
17. 17 — Petugas Damkar Kelas C → `pelatihan-petugas-damkar-kelas-c.pdf`
18. 18 — Petugas Damkar Kelas D → `pelatihan-petugas-damkar-kelas-d.pdf`
19. 19 — Petugas K3 Penyelamat Ruang Terbatas (Rescuer) → `pelatihan-petugas-k3-penyelamat-ruang-terbatas-rescuer.pdf`
20. 20 — Supervisi Perancah → `pelatihan-supervisi-perancah.pdf`
21. 21 — Teknisi K3 Deteksi Gas Ruang Terbatas → `pelatihan-teknisi-k3-deteksi-gas-ruang-terbatas.pdf`
22. 22 — Teknisi K3 Listrik → `pelatihan-teknisi-k3-listrik.pdf`
23. 23 — Teknisi K3 Ruang Terbatas (CSE) → `pelatihan-teknisi-k3-ruang-terbatas-cse.pdf`
24. 24 — Teknisi Perancah → `pelatihan-teknisi-perancah.pdf`
25. 25 — TKBT I → `pelatihan-tkbt-i.pdf`
26. 26 — TKBT II → `pelatihan-tkbt-ii.pdf`
27. 27 — TKPK I → `pelatihan-tkpk-i.pdf`
28. 28 — TKPK II → `pelatihan-tkpk-ii.pdf`

## Review Focus

- A4 page size and one-page output: PDF metadata must report A4 dimensions and exactly one page.
- Long titles and dense content: title and core information must remain readable and inside the page.
- Missing or mismatched assets: preview URL, download URL, filesystem output, and training slug must agree.
- Mobile preview: embedded PDF must degrade to a clear open/download link without breaking the training page.
- Organization identity: every PDF must show the same logo and WhatsApp number as the repository source.

## Implementation tasks

### Task 1: Define the naming and PDF mapping contract

**Files:**
- Create: `src/lib/training-pdf.ts`
- Test: `tests/training-pdf-contract.test.mjs`

- [ ] Write tests for all representative names, including parentheses, Roman numerals, and titles containing “Pelatihan”.
- [ ] Implement one canonical filename function that returns `pelatihan-<slug>.pdf` without duplicate `pelatihan`.
- [ ] Implement the public URL function returning `/downloads/pelatihan/<filename>`.
- [ ] Run the contract tests and confirm the expected filenames.
- [ ] Commit the mapping contract independently if no unrelated changes are included.

### Task 2: Build the one-page A4 print template

**Files:**
- Create: `src/pages/cetak/pelatihan/[slug].astro`
- Modify if needed: shared organization or image helpers only when an existing helper is the correct source.

- [ ] Read the training schema and representative records before selecting fields.
- [ ] Render only the structured fields supported by the schema.
- [ ] Add logo and organization contact data from the existing repo source.
- [ ] Add the small featured image with the existing training alt convention.
- [ ] Add print CSS for A4 portrait, margins, page breaks, readable typography, and one-page composition.
- [ ] Render the 01 page in a browser and inspect it at print scale.
- [ ] Confirm no unsupported field, invented business data, or missing relationship is introduced.

### Task 3: Add the reusable web PDF section

**Files:**
- Create: `src/components/training/TrainingPdfSection.astro`
- Modify: `src/pages/pelatihan/[slug]/index.astro`
- Test: `tests/training-pdf-contract.test.mjs`

- [ ] Add the section after the principal training information and before the final CTA.
- [ ] Pass the training title, PDF URL, filename, and accessible labels from the page data.
- [ ] Render a portrait preview, download button, and fallback new-tab link.
- [ ] Verify that the section does not display a broken preview before the PDF exists; for the first batch, create the PDF before enabling its final link.
- [ ] Check desktop and mobile widths, including a narrow viewport.
- [ ] Run `npm run check` and the relevant tests.

### Task 4: Generate and validate PDF 01

**Files:**
- Create: `scripts/generate-training-pdf.mjs` if not already created in the reusable setup.
- Create: `public/downloads/pelatihan/2027/pelatihan-calon-ahli-k3-listrik.pdf`
- Modify: the 01 training page only.

- [ ] Render the 01 print route with Chromium/Playwright using A4 portrait settings.
- [ ] Sertakan jadwal ringkas tahun aktif dari collection `schedules` dan pastikan output tetap satu halaman.
- [ ] Inspect PDF metadata and confirm one page, A4 dimensions, non-empty text, logo, WhatsApp number, title, and image.
- [ ] Confirm the related page preview and download button resolve to the same public file.
- [ ] Run `git diff --check`, `npm run check`, `npm test`, and `npm run build`.
- [ ] Commit only the reusable setup, 01 PDF, and 01 page integration with a focused message.
- [ ] Push the commit before proceeding to 02.

### Task 5: Repeat the generate–inspect–validate–commit cycle for 02–28

- [ ] For each training, verify the source record and filename against the list above.
- [ ] Generate exactly one A4 portrait page.
- [ ] Inspect title, logo, WhatsApp, image, text density, and page count.
- [ ] Attach preview and download link to the matching page.
- [ ] Run the relevant check/build.
- [ ] Create one commit for that training and push it before starting the next training.
- [ ] Never use a broad `git add -A`; stage only intended PDF, page, template, and test files.

### Task 6: Final inventory and handoff

- [ ] Verify all 28 PDF files exist under `public/downloads/pelatihan/`.
- [ ] Verify all 28 training pages contain the corresponding PDF section and working URL.
- [ ] Verify there are no duplicate filenames, dangling links, or missing assets.
- [ ] Run the full checks: `git diff --check`, `npm run check`, `npm test`, and `npm run build`.
- [ ] Report each commit, PDF filename, page count, and final build result.

## Resume checklist

When continuing this work in a later session:

- [ ] Read this file completely.
- [ ] Run `git status --short` and inspect the latest training-PDF commit.
- [ ] Determine the next number from the output list and existing files.
- [ ] Do not regenerate or overwrite a committed PDF unless the user explicitly requests a correction.
- [ ] Check that any current homepage work in `src/pages/index.astro` remains intact.
- [ ] Continue with the next training using the same validation and commit sequence.
