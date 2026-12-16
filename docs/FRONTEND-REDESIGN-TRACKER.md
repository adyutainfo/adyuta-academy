# Adyuta Academy — Frontend Redesign Tracker

Dokumen ini adalah catatan kendali tahapan pembangunan ulang frontend pada repository `adyutainfo/adyuta-academy`.

## Tujuan dan batas pekerjaan

- **Repository implementasi:** `adyutainfo/adyuta-academy`.
- **Repository sumber materi dan acuan:** `betracom/pusattraining`.
- **Tujuan:** membangun situs baru untuk PT. Adyuta Buana Mandiri dengan mengambil standar kelengkapan penyajian master pelatihan dari Pusattraining.
- **Prinsip:** identitas dan operasional target harus milik Adyuta; jadwal/batch historis lintas tahun Pusattraining diabaikan; struktur penyajian master training wajib mengikuti benchmark Pusattraining; materi teknis tidak boleh dikarang.

## Cakupan katalog resmi Adyuta Academy

**Jumlah program: 22.** Daftar berikut adalah whitelist katalog target; program lain dari Pusattraining tidak boleh ikut dimigrasikan atau ditampilkan sebagai program Adyuta.

1. Calon Ahli K3 Listrik
2. Calon Ahli K3 Umum
3. Operator Boiler Kelas I
4. Operator Boiler Kelas II
5. Operator Penggerak Mula I
6. Operator Penggerak Mula II
7. Operator PTP I
8. Operator PTP II
9. Petugas Damkar Kelas A
10. Petugas Damkar Kelas B
11. Petugas Damkar Kelas C
12. Petugas Damkar Kelas D
13. Petugas K3 Penyelamat Ruang Terbatas (Rescuer)
14. Supervisi Perancah
15. Teknisi K3 Deteksi Gas Ruang Terbatas
16. Teknisi K3 Listrik
17. Teknisi K3 Ruang Terbatas (CSE)
18. Teknisi Perancah
19. TKBT I
20. TKBT II
21. TKPK I
22. TKPK II

### Backlog kandidat tambahan dari `../adyutainfo`

Keenam program berikut tersedia sebagai master di repository `../adyutainfo`, tetapi belum termasuk whitelist 22 program resmi Adyuta Academy. Entri ini dicatat sebagai backlog pembuatan konten; jangan menambahkan ke katalog atau `approved-training-programs.ts` sebelum identitas bisnis, sumber materi, regulasi, dan struktur kontennya diaudit serta disetujui.

| Status | Program | Target master Academy |
|---|---|---|
| [x] | Juru Ikat (Rigger) | `juru-ikat-rigger.md` |
| [ ] | Operator Alat Berat | `operator-alat-berat.md` |
| [ ] | Operator Crane Kelas I | `operator-crane-kelas-i.md` |
| [ ] | Operator Crane Kelas II | `operator-crane-kelas-ii.md` |
| [ ] | Operator Crane Kelas III | `operator-crane-kelas-iii.md` |
| [ ] | Operator Forklift Kelas II | `operator-forklift-kelas-ii.md` |

**Aturan backlog:** setiap master baru harus mengikuti schema training, memiliki `id` dan `ulid` baru, description yang diawali `<title> adalah ...`, `featuredImage` WebP dengan alt spesifik, block/component eksplisit, serta rendered HTML test sebelum masuk whitelist katalog.

**Aturan penyajian:** setiap master pelatihan harus memiliki kelengkapan dan hierarki informasi setara halaman pelatihan Pusattraining. Acuan hanya untuk struktur, kedalaman, dan pola penyajian konten. Identitas visual, desain halaman, tipografi, warna, komposisi, serta komponen frontend dibangun berbeda dan khas Adyuta Academy. Jadwal/batch historis sumber tidak digunakan.

## Arti status

- [x] Selesai dan sudah diverifikasi.
- [ ] Belum dikerjakan atau belum diverifikasi.
- Status hanya boleh diubah menjadi selesai setelah hasil tahap diperiksa. Jika ada pekerjaan parsial, catat pada bagian catatan tahap tanpa mencentang kotaknya.

## Ringkasan progres

| Tahap | Status | Hasil utama |
|---|---|---|
| 0. Pemeriksaan repository dan akses | [x] | Repository target ditemukan, branch utama dan akses diperiksa. |
| 1. Audit sumber dan kontrak materi | [ ] | Audit struktur dan schema utama selesai; audit materi per file dan pemetaan dependensi masih berjalan. |
| 2. Inventaris kebutuhan dan keputusan desain | [x] | Identitas PT. Adyuta Buana Mandiri, whitelist 22 program, standar penyajian setara Pusattraining, dan visualisasi khas Adyuta ditetapkan. |
| 3. Fondasi aplikasi Astro | [ ] | Install, check, build, dan smoke test dev sudah lulus di CI; lockfile masih perlu disimpan. |
| 4. Migrasi model data dan materi | [ ] | Schema awal lima collection dibuat; validasi runtime, relasi, dan migrasi record belum selesai. |
| 5. Design system dan komponen dasar | [ ] | Token awal, layout, navigasi, header/footer, PageHero, Breadcrumb, EmptyState, dan SectionHeading tersedia; QA masih berjalan. |
| 6. Implementasi halaman utama dan katalog | [ ] | Homepage, katalog, kategori, dan pencarian/filter. |
| 7. Implementasi detail pelatihan dan jadwal | [ ] | Detail program, daftar jadwal, kalender/arsip, dan detail batch. |
| 8. Implementasi artikel dan halaman informasi | [ ] | Artikel, halaman statis, kontak, dan blok konten. |
| 9. SEO, aksesibilitas, dan optimasi | [ ] | Metadata, structured data, sitemap, aksesibilitas, dan performa. |
| 10. QA dan validasi produksi | [ ] | Pemeriksaan konten, tautan, responsive, test, dan production build. |
| 11. Review akhir dan penutupan | [ ] | Audit hasil akhir, catatan risiko, dan status siap rilis. |

---

## Rincian tahapan

### 0. Pemeriksaan repository dan akses — [x] SELESAI

- [x] Memastikan repository target `adyutainfo/adyuta-academy` dapat diakses.
- [x] Memastikan branch default adalah `main`.
- [x] Memeriksa izin akses repository untuk membaca dan menulis.
- [x] Memeriksa commit awal dan isi root repository.
- [x] Memastikan repository target masih berupa repository awal, belum memiliki scaffold aplikasi Astro.
- [x] Memastikan belum ada perubahan kode aplikasi yang dilakukan sebelum audit.

**Hasil pemeriksaan:** branch `main` saat audit hanya memiliki commit `de1686b` (`Initial commit`). Root berisi `.gitignore`, `LICENSE`, dan `README.md`; folder aplikasi dan folder `docs/` belum tersedia.

### 1. Audit sumber dan kontrak materi — [ ] DALAM PROSES

- [x] Memeriksa struktur root repository `betracom/pusattraining`.
- [x] Membaca `package.json` dan `astro.config.mjs`.
- [x] Membaca `AGENTS.md` untuk aturan kerja repository sumber.
- [x] Membaca `docs/DESIGN-SYSTEM-REFERENCE.md`.
- [x] Membaca `docs/CONTENT-DRIVEN-PAGE-ARCHITECTURE.md`.
- [x] Membaca `docs/COMPONENT-BLOCK-INVENTORY.md`.
- [ ] Audit lanjutan seluruh schema collection, konten, route, komponen, dan script sebelum migrasi dimulai.
- [ ] Memetakan setiap file/materi yang akan dipindahkan dan memeriksa dependensinya.

**Temuan audit lanjutan:**

- Inventaris hitungan, sampel frontmatter, dan risiko migrasi dicatat pada [SOURCE-CONTENT-INVENTORY.md](./SOURCE-CONTENT-INVENTORY.md).
- Konten sumber mengandung brand, kontak, harga, lokasi, dan status jadwal milik BETRACOM/Pusattraining; data tersebut tidak boleh diwariskan otomatis ke Adyuta Academy.

- Schema sumber aktual memiliki lima collection: pages, trainings, schedules, articles, dan services.
- Schema schedule memuat identitas schedule/publisher/training, tanggal ISO, zona waktu, status, registrasi, delivery, venue, completion, dan distribusi per situs.
- Struktur sumber memiliki direktori blocks, components (shared/content/training/schedule), layouts, lib, pages, content, data, dan scripts.
- Route dan URL historis perlu diaudit sebelum menetapkan redirect atau mengubah slug.

**Temuan awal yang sudah diketahui:**

- Repository sumber menggunakan Astro, TypeScript, dan Tailwind CSS.
- Pendekatan konten adalah content-driven dengan Markdown/frontmatter dan Astro Content Collections.
- Entitas utama mencakup pages, articles, trainings, dan schedules.
- Relasi program pelatihan dan jadwal/batch harus dipertahankan; satu program dapat memiliki beberapa jadwal.
- Identitas `id`, `ulid`, `slug`, serta `scheduleId` memiliki fungsi berbeda dan tidak boleh dipertukarkan.
- Arah desain sumber: corporate training directory, profesional, mudah dipindai, deep slate dan warm amber.
- Inventaris komponen sumber masih menyatakan beberapa bagian scaffold, integrasi route, dan QA perlu diselesaikan. Karena itu, audit lanjutan tetap diperlukan sebelum memutuskan apa yang dipakai atau dibangun ulang.

### 2. Inventaris kebutuhan dan keputusan desain — [x] SELESAI (DIPERBARUI)

- [ ] Inventarisasi halaman dan route yang wajib tersedia pada rilis pertama.
- [ ] Tentukan prioritas pengalaman pengguna: menemukan program, memahami detail, melihat jadwal, dan menghubungi/daftar.
- [ ] Tetapkan sitemap dan struktur navigasi.
- [ ] Tetapkan arah visual final untuk Adyuta Academy; jangan menganggap identitas visual repository sumber harus disalin.
- [ ] Tetapkan palet warna, tipografi, grid, spacing, radius, shadow, dan aturan gambar.
- [ ] Tetapkan aturan responsive untuk mobile, tablet, dan desktop.
- [ ] Catat keputusan desain dan alasan perubahan dari referensi.

**Kriteria selesai:** ruang lingkup halaman dan keputusan desain cukup jelas untuk diterapkan secara konsisten.

**Dokumen keputusan:** [REQUIREMENTS-AND-DESIGN-DECISIONS.md](./REQUIREMENTS-AND-DESIGN-DECISIONS.md).

**Aturan yang mengikat:** identitas perusahaan berasal dari PT. Adyuta Buana Mandiri; jadwal historis sumber tidak digunakan; hanya 22 program dalam whitelist di atas yang menjadi katalog Adyuta. Penyajian konten setara Pusattraining, tetapi visualisasi frontend harus berbeda dan khas Adyuta.

**Aturan baru yang mengikat:** identitas perusahaan, kontak, dan jam operasional berasal dari PT. Adyuta Buana Mandiri. Jadwal/batch historis lintas tahun Pusattraining tidak digunakan. Master pelatihan harus mempertahankan kedalaman dan hierarki penyajian Pusattraining; detail penerimaan ada di [ORGANIZATION-AND-CONTENT-POLICY.md](./ORGANIZATION-AND-CONTENT-POLICY.md).

### 3. Fondasi aplikasi Astro — [ ] DALAM PROSES

- [ ] Siapkan `package.json`, lockfile, versi Node, dan scripts.
- [ ] Siapkan konfigurasi Astro dan TypeScript.
- [ ] Integrasikan Tailwind CSS sesuai versi yang dipilih.
- [ ] Siapkan struktur direktori `src/`, `public/`, dan `docs/`.
- [ ] Siapkan entry stylesheet dan reset/base styles.
- [ ] Siapkan layout dasar dan halaman sementara.
- [ ] Pastikan perintah install, dev, check, dan build berjalan.
- [ ] Dokumentasikan cara menjalankan proyek.

**Kriteria selesai:** aplikasi Astro dapat dijalankan secara lokal dan production build berhasil.

**Catatan verifikasi:** GitHub Actions berhasil menjalankan `npm install`, `npm run check`, `npm run build`, dan smoke test `npm run dev` pada commit `0371303`. Lockfile belum di-commit; siapkan sebelum rilis/deployment agar dependency reproducible.

### 4. Migrasi model data dan materi — [ ] DALAM PROSES

- [ ] Audit schema aktual dari setiap collection sumber.
- [ ] Tentukan schema final di repository target tanpa mengubah makna kontrak secara sepihak.
- [ ] Siapkan Astro Content Collections untuk pages, articles, trainings, dan schedules sesuai kebutuhan.
- [ ] Migrasikan materi dan frontmatter dengan menjaga fakta, identitas, slug, tanggal, serta relasi.
- [ ] Validasi keunikan identitas dan seluruh referensi relasi.
- [ ] Catat konten yang tidak lengkap, ambigu, atau memerlukan verifikasi; jangan mengisi dengan asumsi.
- [ ] Pastikan pemisahan master training dan schedule/batch tetap konsisten.
- [x] Buat pemeriksaan otomatis dasar untuk identitas dan relasi wajib; perlu test serta penyesuaian setelah data dimigrasikan.

**Dokumen model:** [CONTENT-MODEL.md](./CONTENT-MODEL.md).

**Kriteria selesai:** seluruh materi yang disepakati termuat, tervalidasi, dan dapat diakses melalui model konten.

### 5. Design system dan komponen dasar — [ ] DALAM PROSES

- [ ] Buat design tokens dan global styles.
- [ ] Implementasikan tipografi, container, grid, dan breakpoint.
- [ ] Implementasikan header, navigasi desktop/mobile, dan footer.
- [ ] Implementasikan button, link, badge, breadcrumb, card, section heading, dan form field.
- [ ] Implementasikan state focus, hover, active, disabled, dan error.
- [ ] Pastikan komponen menggunakan semantic HTML dan dapat diakses dengan keyboard.
- [ ] Dokumentasikan komponen dan aturan penggunaannya.

**Kriteria selesai:** komponen dasar konsisten, responsive, dan siap dipakai lintas halaman.

### 6. Halaman utama dan katalog — [ ] DALAM PROSES

- [ ] Bangun homepage dengan hero dan jalur pencarian program yang jelas.
- [ ] Tampilkan kategori dan program unggulan dari data aktual.
- [ ] Tampilkan jadwal terdekat dari collection schedules.
- [ ] Bangun katalog seluruh program.
- [ ] Implementasikan pencarian dan filter yang relevan.
- [ ] Implementasikan empty state dan pagination/load-more bila dibutuhkan.
- [ ] Pastikan semua tautan menuju route yang benar.

**Kriteria selesai:** pengunjung dapat menemukan program dari homepage maupun katalog.

### 7. Detail pelatihan dan jadwal — [ ] DALAM PROSES

- [ ] Bangun halaman detail training berbasis data.
- [ ] Lengkapi seluruh jenis block dan hierarki informasi training sesuai benchmark Pusattraining; renderer awal saat ini belum setara dan tidak boleh dianggap final.
- [ ] Tampilkan jadwal terkait berdasarkan relasi yang benar.
- [ ] Bangun indeks jadwal dan filter jadwal.
- [ ] Bangun arsip jadwal bulanan bila diperlukan oleh kontrak URL/data.
- [ ] Bangun detail schedule/batch bila menjadi bagian arsitektur final.
- [ ] Bedakan status jadwal dan CTA sesuai data sumber.
- [ ] Pastikan tidak ada fakta operasional yang disalin secara keliru dari master training ke batch atau sebaliknya.

**Kriteria selesai:** alur dari program ke jadwal spesifik berfungsi dan relasi datanya benar.

### 8. Artikel dan halaman informasi — [ ]

- [ ] Bangun halaman daftar artikel dan kartu artikel.
- [ ] Bangun detail artikel dengan struktur heading yang benar.
- [ ] Bangun halaman informasi seperti tentang, kontak, dan halaman layanan yang memang dibutuhkan.
- [ ] Implementasikan blok konten yang diperlukan dan sesuai schema.
- [ ] Pastikan artikel editorial tidak tercampur dengan materi promosi/brosur.
- [ ] Pastikan CTA dan informasi kontak menggunakan data yang terverifikasi.

**Kriteria selesai:** seluruh halaman editorial dan informasi prioritas dapat diakses dan dirender dengan benar.

### 9. SEO, aksesibilitas, dan optimasi — [ ]

- [ ] Terapkan title, description, canonical, Open Graph, dan metadata sosial.
- [ ] Implementasikan structured data/JSON-LD yang sesuai dengan jenis halaman dan fakta yang tersedia.
- [ ] Konfigurasikan sitemap dan robots.
- [ ] Periksa heading hierarchy dan landmark semantik.
- [ ] Periksa label form, alt text, kontras, focus-visible, dan keyboard navigation.
- [ ] Periksa ukuran gambar, font, CSS, dan JavaScript.
- [ ] Pastikan halaman penting memiliki internal linking yang memadai.

**Kriteria selesai:** metadata valid, pengalaman aksesibel, dan tidak ada masalah optimasi utama yang belum ditangani.

### 10. QA dan validasi produksi — [ ]

- [ ] Jalankan pemeriksaan TypeScript dan validasi konten.
- [ ] Jalankan seluruh test yang relevan.
- [ ] Jalankan production build.
- [ ] Periksa route, tautan internal, redirect, dan halaman 404.
- [ ] Periksa tampilan pada viewport mobile, tablet, dan desktop.
- [ ] Periksa navigasi, pencarian, filter, dan interaksi keyboard.
- [ ] Periksa halaman dengan data kosong, panjang, atau tidak lengkap.
- [ ] Catat bug dan selesaikan bug penghambat rilis.
- [ ] Simpan hasil pemeriksaan dan commit yang diuji.

**Kriteria selesai:** build dan test lulus; tidak ada bug kritis pada alur utama.

### 11. Review akhir dan penutupan — [ ]

- [ ] Review struktur kode, konsistensi komponen, dan kualitas konten.
- [ ] Pastikan tidak ada data contoh/placeholder yang tampil sebagai fakta produksi.
- [ ] Pastikan semua halaman prioritas dan tautan utama berfungsi.
- [ ] Periksa kembali kesesuaian dengan kontrak data sumber.
- [ ] Dokumentasikan batasan yang masih tersisa dan risiko yang diterima.
- [ ] Buat ringkasan perubahan dan rekomendasi rilis.
- [ ] Nyatakan status akhir: siap rilis atau masih memerlukan pekerjaan.

**Kriteria selesai:** hasil akhir telah direview dan status rilis dinyatakan secara eksplisit.

---

## Log perubahan progres

| Tanggal | Tahap | Perubahan status / hasil | Referensi commit |
|---|---|---|---|
| 2026-12-11 | 0 | Pemeriksaan akses dan kondisi awal repository target selesai. | `de1686b` |
| 2026-12-11 | 1 | Audit awal dan audit struktur/schema utama selesai; audit isi setiap materi dan pemetaan file masih terbuka. | — |
| 2026-12-11 | 2 | Kebutuhan UX, route baseline, arah visual baru, aksesibilitas, dan batas lingkup ditetapkan. | `d562794` |
| 2026-12-11 | 3 | Scaffold Astro/Tailwind, layout, homepage, katalog awal, route informasi, dan workflow CI dibuat. `npm install`, check, build, serta smoke test dev lulus pada run commit `0371303`; lockfile belum di-commit. | `d843c7e`, `1d4c1b0`, `183512f`, `5c06d7d`, `ea65ac4`, `0371303` |
| 2026-12-11 | 1 | Inventaris jumlah konten sumber, sampel frontmatter, dan risiko migrasi dicatat; audit isi per record masih terbuka. | `e3522e7`, `d0fa0ec` |
| 2026-12-11 | 5 | Komponen PageHero, Breadcrumb, EmptyState, dan SectionHeading dibuat serta mulai dipakai lintas route. | `74ff303`, `70609ca`, `e70ffd8`, `ccea453`, `89ff8e1` |
| 2026-12-11 | 4 | Schema awal lima collection, validasi tanggal/timezone, dan helper pemeriksaan identitas/relasi dibuat. Runtime check dan migrasi data masih menunggu. | `486554d`, `536b672`, `bfa56bc`, `83391a8`, `512b1cf`, `313b23a` |
| 2026-12-11 | 7 | Route dinamis untuk landing kategori dan detail program dibuat; jadwal terkait difilter dari relasi master training. Belum diuji dengan data nyata. | `749ee05` |
| 2026-12-11 | 7 | Renderer block detail training dibuat dan dihubungkan ke route dinamis. Menunggu hasil CI dan QA dengan data migrasi. | `252f27d`, `ed4cf91` |
| 2026-12-11 | Dokumentasi | README dilengkapi tautan inventaris sumber dan model konten. | `fcf889e` |
| 2026-12-11 | Identitas & konten | Identitas PT. Adyuta Buana Mandiri, kontak resmi, aturan abaikan jadwal historis, dan standar penyajian master training sesuai Pusattraining ditetapkan. | `759e29a`, `9e58a05`, `40dbaaa`, `f9da70d`, `b4fc505`, `f0d8d1e`, `730d845`, `460598a`, `e85670a`, `060554d` |
| 2026-12-11 | Dokumentasi | Kebijakan organisasi, aturan migrasi tanpa jadwal historis, model konten, inventaris sumber, dan README diperbarui serta dinormalisasi. | `bb07371`, `dd15f19`, `62f00f9`, `630b5a1`, `846a63e` |

## Aturan pemeliharaan dokumen

1. Perbarui checklist setiap kali suatu pekerjaan benar-benar selesai dan telah diverifikasi.
2. Jangan mencentang tahap hanya karena file sudah dibuat; gunakan kriteria selesai pada tahap tersebut.
3. Catat perubahan status, hasil penting, tanggal, dan commit terkait pada **Log perubahan progres**.
4. Jika keputusan arsitektur atau lingkup berubah, dokumentasikan alasan dan dampaknya sebelum melanjutkan implementasi terkait.
5. Jika pekerjaan harus diulang karena temuan review, buka kembali checklist terkait dan catat alasannya.
6. Dokumen ini menjadi sumber status utama; ringkasan percakapan tidak menggantikan pembaruan tracker.

| 2026-12-11 | Cakupan katalog & desain | Whitelist 22 master pelatihan Adyuta ditetapkan; standar penyajian mengikuti kelengkapan Pusattraining, sedangkan visualisasi frontend harus berbeda. | `38b3551`, `d21f908`, `9c7f280` |


| 2026-12-11 | 4–6 | Whitelist kode untuk 22 program resmi dibuat; loader konten menolak master di luar cakupan; katalog menampilkan seluruh program resmi dan membedakan materi tersedia vs dalam persiapan. Audit padanan sumber awal dicatat terpisah (18 kandidat berkas, 4 tanpa kandidat langsung; beberapa kandidat belum terbukti setara). Belum ada master training Adyuta yang dimigrasikan dan belum ada jadwal Adyuta yang dibuat. | `6200973`, `69d2504`, `31cf206`, `b2ea38b`, `10a73d5` |

| 2026-12-11 | 6 | Pencarian katalog diubah menjadi pencarian sisi-klien agar bekerja pada halaman statis Astro; empty state dan penghitung hasil ikut diperbaiki. CI untuk commit implementasi terakhir sedang berjalan saat pencatatan. Renderer block training belum diaudit penuh dan belum ada materi master yang dimigrasikan. | `d863d92`, `e552456` |

| 2026-12-11 | 7 | Kontrak kelengkapan renderer dibuat: setiap master wajib memiliki enam block inti dan block yang belum didukung akan menggagalkan validasi, bukan diabaikan. Belum ada migrasi master untuk menguji render visual; tahap ini tetap dalam proses. | `c73c65a`, `5de6384`, `69fd045` |


### Ketentuan tambahan: ID pada block konten

- [x] Tetapkan field `id` bertipe string pada setiap block frontmatter yang dirender menjadi `<section>`. Field ini merupakan ekstensi skema Adyuta karena tidak tersedia pada frontmatter Pusattraining.
- [x] Petakan `block.id` langsung menjadi atribut HTML `<section id="..." class="...">`; class tetap mengikuti jenis block.
- [x] Wajibkan ID non-kosong, unik dalam satu master, stabil, dan menggunakan format `kebab-case`.
- [x] Hilangkan ID section yang di-hard-code di renderer (termasuk ID jadwal); seluruh ID berasal dari block data.
- [x] Tambahkan validasi runtime untuk semua jenis block. [ ] Uji hasil HTML untuk semua jenis block dengan fixture konten.

Contoh: `id: tujuan-pelatihan` pada frontmatter menghasilkan `<section id="tujuan-pelatihan" class="content-section">`.


| 2026-12-11 | 7 / kontrak block | Validator kini mewajibkan ID section bertipe string, pola kebab-case, dan unik per master; renderer meneruskan ID dari frontmatter untuk intro, summary, content section, FAQ, schedule list, dan CTA. Pengujian render HTML dengan fixture masih perlu dilakukan. | `e73a653`, `eeddda8`, `2b03fd9` |

| 2026-12-11 | 7 / QA kontrak block | Menambahkan empat unit test untuk ID valid, ID hilang, format tidak valid, dan ID duplikat; workflow CI kini menjalankan `npm test` sebelum build. Hasil workflow commit `f46ec92` masih queued saat pencatatan. | `d97ee94`, `74a169b`, `f46ec92` |

| 2026-12-11 | 7 / migrasi master pertama | Audit penuh berkas sumber Ahli K3 Listrik dan pembuatan master Adyuta pertama selesai. Seluruh block section diberi ID string eksplisit; klaim durasi/syarat peserta dari sumber tidak diadopsi tanpa verifikasi. Materi regulasi disesuaikan dengan pemeriksaan Permenaker 12/2015, 33/2015, dan Permenaker 11/2026. Perbaikan tsconfig mengecualikan unit test Node dari typecheck aplikasi setelah CI menemukan deklarasi node:test tidak tersedia. Build untuk master baru masih menunggu hasil CI. | `5155ecc`, `34458c4`, `1c351ef` |

| 2026-12-11 | 7 / test tooling | CI mengungkap file test TypeScript ikut masuk pemeriksaan `tsc` tanpa deklarasi Node. Test dipindahkan ke JavaScript `.mjs` dan script `npm test` diperbarui; commit perbaikan terakhir `d53938d` masih berjalan. Workflow sebelumnya pada commit `1c351ef` berhasil setelah konfigurasi typecheck diperbaiki. | `2c7cfae`, `43d76c5`, `d53938d`, `1c351ef` |

| 2026-12-11 | 7 / verifikasi migrasi pertama | Workflow commit `43d76c5` berhasil: unit test (4/4), Astro/TypeScript check, build, dan smoke test dev server lulus. Materi Calon Ahli K3 Listrik telah lolos build; QA visual dan konfirmasi internal atas silabus/persyaratan/durasi tetap terbuka. | `43d76c5` |

### Ketentuan tambahan: struktur section dan variasi component

Aturan wajib frontend/content model: **1 section dibentuk oleh 1 component section dengan tepat 1 H2**.

- [x] Tetapkan satu component section menghasilkan satu `<section>` dan satu `<h2>` utama.
- [x] Tetapkan component anak (card, badge, list item, accordion item, icon, dan elemen dekoratif) tidak otomatis menjadi section atau memiliki H2 sendiri.
- [x] Izinkan banyak variasi tampilan pada component section yang sama (contoh `default`, `cards`, `numbered`, `accordion`, `two-column`) tanpa mengubah ID atau menambah H2.
- [x] Tetapkan topik mandiri yang membutuhkan H2 berbeda harus dipisah menjadi section/component tersendiri dengan ID unik.
- [ ] Audit dan sesuaikan implementasi renderer agar setiap component section yang menghasilkan `<section>` memiliki tepat satu H2; uji seluruh enam jenis block dengan fixture HTML.

Detail kontrak dicatat pada [CONTENT-MODEL.md](./CONTENT-MODEL.md#12-kontrak-struktur-section-dan-component) dan [REQUIREMENTS-AND-DESIGN-DECISIONS.md](./REQUIREMENTS-AND-DESIGN-DECISIONS.md#6a-kontrak-section-dan-component).

## Peta pekerjaan lanjutan dan urutan eksekusi

Bagian ini merangkum prioritas kerja yang telah disepakati agar urutan pengerjaan dan alasan teknisnya tidak hilang saat pekerjaan dilanjutkan pada sesi berikutnya. Status pada tabel ringkasan tahap di atas tetap menjadi status kendali; bagian ini adalah urutan prioritas, bukan pernyataan bahwa pekerjaan telah selesai.

### Prioritas A — Kunci arsitektur konten dan component

**Prioritas berikutnya sebelum memperbanyak migrasi master.** Keputusan struktur section terbaru berdampak pada seluruh block training.

- [x] Audit TrainingBlockRenderer.astro; keenam jalur block normal telah diperiksa.
- [x] Pastikan aturan **1 section = 1 component section = tepat 1 H2** melalui HTML hasil build.
- [x] Audit keenam jenis block: intro, summary, content section, FAQ, schedule list, dan CTA.
- [x] Tetapkan kontrak variant eksplisit dan validasi variant sesuai jenis block.
- [x] Validasi struktur data setiap block melalui discriminated union schema, termasuk heading, item summary/content/FAQ, dan properti khusus block.
- [x] Buat pengujian HTML hasil build untuk ID, jumlah H2, section bersarang, dan class variant.
- [x] Bandingkan inventaris block/component Pusattraining dengan kemampuan renderer Adyuta; inventaris dan gap dicatat pada dokumen pemetaan sumber.

**Kriteria selesai:** kontrak renderer stabil, setiap section memiliki satu component dan tepat satu H2, ID diteruskan dari frontmatter, variant tervalidasi, serta seluruh fixture dan test lulus.

### Prioritas B — Migrasi 22 master pelatihan

- [x] Master pertama, Calon Ahli K3 Listrik, telah dibuat dan lulus workflow CI pada commit 43d76c5; QA visual dan verifikasi internal atas detail operasional tetap terbuka.
- [ ] Audit, riset sumber resmi, susun, dan validasi 21 master lainnya satu per satu.
- [ ] Pastikan seluruh master mematuhi whitelist 22 program, struktur informasi setara benchmark Pusattraining, kontrak block yang didukung, dan aturan ID section.
- [ ] Jangan mengisi durasi, persyaratan, biaya, lokasi, jadwal, sertifikasi, lisensi, kewenangan, atau klaim penyelenggaraan tanpa sumber yang sesuai dan verifikasi Adyuta.
- [ ] Catat padanan sumber yang tidak langsung atau tidak tersedia; jangan memaksakan migrasi dari program yang hanya mirip namanya.
- [ ] Periksa setiap master melalui validator, build, dan QA konten/render.

**Kriteria selesai:** seluruh 22 program resmi mempunyai status konten yang jelas; master yang dinyatakan tersedia telah melalui riset, validasi, dan QA. Program yang belum memiliki data faktual tetap ditandai dalam persiapan, bukan diisi dengan asumsi.

### Prioritas C — Selesaikan design system dan frontend

- [ ] Finalisasi design tokens, tipografi, container, grid, spacing, breakpoint, dan aturan aset.
- [ ] Selesaikan component dasar dan state interaksi: button, link, badge, card, form, focus, hover, active, disabled, dan error.
- [ ] Selesaikan header, navigasi desktop/mobile, footer, serta responsive behavior.
- [ ] Bangun dan QA homepage.
- [ ] Selesaikan katalog 22 program, pencarian, filter, pagination/load-more bila diperlukan, dan empty state.
- [ ] Selesaikan halaman detail training dengan renderer final dan variasi section.
- [ ] Selesaikan indeks/detail jadwal hanya berdasarkan batch Adyuta yang terkonfirmasi.
- [ ] Selesaikan halaman artikel, tentang, kontak, dan layanan yang termasuk ruang lingkup rilis.

**Kriteria selesai:** halaman prioritas konsisten dengan identitas visual Adyuta, menggunakan data aktual, responsif, dan seluruh alur navigasi berfungsi.

### Prioritas D — Data, SEO, aksesibilitas, dan kesiapan produksi

- [ ] Jalankan validasi schema dan relasi pada seluruh data aktual, bukan hanya collection kosong.
- [ ] Perkuat validasi kalender ISO, timezone IANA, status schedule terhadap tanggal, serta sumber data bila relevan.
- [ ] Audit metadata title/description, canonical, Open Graph, sitemap, robots, dan structured data yang sesuai fakta.
- [ ] Audit heading hierarchy, landmark semantik, label, alt text, kontras WCAG AA, focus-visible, dan keyboard navigation.
- [ ] Audit ukuran aset, font, CSS, JavaScript, serta performa halaman.
- [ ] Audit URL legacy dan siapkan pemetaan redirect berdasarkan inventaris yang terverifikasi.
- [ ] Simpan lockfile dan pastikan dependency/build dapat direproduksi.
- [ ] Jalankan test, type-check, production build, smoke test, route/link check, serta responsive QA.
- [ ] Catat bug, perbaiki penghambat rilis, dan simpan commit/run CI yang benar-benar diuji.

**Kriteria selesai:** data dan relasi tervalidasi, SEO dan aksesibilitas diperiksa, build produksi dan test lulus, serta tidak ada bug kritis pada alur utama.

### Prioritas E — Review akhir dan penutupan

- [ ] Review kualitas kode, konsistensi component, kelengkapan konten, dan kepatuhan pada seluruh keputusan desain.
- [ ] Pastikan tidak ada placeholder atau data referensi yang tampil sebagai fakta Adyuta.
- [ ] Pastikan seluruh route, CTA, kontak, jadwal, dan internal link benar.
- [ ] Dokumentasikan risiko/batasan yang masih diterima.
- [ ] Buat ringkasan perubahan dan keputusan akhir: siap rilis atau masih memerlukan pekerjaan.

**Kriteria selesai:** seluruh kriteria rilis telah diperiksa dan status kesiapan dinyatakan secara eksplisit.

### Urutan eksekusi yang disepakati

1. Prioritas A — audit dan kunci renderer, kontrak section, H2, serta variant.
2. Prioritas C — selesaikan fondasi design system yang diperlukan untuk merender variant dengan konsisten.
3. Prioritas B — lanjutkan migrasi 21 master secara bertahap dengan renderer yang sudah stabil. Pekerjaan riset konten dapat berjalan paralel, tetapi implementasi frontmatter mengikuti kontrak final.
4. Prioritas C — selesaikan homepage, katalog, jadwal, artikel, dan halaman institusi.
5. Prioritas D — validasi data, SEO, aksesibilitas, performa, dan kesiapan produksi.
6. Prioritas E — review akhir dan penutupan.

Urutan ini sengaja menempatkan audit renderer sebelum migrasi massal: perubahan kontrak block setelah banyak konten dibuat akan menimbulkan revisi berulang dan risiko ketidakkonsistenan.

### Status awal peta prioritas (2026-12-11)

- Master training tersedia: **1 dari 22** (Calon Ahli K3 Listrik).
- Audit renderer terhadap aturan satu section/satu component/satu H2: **belum diverifikasi**.
- Kontrak dan implementasi variant: **belum ditetapkan/diimplementasikan**.
- QA fixture HTML untuk enam jenis block: **belum selesai**.
- Prioritas aktif berikutnya: **Prioritas A — audit dan penguatan renderer**.



### Catatan hasil audit awal TrainingBlockRenderer (2026-12-11)

Audit statis pada branch `main` mencakup `TrainingBlockRenderer.astro`, `training-block-contract.ts`, `src/content.config.ts`, dan test yang ada.

**Hasil positif:** keenam cabang block normal masing-masing merender satu `<section>` dan satu `<h2>`. Pada intro, heading diambil dari `noticeTitle`; pada content section, item memakai H3; FAQ memakai `summary` native; schedule dan summary memakai heading turunan pada kartu bila diperlukan.

**Temuan terbuka:**
- Fallback saat `blocks` kosong masih membuat `<section>` tanpa ID yang berasal dari frontmatter. Ganti dengan empty state non-section atau hapus fallback tersebut.
- Schema `blocks` masih berupa record fleksibel dan belum memvalidasi struktur enam block.
- Validator belum memastikan judul utama yang efektif tersedia untuk H2.
- Belum ada kontrak atau implementasi `variant` pada data block.
- Test yang ada hanya menguji ID; belum menguji HTML hasil render, jumlah section/H2, atribut ID, dan heading hierarchy.

**Status Prioritas A:** audit statis awal selesai; belum memenuhi kriteria selesai. Checklist renderer, variant, dan fixture HTML tetap terbuka. Jangan mulai migrasi massal dengan menganggap renderer sudah final.


### Implementasi awal kontrak variant training (2026-12-11)

Telah ditambahkan matriks variant eksplisit pada schema Astro, validator, renderer, dan master Calon Ahli K3 Listrik.

- Intro: `notice`
- Summary: `cards`
- Content section: `default`, `cards`, `numbered`, `two-column`
- FAQ: `accordion`
- Schedule: `cards`
- CTA: `banner`

Validator kini memeriksa variant sesuai type dan memastikan heading H2 efektif tersedia (`noticeTitle` untuk intro, `title` untuk block lain). Fallback tanpa block diubah menjadi empty-state `div` tanpa `section`, sehingga tidak menciptakan section tanpa ID.

**Belum selesai:** fixture HTML untuk keenam block, pengujian tepat satu section/satu H2 pada hasil render, validasi struktur semua master training, serta visual QA setiap variant. Prioritas A tetap terbuka.


**Verifikasi CI tahap implementasi variant:** workflow untuk commit `22e3133` berhasil (unit tests, Astro/TypeScript check, production build, dan smoke test dev server). Workflow tersebut mencakup schema variant, renderer dengan empty-state non-section, serta test kontrak yang telah diperbarui. Setelah itu ada perbaikan kecil format pesan error pada commit `1d7f107`; CI untuk commit tersebut masih perlu dipantau. Verifikasi ini tidak mencakup fixture HTML/render assertion atau visual QA.


### Penutupan Prioritas A — verifikasi renderer (2026-12-11)

**Prioritas A selesai untuk implementasi renderer dan master yang saat ini tersedia.** Kontrak enam jenis block, ID frontmatter, heading H2, variant, dan struktur data telah diterapkan dan diuji.

Cakupan implementasi:
- Schema Astro menggunakan discriminated union untuk enam jenis block. Setiap jenis memiliki variant, heading, dan bentuk item yang relevan.
- Validator memeriksa enam jenis block wajib, ID unik kebab-case, heading efektif, serta variant yang sah.
- Empty state tanpa block menggunakan `div`, bukan section tanpa ID.
- Renderer memiliki satu section root dan satu H2 untuk setiap jenis block.
- Test hasil build memeriksa 11 ID block pada halaman Calon Ahli K3 Listrik, satu H2 per section, tidak ada section bersarang, dan class variant sesuai frontmatter.
- Seluruh satu master training yang tersedia saat ini tervalidasi. Validasi untuk master baru akan berjalan saat masing-masing ditambahkan.

**CI terverifikasi:** commit `b40edb3d7a17c42956e81a41a4b2dd2c27be4d65`, workflow run `48710895446` — sukses. Unit test, Astro/TypeScript check, production build, rendered HTML test, dan smoke test development server seluruhnya lulus.

Batas cakupan: verifikasi visual responsif setiap variant masih termasuk QA design system pada Prioritas C. Prioritas B kini dapat dimulai. Sebelum menulis master Calon Ahli K3 Umum, baca dan ikuti `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md`.


### Prasyarat konten berikutnya — sample Calon Ahli K3 Umum

Pada pemeriksaan 2026-12-11, file `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md` belum ditemukan pada branch `main` (direktori `docs/`) maupun pada file Project/Library yang tersedia. Karena file tersebut diminta sebagai acuan sebelum penulisan konten, penyusunan master Calon Ahli K3 Umum ditahan sampai file tersedia atau lokasi/branch yang benar diberikan.


### Lanjutan Prioritas C — fondasi design system (2026-12-11)

Audit implementasi awal dilakukan pada `global.css`, `SiteLayout.astro`, `SiteHeader.astro`, `SiteFooter.astro`, `PageHero.astro`, `SectionHeading.astro`, `TrainingBlockRenderer.astro`, dan homepage.

**Temuan audit:**
- Token global awal sudah menetapkan palet, container, dan beberapa gaya dasar, tetapi belum menyediakan token bersama untuk lebar baca, jarak section, radius, shadow, dan warna focus.
- Form control belum diseragamkan pada reset dasar.
- Fondasi focus-visible dan reduced-motion sudah tersedia; dipertahankan.
- Header mobile menggunakan elemen native `details/summary`; footer dan homepage sudah memiliki breakpoint dasar.
- QA visual pada viewport nyata belum dapat dinyatakan selesai hanya dari inspeksi source.

**Perubahan yang diterapkan:**
- Menambahkan token `--container-reading`, `--space-section`, skala radius, shadow kartu, dan warna focus.
- Menetapkan font stack sistem dengan Inter sebagai pilihan jika tersedia (tanpa mengunduh font eksternal).
- Menambahkan baseline text wrapping, reset form controls, target scroll anchor, utility `reading-width` dan `visually-hidden`, serta state disabled/active tombol.
- Memperbaiki selector disabled agar menargetkan kontrol secara langsung.

**Commit:** `73a97fa9f17117869f86dd3613158420e2eb37ce` dan koreksi selector `6f6e74eb4664d2898d83b98b79a74e1a95076af6`.

**Status:** pekerjaan ini merupakan fondasi awal, bukan penutupan Prioritas C. Masih perlu CI setelah perubahan, pemeriksaan visual/responsif, dan audit konsistensi pemakaian token pada seluruh komponen/halaman.


### Prioritas B — master kedua dibuat: Calon Ahli K3 Umum (2026-12-11)

- Prasyarat contoh `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md` kini tersedia pada `main`; file telah dibaca penuh sebelum penulisan.
- Audit sumber dan regulasi dicatat di `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`.
- Master Adyuta dibuat: `src/content/trainings/calon-ahli-k3-umum.md`.
- Identitas target memakai ID internal `2`, ULID baru, dan slug whitelist `calon-ahli-k3-umum`; ID/ULID dan slug dari contoh sumber tidak diwarisi.
- Master awal berisi 11 block; revisi ringkas menambahkan pemisahan Tujuan Program dan Tujuan Pembelajaran sehingga kini berisi 12 block: pengantar, ringkasan, deskripsi, tujuan program, tujuan pembelajaran, sasaran peserta, materi, persyaratan, dasar hukum, FAQ, jadwal, dan CTA. Setiap block memiliki ID string eksplisit, variant sesuai schema, serta tepat satu H2.
- Klaim harga, kontak sumber, PJK3, instruktur, metode blended, batch, dan durasi komersial tidak disalin.
- Acuan 120 JP dari KEP.239/MEN/2003 hanya disebut sebagai acuan regulasi, bukan durasi angkatan Adyuta. Status penunjukan Ahli K3 dibedakan dari keikutsertaan pelatihan.
- Rujukan P2K3 diperbarui ke Permenaker 13 Tahun 2025, yang mencabut PER.04/MEN/1987.

**Status:** revisi konten ringkas selesai pada commit `902a5c2`; CI run `48731594776` lulus untuk unit tests, Astro/TypeScript check, build, rendered HTML test, dan smoke test. Namun rendered HTML test yang ada masih hanya memeriksa halaman Calon Ahli K3 Listrik, sehingga verifikasi struktur HTML master ini tetap terbuka (R-04). Informasi operasional Adyuta yang belum terkonfirmasi tetap dinyatakan perlu dikonfirmasi. Jumlah master tersedia 2 dari 22; 20 tersisa.


### Keputusan tambahan — konten ringkas, visualisasi modern (2026-12-11)

Penegasan arah produk: **Adyuta Academy mengutamakan visualisasi informasi modern dan fungsional, bukan halaman training yang panjang dan sarat teks.**

- `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md` adalah benchmark panjang, kepadatan, dan gaya ringkas konten training.
- Konten panjang dari repository referensi dipakai untuk riset fakta/topik saja, bukan ditiru panjang atau kedalaman narasinya.
- Pertahankan isi training yang ringkas, tidak repetitif, dan faktual. Gunakan pedoman jumlah paragraf/butir pada Bagian 16 `docs/CONTENT-MODEL.md`.
- Investasikan kualitas pengalaman pada visual hierarchy, cards, grid, tipografi, whitespace, ikon/ilustrasi/foto/diagram yang relevan, visualisasi data bila datanya nyata, serta interaksi yang membantu.
- Setiap visual harus memperjelas informasi atau membantu navigasi/keputusan; hindari dekorasi kosong, data rekaan, dan aset yang menyesatkan.
- Visual QA nyata pada mobile, tablet, dan desktop, termasuk aksesibilitas, reduced-motion, dan performa, menjadi bagian wajib Prioritas C dan QA rilis.

Catatan progres: keputusan ini telah dimasukkan ke model konten dan dokumen arah desain. Master Calon Ahli K3 Umum telah disunting agar mengikuti sample ringkas, termasuk pemisahan Tujuan Program dan Tujuan Pembelajaran. Status final tetap menunggu pemeriksaan CI dan rendered HTML. Master berikutnya mengikuti standar yang sama sejak awal.


### QA rendered HTML master kedua — cakupan test diperluas (2026-12-11)

- [x] Perluas `tests/training-rendered-html.test.mjs` agar memeriksa halaman Calon Ahli K3 Listrik (11 section) dan Calon Ahli K3 Umum (12 section).
- [x] Untuk setiap ID yang ditentukan, periksa kemunculan tepat satu kali, tepat satu H2 tidak kosong, tidak ada section bersarang, serta class variant sesuai frontmatter.
- [x] Workflow CI commit perbaikan test `4a9213f`, run `48731928144`, sukses: unit tests, Astro/TypeScript check + production build, rendered HTML tests kedua halaman, dan smoke test.

**Catatan:** R-04 telah ditangani dan CI terverifikasi pada run `48731928144`. Master Calon Ahli K3 Umum kini lolos validasi struktur rendered HTML (12 ID, satu H2 per section, tanpa nested section, variant sesuai frontmatter). Status final konten masih bergantung pada kelengkapan riset dan QA konten/visual berikutnya.


### Prioritas B — master ketiga: Operator Boiler Kelas I (2026-12-11)

- Audit kandidat `betracom/pusattraining/src/content/trainings/operator-boiler-tingkat-1.md` selesai; kandidat digunakan untuk peta topik, bukan untuk mewariskan harga, jadwal, metode, lokasi, kontak, atau klaim penyelenggara.
- Riset regulasi resmi dicatat di `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Rujukan utama adalah Permenaker Nomor 4 Tahun 2025 tentang Operator Pesawat Uap, yang berlaku dan mencabut PER.01/MEN/1988.
- Lampiran II Permenaker 4/2025 menetapkan materi pembinaan kelas I sebanyak 60 JP. Angka ini adalah acuan regulasi, bukan janji durasi angkatan Adyuta.
- Materi ringkas mengikuti Lampiran II dan dipadatkan menjadi tujuh kelompok topik.
- Persyaratan formal operator kelas I dibedakan dari administrasi untuk mengikuti kelas pelatihan. Sertifikat kompetensi dan Lisensi K3 dijelaskan sebagai bukti yang berbeda.
- Master dibuat pada `src/content/trainings/operator-boiler-kelas-i.md` dengan ID internal 3, slug whitelist, 12 block ber-ID eksplisit, variant tervalidasi, serta section tujuan program dan tujuan pembelajaran terpisah.
- Jadwal, metode, lokasi, biaya, dan dokumen pendaftaran kelas Adyuta tidak diisi tanpa konfirmasi internal.

**Status:** master dibuat pada commit `66f1832`; CI run `48732279785` sukses (unit tests, check/build, rendered HTML test, dan smoke test). Setelah itu rendered HTML test diperluas untuk master ketiga pada commit `de4a3c9`; run `48732354763` juga sukses. Master ini telah lolos validasi schema/build dan pemeriksaan HTML hasil build.


### Prioritas B — master keempat: Operator Boiler Kelas II (2026-12-11)

- Audit kandidat `betracom/pusattraining/src/content/trainings/operator-boiler-tingkat-2.md` selesai; kandidat dipakai untuk peta topik, bukan sumber harga, jadwal, metode, lokasi, kontak, atau klaim penyelenggara Adyuta.
- Riset regulasi dicatat di `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`; rujukan utama Permenaker Nomor 4 Tahun 2025 tentang Operator Pesawat Uap.
- Lampiran II menetapkan materi pembinaan kelas II sebanyak 40 JP. Angka ini dicatat sebagai acuan regulasi, bukan durasi angkatan Adyuta.
- Persyaratan formal operator kelas II dibedakan dari administrasi kelas pelatihan.
- Master dibuat di `src/content/trainings/operator-boiler-kelas-ii.md` dengan ID internal 4, slug whitelist, 12 block ber-ID eksplisit, variant tervalidasi, serta section tujuan program dan tujuan pembelajaran terpisah.
- Jadwal, metode, lokasi, biaya, dan dokumen pendaftaran kelas Adyuta tidak diisi tanpa konfirmasi internal.
- Rendered HTML test diperluas agar memeriksa halaman kelas II beserta 12 ID, satu H2 per section, tidak ada section bersarang, dan class variant.

**Status:** master dibuat pada commit `45f22a5`; CI run `48732523832` sukses untuk unit tests, check/build, rendered HTML test, dan smoke test. Setelah test diperluas ke master keempat, run `48732538117` juga sukses. Halaman Operator Boiler Kelas II lolos pemeriksaan rendered HTML 12 ID, satu H2 per section, tanpa nested section, dan variant sesuai frontmatter.


### Prioritas B — master kelima: Operator Penggerak Mula I (2026-12-11)

- Tidak ditemukan kandidat Pusattraining langsung pada audit awal. Riset dibangun dari Permenaker Nomor 38 Tahun 2016, status parsialnya pada JDIH BPK, serta outline topik penyedia eksternal sebagai pembanding saja.
- Cakupan hukum mencakup motor bakar dan turbin (uap, air, gas); kincir angin mempunyai ketentuan tersendiri dan tidak masuk klasifikasi kelas I/II.
- Kewenangan operator kelas I adalah penggerak mula di atas 214,47 HP serta mengawasi/membimbing operator kelas II. Tabel E mencantumkan kombinasi satu operator kelas II dan satu kelas I untuk kapasitas di atas ambang tersebut.
- Persyaratan formal kelas I: SLTA/sederajat dan/atau pengalaman minimal lima tahun membantu pengoperasian, sehat, usia minimal 23 tahun, dan Lisensi K3.
- Master dibuat di `src/content/trainings/operator-penggerak-mula-i.md` dengan ID internal 5, slug whitelist, 12 block ber-ID eksplisit, dan tujuan program/pembelajaran terpisah.
- Tidak dicantumkan durasi pembinaan karena tidak ditemukan durasi resmi dalam Permenaker 38/2016. Jadwal, metode, lokasi, biaya, dan persyaratan pendaftaran Adyuta perlu konfirmasi internal.
- Rendered HTML test diperluas untuk menguji 12 section halaman ini.

**Status:** master dibuat pada commit `6cb0256`; CI run `48732760801` sukses untuk unit tests, check/build, rendered HTML test, dan smoke test. Rendered HTML test diperluas pada commit `7142336`; run `48732777767` juga sukses. Halaman Operator Penggerak Mula I lolos pemeriksaan HTML untuk 12 ID, satu H2 per section, tanpa nested section, dan variant sesuai frontmatter.


### Prioritas B — master keenam: Operator Penggerak Mula II (2026-12-11)

- Audit regulasi mengacu pada Permenaker 38/2016; status JDIH BPK mencatat pencabutan sebagian oleh Permenaker 11/2026 pada pasal-pasal tertentu, sedangkan ketentuan operator Pasal 113–127 tidak termasuk daftar pasal yang dicabut sebagian.
- Kewenangan kelas II adalah mengoperasikan penggerak mula sampai dengan 214,47 HP. Tabel E menetapkan satu operator kelas II untuk kapasitas sampai ambang tersebut; di atas ambang diperlukan kombinasi kelas II dan kelas I.
- Persyaratan formal kelas II: SLTP/sederajat dan/atau pengalaman minimal tiga tahun membantu pengoperasian, sehat, usia minimal 21 tahun, dan Lisensi K3.
- Master dibuat di `src/content/trainings/operator-penggerak-mula-ii.md` dengan ID internal 6, slug whitelist, 12 block ber-ID eksplisit, dan tujuan program/pembelajaran terpisah.
- Kenaikan kelas II menjadi kelas I tidak otomatis; ketentuan mengharuskan pengalaman dua tahun terus-menerus dan lulus uji.
- Tidak dicantumkan durasi resmi karena tidak ditemukan penetapan JP dalam Permenaker 38/2016. Jadwal, metode, lokasi, biaya, dan administrasi kelas Adyuta tetap perlu konfirmasi.
- Rendered HTML test diperluas untuk memeriksa 12 section master kelas II.

**Status:** master dibuat pada commit `a654489`; CI run `48732960965` sukses untuk unit tests, check/build, rendered HTML test, dan smoke test. Rendered HTML test diperluas pada commit `137ecad`; run `48732975916` juga sukses. Halaman Operator Penggerak Mula II lolos pemeriksaan HTML 12 ID, satu H2 per section, tanpa nested section, dan variant sesuai frontmatter.


### Prioritas B — master ketujuh: Operator PTP I (2026-12-11)

- Kandidat sumber Pusattraining `operator-mesin-produksi-perkakas-kelas-1.md` telah diperiksa. Kandidat menggunakan istilah “Kelas 1 (Otomatis)”; istilah itu nomenklatur penyelenggara, bukan kategori hukum tersendiri.
- Pemetaan regulasi paling kuat adalah Operator Mesin Perkakas dan Produksi Kelas I dalam Permenaker 38/2016. Pasal 125 menetapkan kewenangan kelas I pada mesin berbasis CNC; jangan menganggap semua mesin otomatis otomatis memenuhi definisi CNC.
- Materi diringkas menjadi enam kelompok berdasarkan K3 mesin, sistem kendali, perlengkapan pengaman, pemeriksaan, troubleshooting, dan pengamanan pemeliharaan.
- Persyaratan formal kelas I: SLTA/sederajat dan/atau pengalaman minimal lima tahun membantu pengoperasian, sehat, usia minimal 23 tahun, dan Lisensi K3.
- Master dibuat di `src/content/trainings/operator-ptp-i.md` dengan ID internal 7, slug whitelist, 12 block ber-ID eksplisit, tujuan program/pembelajaran terpisah, serta lima FAQ ringkas.
- Tidak dicantumkan durasi resmi karena Permenaker 38/2016 tidak menetapkan JP pembinaan program ini. Jadwal, metode, lokasi, biaya, instruktur, dan administrasi Adyuta perlu konfirmasi.
- Rendered HTML test diperluas untuk memeriksa 12 section halaman ini.

**Status:** master dibuat pada commit `829485a`, copy FAQ diperjelas pada `c70557c`, dan rendered HTML test diperluas pada `89f8009`. CI run `48733324572` pada commit test dan run `48733384976` pada commit konten akhir sama-sama sukses. Halaman Operator PTP I lolos pemeriksaan HTML 12 ID, satu H2 per section, tanpa nested section, dan variant sesuai frontmatter.


### Prioritas B — master kedelapan: Operator PTP II (2026-12-11)

- Kandidat Pusattraining `operator-mesin-produksi-perkakas-kelas-2.md` telah diperiksa. Label “Kelas 2 (Manual)” merupakan nomenklatur penyelenggara; padanan hukum yang paling konsisten adalah Operator Mesin Perkakas dan Produksi Kelas II.
- Pasal 125 Permenaker 38/2016 menetapkan kewenangan kelas II untuk mesin perkakas dan produksi konvensional. Jangan menganggap setiap mesin manual otomatis memenuhi klasifikasi ini tanpa memeriksa jenis mesin/tugas.
- Persyaratan formal kelas II: SLTP/sederajat dan/atau pengalaman minimal tiga tahun membantu pengoperasian, sehat, usia minimal 21 tahun, dan Lisensi K3.
- Master dibuat di `src/content/trainings/operator-ptp-ii.md` dengan ID internal 8, slug whitelist, 12 block ber-ID eksplisit, tujuan program/pembelajaran terpisah, dan lima FAQ ringkas.
- Kenaikan kelas II ke kelas I memerlukan pengalaman dua tahun terus-menerus dan lulus uji. Tidak dicantumkan durasi resmi karena Permenaker 38/2016 tidak menetapkan JP pembinaan.
- Jadwal, metode, lokasi, biaya, instruktur, dan persyaratan administrasi Adyuta perlu konfirmasi internal.
- Rendered HTML test diperluas untuk memeriksa 12 section halaman ini.

**Status:** master dibuat pada commit `c08a852`, FAQ diringkas pada `cfae145`, dan rendered HTML test diperluas pada `52af09d`. CI run `48733572212` pada commit konten dan run `48733587613` pada commit test sama-sama sukses. Halaman Operator PTP II lolos pemeriksaan HTML 12 ID, satu H2 per section, tanpa nested section, dan variant sesuai frontmatter.


### Prioritas B — master kesembilan: Petugas Damkar Kelas A (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/damkar-kelas-a.md` diperiksa penuh; digunakan sebagai peta topik, bukan sumber harga, batch, jadwal, metode, lokasi, kontak, atau klaim operasional penyelenggara.
- Rujukan utama adalah Kepmenaker KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja; JDIH Kemnaker mencatat statusnya berlaku.
- Pemetaan nomenklatur: Lampiran III memetakan tingkat A sebagai Ahli K3 Spesialis Penanggulangan Kebakaran; Lampiran II menyebut Paket A sebagai Tingkat Ahli Madya. Kelas A bukan sekadar tingkat teknik pemadaman.
- Pasal 10 mensyaratkan sehat jasmani/rohani, pendidikan minimal D3 teknik, masa kerja minimal lima tahun pada perusahaan yang bersangkutan, kursus Dasar I, Dasar II, Ahli K3 Pratama, dan Ahli Madya, serta surat penunjukan dari Menteri/pejabat yang ditunjuk.
- Lampiran II menetapkan kurikulum Paket A sebanyak 60 JP @45 menit. Angka tersebut merupakan acuan regulasi, bukan durasi kelas Adyuta yang belum dikonfirmasi.
- Master `src/content/trainings/petugas-damkar-kelas-a.md` disusun dengan 12 section, ID eksplisit, component visual eksplisit, tujuan program dan tujuan pembelajaran terpisah, tujuh kelompok materi, serta lima FAQ.
- Jadwal, metode, lokasi, biaya, dan persyaratan administrasi Adyuta tidak diisi tanpa konfirmasi internal.

**Status:** master disiapkan; menunggu CI dan rendered HTML test pada commit yang mencakup file master serta perluasan test.


**Verifikasi akhir CI — Petugas Damkar Kelas A:** workflow run `48758071821` pada commit `f769d32` selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server semuanya sukses. Rendered HTML test kini mencakup sembilan master: Listrik (11 section) dan delapan master lain termasuk Damkar A (masing-masing 12 section), total **107 ID section**. Setiap section diuji muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki section bersarang, dan class render sesuai daftar fixture test. Kesalahan frontmatter delimiter yang ditemukan pada CI pertama sudah diperbaiki sebelum run sukses ini.


### Prioritas B — master kesepuluh: Petugas Damkar Kelas B (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/damkar-kelas-b.md` diperiksa penuh; istilah “Ketua Regu” pada kandidat dikoreksi karena tidak sesuai pemetaan resmi tingkat B.
- Kepmenaker KEP.186/MEN/1999 Pasal 9 mengatur Koordinator Unit Penanggulangan Kebakaran; Lampiran III memetakan tingkat B ke Koordinator Unit, sedangkan Lampiran II menamai Paket B sebagai Tingkat Ahli Pratama.
- Syarat formal Pasal 9: sehat jasmani/rohani, minimal SLTA, masa kerja minimal lima tahun pada perusahaan yang bersangkutan, serta telah mengikuti kursus Dasar I (Paket D), Dasar II (Paket C), dan Ahli K3 Pratama (Paket B). Pasal 9 tidak menyebut batas usia khusus.
- Lampiran II menetapkan Paket B 60 JP @45 menit. Ini acuan kurikulum regulasi, bukan durasi angkatan Adyuta.
- Master `src/content/trainings/petugas-damkar-kelas-b.md` disiapkan dengan 12 section, ID dan component eksplisit, definisi sesuai kontrak baru, tujuan program/pembelajaran terpisah, materi berbasis Lampiran II, dan lima FAQ.
- Batch, biaya, metode, lokasi, instruktur, dan fakta operasional Pusattraining tidak dimigrasikan ke Adyuta.

**Status:** riset selesai; menunggu CI dan rendered HTML test.


**Verifikasi akhir CI — Petugas Damkar Kelas B:** workflow run `48759398232` pada commit `6a93f28` selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server semuanya sukses. Rendered HTML test kini mencakup sepuluh master: Calon Ahli K3 Listrik (11 section) dan sembilan master lain (masing-masing 12 section), total **119 ID section**. Setiap section diperiksa agar muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki section bersarang, dan class render sesuai fixture.


### Prioritas C — master kesebelas: Petugas Damkar Kelas C (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/damkar-kelas-c.md` diperiksa penuh; klaim dan daftar materi dibandingkan dengan naskah resmi Kepmenaker KEP.186/MEN/1999.
- Padanan formal tingkat C adalah anggota Regu Penanggulangan Kebakaran; Paket C adalah Tingkat Dasar II.
- Pasal 8 mensyaratkan sehat jasmani/rohani, usia 25–45 tahun, pendidikan minimal SLTA, serta kursus Dasar I (Paket D) dan Dasar II (Paket C) untuk penunjukan sebagai anggota Regu.
- Lampiran II menetapkan Paket C sebanyak 60 JP @45 menit, termasuk praktik APAR, hidran, penyelamatan (16 JP) dan evaluasi (4 JP). Ini acuan kurikulum regulasi, bukan durasi kelas Adyuta.
- Pasal 13–14 mengatur sertifikat kursus dan penyelenggaraan oleh PJK3 yang ditunjuk; master tidak menjanjikan sertifikat otomatis.
- Master `src/content/trainings/petugas-damkar-kelas-c.md` disiapkan dengan 12 section, ID dan component eksplisit, definisi sesuai kontrak baru, tujuan program/pembelajaran terpisah, materi berbasis Lampiran II, dan lima FAQ.
- Batch, biaya, metode, lokasi, instruktur, dan fakta operasional Pusattraining tidak dimigrasikan ke Adyuta.

**Status:** riset selesai; menunggu CI dan rendered HTML test.


**Verifikasi akhir CI — Petugas Damkar Kelas C:** workflow run `48760104238` pada commit `cb7c6ac` selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server semuanya sukses. Rendered HTML test kini mencakup sebelas master: Calon Ahli K3 Listrik (11 section) dan sepuluh master lain (masing-masing 12 section), total **131 ID section**. Setiap section diperiksa agar muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki section bersarang, dan class render sesuai fixture.


### Prioritas C — master kedua belas: Petugas Damkar Kelas D (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/damkar-kelas-d.md` diperiksa penuh dan dipakai hanya sebagai peta topik; klaimnya diverifikasi terhadap Kepmenaker KEP.186/MEN/1999.
- Pemetaan formal: Kelas D berkaitan dengan **Petugas Peran Kebakaran** (Pasal 5 huruf a dan Pasal 7); Paket D pada Lampiran II adalah Tingkat Dasar I. Lampiran III menyebut tingkat D sebagai Pemimpin Petugas Peran Kebakaran.
- Syarat formal Pasal 7 ayat (2): sehat jasmani/rohani, pendidikan minimal SLTP, dan telah mengikuti kursus teknis Dasar I. Tidak ada syarat usia pada pasal ini; jangan menyalin syarat SLTA atau rentang usia dari Kelas C.
- Lampiran II menetapkan Paket D sebanyak **25 JP @45 menit**: norma K3 (4), manajemen penanggulangan (2), teori api/pencegahan/pemadaman (4), pengenalan proteksi pasif dan aktif (4), prosedur darurat (2), praktik APAR/hidran (6), dan evaluasi (3). Ini acuan kurikulum regulasi, bukan durasi angkatan Adyuta.
- Pasal 13–14 mengatur hak sertifikat setelah mengikuti kursus serta penyelenggara PJK3 yang ditunjuk; status penunjukan dan proses sertifikasi angkatan harus diverifikasi, tidak dijanjikan otomatis.
- Master `src/content/trainings/petugas-damkar-kelas-d.md` disiapkan dengan 12 section, ID dan component eksplisit, definisi sesuai kontrak, tujuan program/pembelajaran terpisah, tujuh kelompok materi, dan lima FAQ.
- Batch, biaya, metode, lokasi, instruktur, dokumen administrasi, dan fakta operasional Pusattraining tidak dimigrasikan ke Adyuta.

**Status:** selesai. Commit fixture `20fa47fd48ca2299da2e43dc5e0f730cbcdc6f6f`; workflow run `48760745367` (run #250) sukses. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Rendered HTML test kini mencakup dua belas master: Calon Ahli K3 Listrik (11 section) dan sebelas master lain (masing-masing 12 section), total **143 ID section**. Setiap ID diperiksa muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki section bersarang, dan class render sesuai fixture. Run awal `48760605076` gagal karena tipe block jadwal salah (`training-schedule`); diperbaiki menjadi `training-schedule-list` sebelum run sukses.


### Prioritas C — master ketiga belas: Petugas K3 Penyelamat Ruang Terbatas (Rescuer) (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/training-petugas-penyelamat-ruang-terbatas.md` diperiksa penuh; digunakan hanya sebagai peta topik, bukan sumber fakta operasional Adyuta.
- Acuan utama: Permenaker 11/2023 (status JDIH: berlaku), Kepmenaker 233/2023 (status JDIH: berlaku), dan SKKNI KEP.326/MEN/XII/2011 (status JDIH: berlaku).
- Permenaker 11/2023 Pasal 28 menetapkan tugas dan kewenangan Petugas K3 Penyelamat; Pasal 17 menetapkan isi minimum rencana tanggap darurat ruang terbatas; Pasal 19–22 mengatur personel, kompetensi, dan Lisensi K3.
- Kepmenaker 233/2023 memetakan Petugas Penyelamat Ruang Terbatas / rescuer ruang terbatas pada KKNI Kualifikasi 6, dengan 22 unit kompetensi dalam aturan pengemasan.
- Persyaratan permohonan Lisensi K3 (usia minimal 18 tahun, surat sehat dokter, sertifikat kompetensi, pas foto 2x3 latar merah) bukan otomatis persyaratan pendaftaran kelas. Jangan menjanjikan sertifikat kompetensi atau Lisensi K3 otomatis dari keikutsertaan kelas.
- Klaim kandidat tentang pendidikan minimal SMU, pengalaman dua tahun, durasi tiga hari, dan metode blended tidak dipindahkan ke konten Adyuta karena tidak dikonfirmasi sebagai ketentuan regulasi maupun fakta operasional Adyuta.
- Master `src/content/trainings/petugas-k3-penyelamat-ruang-terbatas-rescuer.md` dibuat dengan 12 section, ID dan component eksplisit, tujuan program/pembelajaran terpisah, delapan kelompok materi, serta lima FAQ.
- Jadwal, biaya, durasi, metode, lokasi, instruktur, dan administrasi kelas tetap perlu konfirmasi internal.

**Status:** selesai. CI awal gagal karena slug master tidak sesuai whitelist; slug `slug`/`trainingSlug` dan fixture route telah diperbaiki. Workflow run `48761377363` (run #259) pada commit test `5ac7ce1` sukses: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server. Cakupan rendered HTML kini tiga belas master dengan **155 ID section**; setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture.


---

### Prioritas C — master keempat belas: Supervisi Perancah (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/supervisi-k3-perancah.md` diperiksa penuh sebagai peta topik; jadwal, lima hari durasi, metode blended, batch, biaya, lokasi, platform, fasilitas, instruktur, dan administrasi penyedia tidak dipindahkan menjadi fakta Adyuta.
- KEP.74/PPK/XII/2013 tentang Lisensi K3 Bidang Supervisi Perancah menjadi acuan khusus. TemanK3 Kemnaker mencatat status berlaku. Lampiran menetapkan persyaratan pembinaan: sehat, minimal SLTA dengan pengalaman minimal dua tahun di bidang perancah, dan telah mengikuti pembinaan Teknisi Perancah.
- Lampiran KEP.74/2013 menetapkan pembinaan sekurang-kurangnya 50 jam; angka ini merupakan acuan keputusan, bukan durasi angkatan Adyuta. Lisensi K3 bidang ini berlaku tiga tahun dan dapat diperpanjang.
- Kepmenaker 46/2022 (status JDIH: berlaku) menetapkan SKKNI Operasi Scaffolding dan mencabut Kepmenaker 214/2017. Unit F.43SCF00.016.3 mengatur pengawasan operasi, sedangkan F.43SCF00.017.2 mengatur pemeriksaan hasil pemasangan.
- Permenaker 9/2016 Pasal 15 mengatur kewajiban memastikan pekerjaan pada ketinggian yang menggunakan perancah/tangga memenuhi persyaratan K3. PER.01/MEN/1980 dan UU 1/1970 menjadi acuan tambahan.
- Master `src/content/trainings/supervisi-perancah.md` dibuat dengan slug whitelist `supervisi-perancah`, 12 block, 12 component eksplisit, 12 ID section unik, tujuan program dan tujuan pembelajaran terpisah, delapan kelompok materi, serta lima FAQ.
- Jadwal, biaya, metode, lokasi, instruktur, batch, dan fakta operasional Adyuta tetap perlu konfirmasi internal.
- Featured image masih menggunakan fallback generik; penggantian aset kontekstual dan visual QA tetap menjadi pekerjaan terpisah.

**Status:** selesai. Workflow run `48761991893` (run #265) pada commit fixture `9546d6f` selesai dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan rendered HTML kini empat belas master dengan **167 ID section** (11 + 13 × 12). Setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture.


---

### Prioritas C — master kelima belas: Teknisi K3 Deteksi Gas Ruang Terbatas (2026-12-11)

- Audit source mapping tidak menemukan kandidat Pusattraining langsung. Materi CSE umum tidak dianggap setara dengan kompetensi deteksi gas; materi disusun dari regulasi dan standar resmi.
- Acuan utama: Permenaker 11/2023. Pasal 1 angka 6 mendefinisikan penugasan Teknisi Deteksi Gas; Pasal 12 mewajibkan pengujian sebelum dan selama pekerjaan dengan alat terkalibrasi serta metode sesuai standar teknis; Pasal 19–21 mengatur personel dan pembuktian kompetensi; Pasal 27 mengatur tugas dan kewenangan pengukuran serta rekomendasi.
- Lampiran Permenaker 11/2023 memuat Formulir Bebas Gas Berbahaya yang diterbitkan berdasarkan pengujian oleh Teknisi Deteksi Gas yang memiliki Lisensi K3. Masa berlaku formulir tidak lebih dari delapan jam sejak penerbitan.
- Acuan kompetensi pendukung: Kepmenaker 130/2018 (SKKNI Authorized Gas Tester sektor jasa penunjang migas), Kepmenaker 118/2024 unit B.06KKK00.009.3 Mengoperasikan Alat Uji Gas di Industri Migas, serta KEP.326/MEN/XII/2011 (SKKNI Bekerja di Ruang Terbatas). Konteks sektoral masing-masing harus dijelaskan, bukan digeneralisasi ke semua industri.
- OSHA 1910.146 digunakan hanya sebagai referensi praktik teknis urutan pengujian atmosfer; bukan pengganti ketentuan Indonesia. Jangan menampilkan angka batas aman universal untuk semua gas.
- Master `src/content/trainings/teknisi-k3-deteksi-gas-ruang-terbatas.md` dibuat dengan 12 block, 12 component eksplisit, 12 ID unik, tujuan program dan pembelajaran terpisah, sembilan kelompok materi, serta enam FAQ.
- Jadwal, biaya, durasi, metode, lokasi, instruktur, dokumen administrasi, dan batch Adyuta tidak diisi tanpa konfirmasi. Featured image masih fallback generik dan memerlukan aset kontekstual serta visual QA.

**Status:** selesai. Workflow run `48763181571` (run #275) pada commit tracker `803e6df` selesai dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses.


---

### Prioritas C — master keenam belas: Teknisi K3 Listrik (2026-12-11)

- Kandidat sumber: `betracom/pusattraining/src/content/trainings/teknisi-k3-listrik.md`, dibaca penuh. Data promosi dan operasional penyedia sumber tidak dipindahkan.
- Acuan utama: Permenaker 12/2015 jo. Permenaker 33/2015. Permenaker 12/2015 Pasal 1 angka 17 mendefinisikan Teknisi K3 Listrik sebagai tenaga teknis yang memiliki keterampilan K3 listrik dan lisensi Menteri/pejabat yang ditunjuk. Pasal 6 ayat (3) menyebut teknisi pada perusahaan/PJK3 untuk pemasangan dan pemeliharaan.
- Kepmenaker 131/2018 (SKKNI K3 Ketenagalistrikan) membedakan ruang lingkup Ahli K3 Listrik, Teknisi K3 Listrik, dan Operator K3 Listrik. Definisi teknisi mencakup pemasangan dan pemeliharaan; jangan menyamakan kewenangannya dengan Ahli K3 Listrik yang juga mencakup perencanaan, pemeriksaan, dan pengujian.
- Acuan tambahan: KEP.48/PPK&K3/VIII/2015 (pedoman pembinaan teknisi, status administratif perlu konfirmasi), Permen ESDM 10/2021 (Keselamatan Ketenagalistrikan), serta SNI/PUIL dan standar teknis berlaku.
- Permenaker 11/2026 Pasal 53 mencabut ketentuan tertentu mengenai Pengawas Ketenagakerjaan spesialis bidang K3, termasuk rujukan Pasal 1 angka 13 dan Pasal 10 ayat (1) Permenaker 12/2015 dan Pasal 10 ayat (1) Permenaker 33/2015. Tidak mencabut seluruh Permenaker 12/2015; hindari mengulang kewenangan pengawas spesialis yang sudah dicabut.
- Master `src/content/trainings/teknisi-k3-listrik.md` dibuat dengan 12 block, 12 component eksplisit, 12 ID unik, tujuan program/pembelajaran terpisah, dan 14 kelompok pokok materi. Materi menekankan bahaya listrik, persiapan kerja, LOTO, APD/perkakas/alat ukur, pemasangan, pemeliharaan, pembumian, ruang khusus, P3K, dan pelaporan.
- Tidak menetapkan pengalaman dua tahun sebagai syarat hukum universal atau menjanjikan Lisensi K3 otomatis. Tidak mengasumsikan teknisi berwenang melakukan semua pemeriksaan/pengujian formal.
- Jadwal, biaya, durasi, metode, lokasi, instruktur, administrasi, dan batch Adyuta tidak diisi tanpa konfirmasi. Featured image masih fallback generik dan memerlukan aset kontekstual.

**Status:** selesai. CI awal run #276 gagal karena kontrak description dan diperbaiki pada commit `642a1619bfc48118b640f99005b21940515aa5ef`. Workflow run `48764303200` (run #281) pada commit tersebut berstatus `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Fixture mencakup 16 master dengan 191 ID section (11 + 15 × 12).


---

### Prioritas C — master ketujuh belas: Teknisi K3 Ruang Terbatas (CSE) (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/training-k3-bahaya-confined-space.md` telah diperiksa penuh. Kandidat sesuai dengan nama program whitelist; hanya topik teknis yang relevan dipakai sebagai peta bahasan. Data jadwal, batch, durasi, metode blended, biaya, lokasi, instruktur, kontak, dan administrasi penyedia tidak dipindahkan.
- Permenaker 11/2023 Pasal 1 angka 5 mendefinisikan Teknisi K3 Ruang Terbatas sebagai pekerja/buruh yang ditunjuk Pengurus untuk melaksanakan pekerjaan di ruang terbatas. JDIH Kemnaker mencatat peraturan berstatus berlaku; JDIH BPK mencatat pencabutan sebagian oleh Permenaker 11/2026 pada ketentuan tertentu terkait pengawasan, bukan pencabutan keseluruhan aturan K3 ruang terbatas.
- Pasal 19–20 mengatur personel K3 dan pembuktian kompetensi melalui sertifikat kompetensi sesuai ketentuan/SKKNI. Pasal 22 mengatur Lisensi K3, termasuk usia minimal 18 tahun, surat keterangan sehat untuk bekerja di ruang terbatas, sertifikat kompetensi sesuai jenis/kualifikasi, dan pas foto 2x3 berlatar merah. Syarat lisensi bukan otomatis syarat administrasi kelas.
- Pasal 26 menetapkan tugas dan kewenangan teknisi, termasuk identifikasi bahaya, pelaksanaan pekerjaan pemasangan/perakitan/pemeliharaan/perawatan/perbaikan/pemeriksaan komponen di ruang terbatas, serta tindakan korektif atau rekomendasi penghentian pekerjaan saat ditemukan potensi bahaya keadaan darurat.
- Batas peran: pengukuran atmosfer berbahaya dan rekomendasi hasilnya adalah kewenangan Teknisi Deteksi Gas (Pasal 27); penyelamatan adalah kewenangan Petugas K3 Penyelamat (Pasal 28); Izin Masuk diberikan Penanggung Jawab Area setelah pemeriksaan kesesuaian syarat K3 oleh Ahli K3 (Pasal 7–8). Master tidak menyamakan keempat peran tersebut.
- KEP.326/MEN/XII/2011 (SKKNI Bekerja di Ruang Terbatas) berstatus berlaku pada JDIH Kemnaker. Paket Teknisi Ruang Terbatas (TRT) mencakup regulasi, kontribusi JSA, APD, LOTO, ventilasi, penilaian perubahan kondisi, komunikasi, kontribusi izin kerja, pelaksanaan prosedur kerja aman, APAR, P3K, dan tanggap darurat.
- SKKNI 326/2011 mencantumkan pengalaman operator teknik minimal tiga tahun dan persyaratan kesehatan sebagai syarat keahlian TRT. Persyaratan tersebut tidak diperlakukan sebagai syarat pendaftaran universal; penerapan untuk skema sertifikasi/kelas harus dikonfirmasi kepada LSP dan instansi terkait.
- Master `src/content/trainings/teknisi-k3-ruang-terbatas-cse.md` dibuat dengan ID internal 17, slug whitelist `teknisi-k3-ruang-terbatas-cse`, 12 block, 12 component eksplisit, 12 ID section unik, tujuan program/pembelajaran terpisah, 12 kelompok materi, dan delapan FAQ.
- Rendered HTML fixture ditambahkan dan diverifikasi untuk route program ini. Cakupan fixture menjadi 17 master dengan **203 ID section** (11 + 16 × 12); seluruh pemeriksaan ID, H2, struktur section, dan class komponen lulus.
- Featured image masih menggunakan fallback generik dan memerlukan aset visual CSE yang kontekstual serta visual QA.

**Status:** selesai. CI awal run #289 gagal pada kontrak description karena nama program belum diikuti frasa tepat “adalah”; diperbaiki pada commit `048d162`. Workflow run `48766659494` (run #294) pada commit fixture `5eccb26` selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan fixture menjadi 17 master dengan **203 ID section** (11 + 16 × 12). Setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture.


---

### Prioritas C — master kedelapan belas: Teknisi Perancah (2026-12-11)

- Kandidat `betracom/pusattraining/src/content/trainings/teknisi-k3-perancah.md` diperiksa penuh sebagai peta topik. Informasi penyedia mengenai durasi empat hari, blended training, lokasi, jadwal/batch, biaya, persyaratan pendidikan/administrasi, instruktur, dan klaim sertifikat/lisensi tidak dipindahkan menjadi fakta Adyuta.
- Acuan kompetensi utama adalah Kepmenaker 46/2022 tentang SKKNI Operasi Scaffolding (JDIH Kemnaker: berlaku), yang mencabut Kepmenaker 214/2017. Unit terkait teknisi meliputi K3 scaffolding (F.43SCF00.008.3), komunikasi (009.3), K3 bekerja di ketinggian pada scaffolding (010.3), persiapan lokasi (012.3), pemasangan simple scaffold (013.3), pemasangan complex scaffold (014.3), dan pembongkaran scaffolding (015.2).
- Batas kompetensi jenis perancah dicatat: simple scaffold dapat dioperasikan scaffolder tingkat dasar/level 2 atau tingkat lanjut/level 1; complex scaffold hanya oleh scaffolder tingkat lanjut/level 1. Penugasan tetap harus mengikuti kompetensi, prosedur, dan ketentuan yang berlaku.
- Unit pemasangan/pembongkaran dibedakan dari F.43SCF00.016.3 (pengawasan operasi) dan F.43SCF00.017.2 (pemeriksaan hasil pemasangan, verifikasi kelayakan, scafftag, dan pemeriksaan periodik). Master tidak memberikan kewenangan supervisi atau persetujuan kelayakan otomatis kepada teknisi.
- PER.01/MEN/1980 (JDIH: berlaku) menjadi acuan K3 konstruksi dan persyaratan perancah aman, termasuk lantai papan yang kuat/rapat dan pagar pengaman pada kondisi yang ditentukan. Permenaker 9/2016 (JDIH: berlaku) menjadi acuan tambahan untuk pengendalian risiko pekerjaan pada ketinggian.
- Keputusan Dirjen PHI dan Wasnaker 20/DJPPK/VI/2004 tentang Sertifikasi Kompetensi K3 Bidang Konstruksi Bangunan tercatat berlaku pada TemanK3 Kemnaker, tetapi naskah lengkap/diktum yang memastikan rincian persyaratan khusus Teknisi Perancah tidak berhasil diverifikasi. Master tidak mengarang persyaratan pendidikan, pengalaman, masa berlaku, atau lisensi.
- KEP.74/PPK/XII/2013 adalah acuan Lisensi K3 Bidang Supervisi Perancah, bukan dasar menyamakan kewenangan teknisi dan supervisor. Lampirannya mensyaratkan peserta pembinaan supervisi telah mengikuti pembinaan Teknisi Perancah.
- Master `src/content/trainings/teknisi-perancah.md` dibuat dengan ID internal 18, slug whitelist `teknisi-perancah`, 12 block, 12 component eksplisit, 12 ID section unik, tujuan program/pembelajaran terpisah, dan tujuh kelompok materi pokok. Konten membahas dasar perancah, gambar kerja, persiapan lokasi, komponen, K3, pemasangan simple/complex scaffold sesuai kompetensi, pemeliharaan dasar, pembongkaran, komunikasi, dan pelaporan.
- Persyaratan peserta, sertifikat, Lisensi K3, dan administrasi tidak dipresentasikan sebagai otomatis. Jadwal, durasi, metode, biaya, lokasi, instruktur, dan dokumen angkatan Adyuta tetap perlu konfirmasi internal.
- Featured image masih memakai fallback generik; perlu aset visual teknisi perancah yang kontekstual dan QA visual.

**Status:** selesai. Rendered HTML fixture ditambahkan pada commit `9d8c0ed`; workflow run `48767588141` (run #303) selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan fixture menjadi 18 master dengan **215 ID section** (11 + 17 × 12); setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki nested section, dan class sesuai fixture.


---

### Prioritas C — master kesembilan belas: TKBT I (2026-12-11)

- Audit mapping tidak menemukan kandidat Pusattraining TKBT I yang sesuai. TKBT II dan TKPK I diperiksa hanya sebagai pembanding ruang lingkup; tidak ada isi tingkat lain yang diturunkan menjadi TKBT I.
- Acuan utama adalah Permenaker 9/2016 tentang K3 dalam Pekerjaan pada Ketinggian (JDIH Kemnaker: berlaku). Pasal 36 menetapkan TKBT I bekerja pada lantai kerja tetap dan/atau sementara, menggunakan perlindungan jatuh berupa jala, bantalan, atau tali pembatas gerak (*work restraint*), serta mengakses lantai kerja dengan tangga.
- TKBT II menurut Pasal 37 memiliki tambahan pergerakan horizontal/vertikal pada struktur bangunan dan pekerjaan pada posisi miring. TKBT dibedakan dari TKPK yang mencakup akses tali sesuai jenjang. Master TKBT I tidak mengklaim kompetensi TKBT II, rope access, penyelamatan teknis, atau perancangan angkur.
- Persyaratan kualifikasi pada Lampiran: mampu membaca, menulis, dan matematika sederhana; sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja di ketinggian; serta lulus evaluasi pembinaan TKBT I. Tidak ditambahkan syarat pendidikan minimum SD karena ketentuan TKBT I tidak menyatakannya.
- Kurikulum resmi Lampiran E berjumlah **10 JP**: peraturan K3 ketinggian (2 JP), karakteristik lantai kerja tetap/sementara (2 JP), perlindungan jatuh kolektif dan pembatas gerak (2 JP), prinsip faktor jatuh (1 JP), teori/praktik penggunaan tangga (1 JP), evaluasi teori (1 JP), dan evaluasi praktik (1 JP). Satu JP setara 45 menit. Angka ini dicantumkan sebagai beban kurikulum rujukan, bukan durasi kalender kelas Adyuta.
- Kepmenaker 393/2020 tentang SKKNI K3 dalam Pekerjaan Ketinggian berstatus berlaku dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011; digunakan sebagai acuan kompetensi pendukung.
- Master src/content/trainings/tkbt-i.md dibuat dengan ID internal 19, slug whitelist tkbt-i, 12 block, 12 component eksplisit, 12 ID section unik, tujuan program/pembelajaran terpisah, dan tujuh kelompok kurikulum.
- Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, dokumen administrasi, dan keluaran sertifikasi Adyuta tidak diklaim tanpa konfirmasi internal. Featured image masih fallback generik dan memerlukan aset TKBT I yang kontekstual serta visual QA.

**Status:** selesai. Rendered HTML fixture diverifikasi pada commit `b185823`; workflow run `48768810563` (run #313) berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Fixture mencakup 19 master dengan **227 ID section** (12 + 18 × 12); setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture.


---

### Prioritas C — master kedua puluh: TKBT II (2026-12-11)

- Kandidat Pusattraining `src/content/trainings/training-tkbt-2.md` diperiksa penuh sebagai peta topik. Durasi tiga hari, blended/full offline, jam kelas, biaya, jadwal, lokasi, dan persyaratan administrasi sumber tidak dipindahkan menjadi fakta Adyuta.
- Acuan utama: Permenaker 9/2016 (JDIH Kemnaker: berlaku), khususnya Pasal 35–37 serta Lampiran bagian B dan E. Pasal 37 menegaskan ruang lingkup TKBT II pada lantai kerja tetap/sementara, pergerakan horizontal/vertikal pada struktur bangunan, posisi/tempat kerja miring, pemindahan barang dengan katrol, dan upaya pertolongan dalam keadaan darurat.
- TKBT II menggunakan metode pencegahan jatuh (*fall protection*), bukan akses tali (*rope access*) TKPK. Materi pertolongan darurat dibatasi sesuai lingkup TKBT II dan tidak diklaim sebagai sertifikasi penyelamatan teknis atau kewenangan TKPK.
- Persyaratan kualifikasi Lampiran B: minimum pendidikan SD/sederajat, sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat membahayakan saat bekerja di ketinggian, dan lulus evaluasi pembinaan TKBT II. Tidak ditambahkan prasyarat pengalaman atau lisensi TKBT I.
- Kurikulum Lampiran E berjumlah **20 JP**: materi dasar 2 JP; tujuh materi inti dengan alokasi 1, 1, 1, 2, 4, 1, dan 1 JP; pertolongan darurat 2 JP; evaluasi teori 2 JP; evaluasi praktik 3 JP. Satu JP setara 45 menit; total ini bukan durasi kalender kelas Adyuta.
- Kepmenaker 393/2020 (JDIH Kemnaker: berlaku) dicatat sebagai acuan kompetensi pendukung dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011.
- Master `src/content/trainings/tkbt-ii.md` dibuat dengan ID internal 20, slug whitelist `tkbt-ii`, 12 block, 12 component eksplisit, 12 ID section unik, serta tujuan program dan tujuan pembelajaran terpisah.
- Fixture rendered HTML diperbarui untuk 20 master dan **239 ID section**. Pemeriksaan memastikan ID muncul tepat sekali, satu H2 non-kosong per section, tanpa nested section, dan class sesuai varian komponen.
- Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi angkatan, dan keluaran sertifikasi Adyuta tidak diklaim tanpa konfirmasi internal.
- Featured image masih menggunakan fallback generik dan memerlukan aset TKBT II yang kontekstual serta visual QA.

**Status:** selesai. Workflow run `48769802085` (run #318) pada commit fixture `62d08ede` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 20 master dengan **239 ID section** (12 + 19 × 12).


---

### Prioritas C — master kedua puluh satu: TKPK I (2026-12-11)

- Kandidat Pusattraining `src/content/trainings/training-tkpk-1.md` diperiksa penuh. Kandidat tersebut mencampurkan sejumlah materi yang lebih dekat ke lingkup TKBT II (lantai kerja tetap/sementara, gerakan struktur, posisi miring, dan katrol); topik tersebut tidak disalin sebagai kurikulum resmi TKPK I. Informasi penyedia berupa durasi lima hari, blended, lokasi BATC, usia minimum, serta dokumen administrasi juga tidak dipindahkan menjadi fakta Adyuta.
- Acuan utama: Permenaker 9/2016 (JDIH Kemnaker: berlaku), khususnya Pasal 38 dan Lampiran B serta F. TKPK adalah kelompok kualifikasi yang mencakup metode akses tali (*rope access*), berbeda dari TKBT yang berfokus pada metode pencegahan jatuh (*fall protection*).
- Pasal 38 membatasi TKPK I pada pembuatan angkur di bawah pengawasan TKPK II dan/atau III serta upaya pertolongan diri sendiri. Tidak ditambahkan kewenangan membuat angkur mandiri, pengawasan pekerja lain, atau pertolongan darurat tim.
- Persyaratan kualifikasi Lampiran B: minimum pendidikan SD/sederajat, sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang membahayakan saat bekerja pada ketinggian, serta lulus evaluasi pembinaan TKPK I. Tidak ditambahkan usia minimum karena tidak tercantum dalam persyaratan kualifikasi tersebut.
- Kurikulum Lampiran F berjumlah **30 JP**: peraturan K3 (2); identifikasi bahaya akses tali (1); *suspension intolerance* (1); faktor jatuh (1); pemilihan/pemeriksaan/pemakaian peralatan akses tali (1); simpul dan angkur dasar (2); manuver pada tali (10); pemanjatan struktur (3); teknik pertolongan diri sendiri dan korban menuju arah turun dengan alat turun (2); evaluasi teori (2); evaluasi praktik (5). Satu JP setara 45 menit; ini beban kurikulum, bukan durasi kalender kelas Adyuta.
- Materi penunjang kurikulum yang menyebut pertolongan diri sendiri dan korban dijelaskan terpisah dari kewenangan operasional Pasal 38 yang bagi TKPK I adalah pertolongan diri sendiri. Tidak dipakai untuk mengklaim kewenangan penyelamatan tim.
- Kepmenaker 393/2020 (JDIH Kemnaker: berlaku) dicatat sebagai acuan SKKNI pendukung dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011.
- Master `src/content/trainings/tkpk-i.md` dibuat dengan ID internal 21, slug whitelist `tkpk-i`, 12 block, 12 component eksplisit, 12 ID section unik, serta tujuan program dan tujuan pembelajaran terpisah.
- Fixture rendered HTML diperbarui untuk 21 master dan **251 ID section**. Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi angkatan, usia minimum, dan keluaran sertifikasi Adyuta tidak diklaim tanpa konfirmasi internal.
- Featured image masih menggunakan fallback generik dan memerlukan aset TKPK I yang kontekstual serta visual QA.

**Status:** selesai. Workflow run `48770489077` (run #325) pada commit master `9b91277` dan run `48770504713` (run #326) pada commit fixture `b92f4aa` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 21 master dengan **251 ID section** (239 sebelumnya + 12 section TKPK I).


### Tahap 22/22 — master kedua puluh dua: TKPK II (2026-12-11)

- Pemeriksaan awal repository dilakukan pada commit 7d0b6cf; commit tersebut memperbaiki catatan total fixture TKPK I. Workflow push run 48770680005 pada commit tersebut berakhir dengan conclusion success.
- Kandidat Pusattraining src/content/trainings/training-tkpk-2.md diperiksa penuh. Kandidat benar mengidentifikasi TKPK II sebagai jenjang lanjutan dan menyebut prasyarat sertifikat/lisensi TKPK I, tetapi daftar materinya bercampur dengan topik TKBT II seperti lantai kerja tetap/sementara, alat pencegah/penahan jatuh, pergerakan struktur, posisi miring, dan katrol. Materi tersebut tidak dipakai sebagai kurikulum TKPK II; materi Adyuta mengikuti Lampiran F Permenaker 9/2016.
- Acuan utama adalah Permenaker Nomor 9 Tahun 2016 tentang K3 dalam Pekerjaan pada Ketinggian (JDIH Kemnaker: berlaku). Pasal 38 huruf b menetapkan kewenangan TKPK II untuk membuat angkur secara mandiri, mengawasi TKPK I dalam pembuatan angkur, mengawasi TKPK I, dan melakukan pertolongan darurat pada ketinggian untuk tim kerja.
- Batas TKPK III dijaga secara eksplisit: menyusun perencanaan sistem keselamatan bekerja pada ketinggian dan melakukan pemeriksaan angkur untuk keperluan internal adalah kewenangan TKPK III pada Pasal 38 huruf c, bukan kewenangan yang boleh diasumsikan bagi TKPK II.
- Lampiran B menetapkan persyaratan kualifikasi TKPK II: minimum pendidikan SLTP/sederajat; sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja pada ketinggian; memiliki sertifikat pelatihan K3 TKPK I dan lisensi kerja yang masih berlaku; pengalaman 500 jam kerja pada ketinggian tingkat I yang dibuktikan dalam buku kerja; serta lulus evaluasi pembinaan TKPK II.
- Kurikulum Lampiran F berjumlah 35 JP: dasar K3 dan peraturan terkait pekerjaan pada ketinggian (3 JP); teknik penyelamatan korban pada tali (12 JP); sistem jalur penambat (anchor line) tingkat lanjut (10 JP); teknik pemanjatan struktur tingkat lanjut (2 JP); penentuan zona khusus terbatas (exclusion zone) dan perlindungan pihak ketiga (1 JP); evaluasi teori (2 JP); dan evaluasi praktik (5 JP). Angka ini adalah beban kurikulum, bukan durasi kalender kelas Adyuta.
- Kepmenaker Nomor 393 Tahun 2020 tentang SKKNI K3 dalam Pekerjaan Ketinggian (JDIH Kemnaker: berlaku) digunakan sebagai acuan kompetensi pendukung dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011.
- Master src/content/trainings/tkpk-ii.md dibuat dengan ID internal 22, ULID baru, slug whitelist tkpk-ii, 12 block, 12 component eksplisit, 12 ID section unik, serta Tujuan Program dan Tujuan Pembelajaran terpisah.
- Materi secara khusus mengikuti tujuh alokasi kurikulum resmi. Tidak menambahkan pengangkatan barang, sistem katrol, lantai kerja tetap/sementara, posisi miring, atau topik TKBT II sebagai materi inti TKPK II.
- Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi angkatan, dan jaminan penerbitan sertifikat/lisensi Adyuta tidak diklaim tanpa konfirmasi internal. Featured image masih menggunakan fallback generik dan memerlukan aset TKPK II yang kontekstual serta visual QA.
- Fixture rendered HTML ditambahkan untuk route /pelatihan/tkpk-ii/; total cakupan menjadi 22 master dan 263 ID section (251 sebelumnya + 12 TKPK II). Test memeriksa setiap ID muncul tepat sekali, satu H2 non-kosong, tanpa nested section, serta class variant sesuai fixture.

**Status konten dan fixture:** selesai dan terverifikasi. Workflow run `48771369193` pada commit master `dc71655` dan run `48771445975` pada commit fixture `9e4f471` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests untuk 22 master/263 ID section, dan smoke test development server seluruhnya lulus. Tahap 22/22 menutup penambahan master training, tetapi tidak menutup pekerjaan QA visual global, penggantian featured image fallback, maupun tahapan tracker redesign lain yang masih terbuka.


## Tahap backlog 23/28 — Juru Ikat (Rigger)

- [x] Riset regulasi dan materi pembinaan resmi selesai.
- [x] Master `src/content/trainings/juru-ikat-rigger.md` dibuat dengan ID 23 dan ULID baru.
- [x] Dua belas block memiliki component dan ID section eksplisit.
- [x] Fixture rendered HTML ditambahkan untuk ID, H2, nested section, dan class variant.
- [ ] CI pada commit fixture diverifikasi.
- [ ] Aset visual rigger spesifik menggantikan fallback dan QA visual dilakukan.
- [ ] Program belum masuk whitelist katalog 22 program; perlu keputusan terpisah untuk ekspansi katalog.

**Catatan:** 30 JP adalah durasi pembinaan menurut Lampiran Permenaker 8/2020 (dapat disesuaikan), bukan durasi kalender kelas Adyuta. Persyaratan Pasal 157 adalah persyaratan penunjukan Juru Ikat, bukan otomatis administrasi pendaftaran pelatihan.


**Verifikasi akhir tahap 23/28:** master Juru Ikat telah masuk whitelist sebagai program ke-23 setelah audit sumber dan persetujuan tahap ini. Workflow run `48773402320` pada commit `2c55f5c` sukses: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server. Fixture kini mencakup 23 halaman training dan 275 ID section. Penggantian featured image fallback dan visual QA masih menjadi pekerjaan lanjutan.


## Keputusan desain — narasi slider teks untuk katalog pelatihan (2026-12-16)

Slider teks dapat digunakan sebagai lapisan narasi pembuka halaman katalog untuk memperkaya kosakata yang relevan tanpa mengulang frasa “pelatihan K3” secara monoton. Slider bukan pengganti katalog bento; 28 program tetap harus tersedia dan terbaca di section katalog berdasarkan lima kelompok kompetensi.

### Struktur semantik dan SEO

- Hanya ada satu `H1` pada halaman katalog: `Program Pelatihan K3 Kemnaker untuk Berbagai Bidang Kerja`.
- Slide berikutnya menggunakan `H2` untuk tema kompetensi yang berbeda, bukan pengulangan H1.
- Setiap slide memiliki satu paragraf pendukung yang tetap berada di HTML dan tidak dihasilkan melalui gambar, canvas, atau text scramble.
- Semua isi slide tersedia di DOM agar dapat dibaca mesin pencari, pembaca layar, dan pengguna yang tidak menjalankan JavaScript.
- Kosakata pendukung dapat mencakup kompetensi kerja, keselamatan kerja, sertifikasi Kemnaker, ahli K3, teknisi, operator, proteksi kebakaran, alat angkat dan angkut, pekerjaan di ketinggian, dan ruang terbatas.

### Arah motion design

- Gunakan **Masked Text Reveal** sebagai transisi utama: teks lama keluar ke balik mask dan teks baru muncul dari bawah atau samping.
- Gunakan stagger singkat sekitar `0.03–0.08s` untuk baris judul dan paragraf.
- Gunakan easing `cubic-bezier(0.16, 1, 0.3, 1)` untuk gerak cepat di awal dan berhenti halus.
- Gunakan **Kinetic Typography** secara ringan hanya pada kata aksen; hindari stretch, skew, dan pantulan berlebihan pada isi utama.
- **Infinite Marquee** hanya boleh menjadi elemen dekoratif terpisah, bukan satu-satunya tempat informasi penting.
- Text scramble, split-flap, dan motion blur tidak diprioritaskan untuk headline karena berisiko mengurangi keterbacaan dan aksesibilitas.

### Interaksi dan aksesibilitas

- Slider harus memiliki tombol sebelumnya/berikutnya, indikator posisi, urutan keyboard yang logis, dan focus state yang terlihat.
- Autoplay tidak boleh menjadi satu-satunya cara untuk membaca slide; sediakan pause dan hentikan atau kurangi gerakan saat `prefers-reduced-motion: reduce` aktif.
- Konten aktif boleh dianimasikan, tetapi konten nonaktif tidak boleh menghapus informasi penting dari DOM atau menyebabkan layout bergeser secara berlebihan.

**Status:** keputusan desain dicatat sebagai acuan implementasi; slider teks belum dianggap selesai sampai implementasi dan QA desktop/mobile dilakukan.


## Inventaris gaya visual dan efek UI (2026-12-16)

Selain glassmorphism dan grain texture, gaya berikut dicatat sebagai pilihan visual yang dapat digunakan secara selektif pada beranda dan katalog Adyuta Academy.

| Gaya / efek | Kesan visual | Penggunaan yang sesuai |
| --- | --- | --- |
| Aurora & mesh gradient | Futuristik, halus, dinamis | Hero, latar pembuka, atau transisi utama landing page |
| Bento Grid UI | Rapi, terstruktur, modern | Katalog program, kelompok kompetensi, dan panel informasi |
| Claymorphism | Empuk, ramah, playful | Kartu interaktif, ikon, tombol, atau aksen edukasi ringan |
| Neubrutalism | Berani, mentah, kontras | Kampanye khusus atau elemen promosi; bukan bahasa visual utama K3 |
| Glow & spotlight border | Elegan, high-tech, fokus | Hover, focus, kartu unggulan, dan elemen aktif |

### Pedoman penerapan pada Adyuta Academy

- Aurora mesh gradient menjadi efek utama untuk membangun suasana hero yang dinamis, tetapi tidak digunakan sebagai latar semua section.
- Bento grid menjadi struktur katalog lima kelompok kompetensi karena membantu pengguna memahami hubungan antara kategori dan program.
- Claymorphism hanya digunakan secara ringan pada kartu atau kontrol tertentu. Bayangan dan inset tidak boleh mengurangi kontras, keterbacaan, atau kesan profesional bidang K3.
- Neubrutalism dicatat sebagai opsi eksperimen, bukan gaya default. Border tebal, hard shadow, dan warna sangat kontras harus memiliki tujuan kampanye yang jelas sebelum digunakan.
- Glow dan spotlight border dipakai sebagai penanda interaksi, bukan dekorasi permanen pada semua kartu.
- Glassmorphism tetap dibatasi pada panel yang memiliki latar belakang cukup kontras dan tidak mengandung teks panjang.
- Grain texture berfungsi sebagai tekstur atmosferik dengan opacity rendah; tidak boleh menambah noise pada teks, kontrol, atau gambar pelatihan.
- Setiap efek harus memiliki fungsi desain yang jelas: orientasi, pengelompokan, kedalaman, penekanan, atau umpan balik interaksi.
- Semua efek gerak wajib memiliki fallback `prefers-reduced-motion`, dan seluruh informasi penting harus tetap tersedia tanpa animasi.

**Arah visual saat ini:** kombinasi aurora mesh gradient, bento grid, glassmorphism terbatas, grain texture, claymorphism ringan, dan glow spotlight pada state interaktif. Neubrutalism disimpan sebagai opsi eksplorasi terpisah.
