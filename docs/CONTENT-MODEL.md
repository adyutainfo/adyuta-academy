# Model Konten — Adyuta Academy

**Status:** schema dasar tersedia; validasi runtime dan migrasi record belum selesai.

## 1. Koleksi

| Collection | Folder | Peran |
|---|---|---|
| `pages` | `src/content/pages/` | Halaman institusional dan landing kategori |
| `trainings` | `src/content/trainings/` | Master program pelatihan |
| `schedules` | `src/content/schedules/` | Batch pelaksanaan yang merujuk master training |
| `articles` | `src/content/articles/` | Artikel editorial dan brosur |
| `services` | `src/content/services/` | Layanan non-pelatihan |

Schema Astro Content Collections berada di `src/content.config.ts` dan memakai Content Layer `glob` loader.

## 2. Identitas

- `id`: integer positif untuk relasi internal.
- `ulid`: ULID 26 karakter.
- `slug`: identitas URL.
- `trainingSlug`: identitas relasi master training yang digunakan schedule.
- `scheduleId`: identitas unik satu batch.
- `publisherId`: identitas penyelenggara/penerbit schedule.

Field tersebut tidak boleh dipertukarkan. Judul atau slug yang berubah tidak boleh otomatis membuat identitas record baru.

## 3. Relasi

- Training menyimpan `categoryIds` untuk relasi ke ID page kategori.
- Schedule merujuk satu training melalui `trainingSlug`.
- Article dapat menyimpan `trainingId` atau `serviceId` jika relasi memang ada.
- Service adalah entitas tersendiri dan tidak menjadi training.
- Satu training dapat mempunyai banyak schedule.

Helper pemeriksaan lintas collection tersedia pada `src/lib/content-relations.ts` dan loader `src/lib/content.ts`. Pemeriksaan ini mencakup keunikan ID/ULID, slug kategori dan training, trainingSlug, scheduleId, serta relasi kategori/schedule/article. Validasi tersebut belum dijalankan pada data aktual karena collection target masih kosong; test otomatis dan verifikasi runtime tetap wajib sebelum migrasi massal.

## 4. Tanggal dan lifecycle schedule

Schedule menyimpan:
- `startDate` dan `endDate`: tanggal pelaksanaan.
- `dateLabel`: label tanggal untuk tampilan.
- `timezone`: zona waktu.
- `pubDate` dan `updatedDate`: tanggal editorial.
- `status`: scheduled, ongoing, completed, postponed, atau cancelled.

Schema memeriksa urutan tanggal dan urutan tanggal editorial. Validasi kalender ISO 8601, timezone IANA, status terhadap tanggal aktual, dan sumber data harus diperkuat pada tahap validator/QA.

Status dari sumber tidak boleh langsung dipakai untuk menyimpulkan jadwal masih akan datang. Rekonsiliasi tanggal dan status diperlukan pada migrasi.

## 5. Blok konten

Untuk menjaga kompatibilitas awal dengan konten sumber, `blocks`, `hero`, `sections`, dan object tambahan dipertahankan sebagai record fleksibel. Ini adalah schema transisi, bukan kontrak renderer final.

Sebelum setiap jenis block dirender:
1. definisikan bentuk data yang didukung;
2. validasi properti wajib dan tipe;
3. buat komponen renderer khusus;
4. sediakan fallback aman untuk data yang tidak dikenal;
5. pastikan konten tidak mengandung klaim atau tautan yang tidak diverifikasi.

## 6. Kebijakan migrasi

- Jangan mengimpor semua file sumber secara otomatis. Master pelatihan menjadi materi inti yang diaudit per record; jadwal/batch historis lintas tahun Pusattraining tidak dimigrasikan sebagai jadwal Adyuta.
- Pertahankan identitas sumber hanya setelah memastikan tidak terjadi benturan dengan ID target.
- Jangan mewariskan brand, kontak, harga, lokasi, staf, CTA, atau klaim milik BETRACOM/Pusattraining ke Adyuta Academy. Identitas target wajib diambil dari src/lib/organization.ts.
- Struktur dan kelengkapan halaman master training harus mengikuti standar penyajian Pusattraining; renderer yang belum mendukung block sumber tidak boleh dijadikan alasan menghilangkan materi penting.
- Schedule historis lintas tahun sumber diabaikan. Schedule target hanya dibuat dari batch baru yang dikonfirmasi untuk PT. Adyuta Buana Mandiri, bukan dari publisher/tanggal/status sumber.
- Draft tidak ditampilkan pada halaman publik.
- Artikel dan brosur memiliki tujuan serta template yang berbeda.
- Data kosong tidak boleh diisi dengan placeholder yang menyerupai fakta.

## 7. Batas verifikasi saat ini

File schema, direktori collection, loader, dan helper validasi relasi sudah dibuat. `npm install`, `npm run check`, dan `npm run build` lulus melalui GitHub Actions pada commit `0371303` saat collection masih kosong. Validasi seluruh record dan pengujian relasi terhadap data migrasi belum dijalankan. Jangan menganggap model data sudah lulus QA sampai pemeriksaan tersebut berhasil.


## 8. Whitelist program Adyuta

Daftar resmi 22 program berada di `src/lib/approved-training-programs.ts`. Slug pada daftar tersebut menjadi identitas `trainingSlug` yang diharapkan untuk setiap master Adyuta. `src/lib/content.ts` menolak master di luar whitelist agar program tambahan dari repository referensi tidak ikut tampil tanpa persetujuan.

Katalog publik membaca daftar resmi tersebut. Jika master konten belum tersedia, program tetap terlihat sebagai bagian dari cakupan resmi dengan status materi sedang disiapkan; halaman detail hanya ditautkan setelah konten Adyuta benar-benar tersedia. Ini mencegah katalog seolah-olah lengkap dengan halaman kosong atau klaim yang belum diverifikasi.

Padanan berkas sumber dicatat terpisah pada `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Kandidat yang belum terbukti setara tidak boleh dimigrasikan secara otomatis. ID sumber tidak dipakai sebagai ID Adyuta.


## 9. Kontrak kelengkapan block master training

Renderer Adyuta saat ini mendukung enam jenis block inti: `training-detail-intro`, `training-summary`, `training-content-section`, `training-faq`, `training-schedule-list`, dan `training-cta`. Kontrak pada `src/lib/training-block-contract.ts` memeriksa setiap master training agar keenam jenis tersebut tersedia dan tidak ada jenis block yang belum didukung renderer. Pemeriksaan dijalankan melalui `getValidatedContent()`, sehingga konten yang tidak lengkap atau berpotensi hilang diam-diam akan menggagalkan proses validasi/build. Konten section boleh muncul lebih dari sekali untuk memisahkan tujuan, ruang lingkup, sasaran peserta, persyaratan, dan materi.


## 10. Identitas section dari block

Setiap object pada `blocks` yang dirender menjadi elemen `<section>` wajib memiliki properti `id` bertipe **string** di frontmatter. Properti ini adalah identitas anchor section dan harus dipetakan langsung ke atribut HTML `id`, bukan dibuat otomatis dari judul.

Contoh frontmatter:

```yaml
blocks:
  - type: training-content-section
    id: tujuan-pelatihan
    title: Tujuan Pelatihan
    description: ...
```

Hasil HTML yang diharapkan:

```html
<section id="tujuan-pelatihan" class="content-section">
  ...
</section>
```

Ketentuan implementasi:
- `id` wajib berupa string non-kosong untuk setiap block yang menghasilkan `<section>`, termasuk intro, summary, content section, FAQ, schedule list, dan CTA.
- Gunakan format stabil dan ramah URL seperti `kebab-case`; jangan memakai judul yang dapat berubah sebagai sumber ID otomatis.
- Nilai ID harus unik dalam satu halaman/master training dan dipertahankan saat isi atau judul block diperbarui agar tautan anchor tidak rusak.
- Renderer harus meneruskan nilai tersebut ke atribut `id` pada `<section>` yang sesuai. Class CSS tetap ditentukan oleh jenis block dan tidak menggantikan ID.
- Validator frontmatter harus menolak ID yang hilang, bukan string, kosong, atau duplikat dalam satu master.
- ID statis seperti `jadwal-pelatihan` tidak boleh ditanam permanen di renderer; ID section berasal dari data block.
- Saat migrasi materi dari Pusattraining, tambahkan ID block ini karena field tersebut memang merupakan ekstensi skema Adyuta dan belum tersedia pada frontmatter sumber.


## 11. Validasi dan render ID section

Kontrak pada `src/lib/training-block-contract.ts` memvalidasi `id` untuk keenam block yang dirender menjadi section. Nilai harus berupa string dengan pola `kebab-case` huruf kecil/angka (contoh `tujuan-pelatihan`), tidak boleh kosong, dan tidak boleh duplikat dalam satu master. `TrainingBlockRenderer.astro` meneruskan `block.id` langsung ke atribut HTML `id`; class CSS tetap ditentukan berdasarkan tipe block. Tidak ada ID section khusus yang boleh di-hard-code pada renderer. Pemeriksaan ini dijalankan melalui `getValidatedContent()` saat route statis mengumpulkan konten.

## 12. Kontrak struktur section dan component

Setiap block yang menghasilkan elemen HTML `<section>` wajib mengikuti aturan **satu section dibentuk oleh satu component section dan memiliki tepat satu heading utama `<h2>`**.

Ketentuan:
- Satu section merepresentasikan satu unit/topik informasi yang mandiri dan memiliki satu ID unik.
- Satu component section bertanggung jawab merender satu elemen `<section>` beserta satu `<h2>` sebagai judul utamanya.
- Dalam satu section tidak boleh ada lebih dari satu `<h2>` sebagai heading utama. Subbagian di dalamnya menggunakan hierarki heading di bawahnya (`<h3>`, `<h4>`) sesuai struktur.
- Component anak seperti card, badge, list item, accordion item, icon, dan elemen dekoratif bukan section mandiri dan tidak otomatis membuat `<section>` atau `<h2>` baru.
- Variasi tampilan (misalnya `default`, `cards`, `numbered`, `accordion`, atau `two-column`) adalah variasi presentasi dari component section; variasi tersebut tidak mengubah ID, tidak menggandakan section, dan tidak menambah H2.
- Pemilihan variasi tampilan harus berasal dari data/config block yang tervalidasi, bukan dari tebakan renderer.
- Jika satu topik memerlukan beberapa judul utama H2 yang berbeda, pecah menjadi beberapa section/component dengan ID masing-masing.
- Setiap section tetap wajib memetakan `block.id` langsung ke atribut HTML `id` sesuai kontrak pada Bagian 10–11.

Pola konseptual:

```html
<section id="ruang-lingkup-materi" class="training-section">
  <h2>Ruang Lingkup Materi</h2>
  <!-- component anak / isi section -->
</section>
```

Aturan ini menjadi kontrak semantik, aksesibilitas, content model, dan implementasi renderer untuk seluruh block Adyuta yang menghasilkan `<section>`.


## 13. Hasil audit awal renderer dan celah kontrak

Audit statis terhadap `src/components/TrainingBlockRenderer.astro`, `src/lib/training-block-contract.ts`, `src/content.config.ts`, dan test yang tersedia menemukan:

| Jenis block | Elemen section | H2 saat ini | Catatan |
|---|---:|---:|---|
| `training-detail-intro` | 1 | 1 | H2 berasal dari `noticeTitle`, bukan `title`. |
| `training-summary` | 1 | 1 | H2 memakai `title` dengan fallback. |
| `training-content-section` | 1 | 1 | H2 memakai `title`; item memakai H3. |
| `training-faq` | 1 | 1 | H2 memakai `title` dengan fallback; pertanyaan memakai elemen `summary`, bukan heading. |
| `training-schedule-list` | 1 | 1 | H2 memakai `title` dengan fallback; kartu memakai H3. |
| `training-cta` | 1 | 1 | H2 memakai `title` dengan fallback. |

Temuan yang harus ditangani sebelum kontrak dinyatakan final:

1. Schema Astro saat ini mendefinisikan `blocks` sebagai array record fleksibel (`z.record(...)`); bentuk block dan properti penting belum divalidasi di schema.
2. Validator block memeriksa enam tipe, ID, dan kelengkapan tipe, tetapi belum memeriksa judul H2 yang efektif maupun variant.
3. Cabang fallback ketika `blocks` kosong menghasilkan satu `<section>` tanpa ID block. Ini tidak sesuai prinsip bahwa identitas section berasal dari data. Fallback tersebut harus diubah menjadi empty-state non-section atau dihapus dari halaman training.
4. Keenam cabang normal saat ini masing-masing memiliki satu H2. Belum ada test yang memeriksa HTML hasil render; empat test yang ada hanya menguji ID pada validator.
5. Belum ada properti `variant` yang dibaca renderer maupun divalidasi. Variant tidak boleh dianggap sudah tersedia hanya karena beberapa layout internal menggunakan grid.
6. `training-content-section` saat ini selalu memakai grid untuk item; pilihan `default/cards/numbered/two-column` belum menjadi kontrak data yang dapat dipilih dan diuji.

Status: **audit statis awal selesai, audit hasil HTML belum selesai**. Jangan mencentang kriteria HTML fixture, variant, atau kesesuaian aksesibilitas sebelum implementasi dan test render benar-benar tersedia.


## 14. Kontrak variant block training

Variant adalah pilihan presentasi yang eksplisit pada setiap block training. Variant tidak mengubah identitas block, jumlah section, atau aturan satu H2. Renderer tidak boleh menebak layout dari jumlah item, judul, atau isi teks.

Matriks variant yang saat ini didukung:

| Jenis block | Variant yang diizinkan | Fungsi |
|---|---|---|
| `training-detail-intro` | `notice` | Panel pengantar/peringatan. |
| `training-summary` | `cards` | Ringkasan dalam kartu fakta. |
| `training-content-section` | `default`, `cards`, `numbered`, `two-column` | Konten naratif, kartu, urutan bernomor, atau dua kolom. |
| `training-faq` | `accordion` | Pertanyaan native disclosure menggunakan `details/summary`. |
| `training-schedule-list` | `cards` | Daftar batch sebagai kartu jadwal. |
| `training-cta` | `banner` | Ajakan konsultasi dalam banner. |

Aturan:
- Field `variant` wajib pada setiap block training.
- Variant harus cocok dengan jenis block; kombinasi yang tidak terdaftar harus menggagalkan validasi.
- `training-detail-intro` wajib memiliki `noticeTitle` sebagai H2; lima jenis lainnya wajib memiliki `title`.
- Komponen anak tidak membuat section atau H2 baru kecuali kontrak komponen tersebut secara eksplisit menyatakannya.
- Variant baru harus ditambahkan secara sinkron ke schema Astro, validator, renderer, test, dan dokumentasi.
- Default presentasi tidak berarti field variant boleh dihilangkan; nilai default harus ditulis di frontmatter agar pilihan tampilan dapat ditinjau melalui data.

Implementasi awal matriks ini diterapkan pada master Calon Ahli K3 Listrik. Variant konten `cards`, `numbered`, dan `two-column` sudah disiapkan di renderer; perlu fixture HTML dan pemeriksaan visual sebelum dinyatakan terverifikasi.


### Verifikasi implementasi variant

CI pada commit `22e3133` berhasil menjalankan unit tests, Astro/TypeScript check, production build, dan smoke test dev server. Hasil ini memverifikasi kompatibilitas schema variant dan renderer pada commit tersebut. Perbaikan format pesan error validator setelah commit itu masih menunggu CI. Fixture HTML dan visual QA belum dilakukan.


## 15. Verifikasi akhir kontrak renderer (2026-12-11)

Catatan audit awal pada Bagian 13 merupakan baseline sebelum implementasi dan telah diperbarui oleh hasil di bawah ini.

- Schema training kini memakai `z.discriminatedUnion('type', ...)` untuk enam jenis block.
- Setiap jenis block memiliki field `id`, `variant`, heading non-kosong, dan struktur data yang relevan. Summary memvalidasi label/value; content section memvalidasi title item; FAQ memvalidasi question/answer.
- Intro menggunakan `noticeTitle` sebagai H2 dan wajib memiliki `noticeDescription`. Lima block lain menggunakan `title`.
- Validator memeriksa keberadaan enam jenis block, ID unik kebab-case, heading efektif, dan variant yang sesuai.
- Empty state ketika tidak ada block adalah `div[role=status]`, bukan section tambahan.
- Test HTML hasil build pada `tests/training-rendered-html.test.mjs` memeriksa 11 ID dari master yang tersedia, tepat satu H2 per section, tidak ada section bersarang, serta class variant yang diterapkan.

**CI terverifikasi:** commit `b40edb3d7a17c42956e81a41a4b2dd2c27be4d65`, run `48710895446`, seluruh job sukses: unit tests, check/build, rendered HTML tests, dan smoke test.

Dengan demikian, kontrak renderer telah stabil untuk memulai migrasi master berikutnya. Setiap master baru tetap harus lulus schema, validator, build, dan QA HTML. QA visual/responsif variant masih harus diselesaikan pada tahap design system/frontend.
## 16. Standar konten ringkas dan visualisasi modern

### Konten training
File `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md` menjadi acuan utama untuk panjang, kepadatan, dan gaya ringkas konten training Adyuta. Konten panjang pada repository referensi hanya digunakan sebagai sumber riset topik/fakta, bukan sebagai standar panjang atau template penulisan.

Standar ringkas:
- Pengantar: satu paragraf pendek dan satu catatan penting bila diperlukan.
- Ringkasan: 3–5 fakta inti; jumlah menyesuaikan informasi yang benar-benar tersedia.
- Deskripsi: satu paragraf sekitar 50–80 kata.
- Tujuan program: 3–5 butir yang menjelaskan manfaat/arah program bagi organisasi atau lingkungan kerja.
- Tujuan pembelajaran: 3–5 hasil belajar yang diharapkan dapat dijelaskan atau dilakukan peserta; pisahkan dari tujuan program.
- Sasaran peserta: 3–4 butir.
- Materi: 5–8 kelompok topik.
- Persyaratan: singkat dan hanya memuat hal yang terverifikasi.
- Dasar hukum: regulasi relevan dengan keterangan satu baris.
- FAQ: 3–5 pertanyaan penting.
- Jadwal: hanya batch Adyuta terverifikasi; jika belum ada, tampilkan empty state yang jujur.
- CTA: satu tindakan utama yang jelas.

Hindari pengulangan antar-section, paragraf panjang, dan uraian tambahan yang tidak membantu keputusan peserta. Jangan mengisi fakta operasional atau klaim kompetensi/sertifikasi tanpa sumber yang sesuai.

### Prioritas visualisasi frontend
Adyuta Academy mengutamakan **visualisasi informasi modern** daripada menambah panjang teks. Konten ringkas harus disajikan melalui hierarki visual yang kuat dan komponen yang membantu pengunjung memahami serta membandingkan informasi dengan cepat.

Prioritas presentasi meliputi:
- ringkasan fakta dalam cards dan visual hierarchy yang jelas;
- layout editorial modern, grid responsif, whitespace terukur, dan tipografi kontemporer;
- ikon, ilustrasi, foto, diagram, timeline, atau visual data bila relevan dan memiliki dasar faktual/aset yang layak;
- komponen interaktif yang fungsional—misalnya accordion, filter, pencarian, atau navigasi anchor—bila meningkatkan pemahaman dan kegunaan;
- animasi/micro-interaction yang halus dan tidak mengganggu, dengan dukungan reduced-motion;
- konsistensi desain, aksesibilitas, performa, dan keterbacaan di mobile maupun desktop.

Visualisasi tidak boleh menjadi dekorasi kosong: setiap elemen harus menyampaikan informasi, memperjelas struktur, atau membantu tindakan pengguna. Jangan membuat grafik/angka ilustratif seolah-olah data nyata, jangan memakai foto stok seolah dokumentasi Adyuta, dan jangan menambahkan interaksi hanya demi efek. Visual QA responsif merupakan kriteria wajib sebelum design system/frontend dinyatakan selesai.

## 17. Komponen lintas-koleksi: AltComparisonCards

`AltComparisonCards.astro` adalah komponen presentasi yang dapat digunakan lintas-koleksi (artikel, layanan, pelatihan, maupun halaman lain yang mendukung block). Komponen ini tidak menentukan schema terstruktur sendiri. Jenis konten dan JSON-LD ditentukan oleh nilai `type`, sedangkan `component` menentukan komponen visual yang digunakan.

### Pemetaan type dan struktur data

| `type` | `component` | Struktur setiap item | JSON-LD |
|---|---|---|---|
| `ItemList` | `alt-comparison-cards` | `title`, `description` | `ItemList` |
| `faq` | `alt-comparison-cards` | `q`, `a` | `FAQPage` |
| `howTo` | `alt-comparison-cards` | `title`, `description` | `HowTo` |

### Contoh frontmatter

**ItemList — kartu perbandingan**

```yaml
blocks:
  - type: "ItemList"
    component: "alt-comparison-cards"
    id: "perbedaan-personel-k3"
    title: "Perbedaan peran personel K3"
    items:
      - title: "Ahli K3"
        description: "..."
      - title: "Teknisi K3"
        description: "..."
      - title: "Operator K3"
        description: "..."
```

**FAQ — kartu pertanyaan dan jawaban**

```yaml
blocks:
  - type: "faq"
    component: "alt-comparison-cards"
    id: "faq-personel-k3"
    title: "Pertanyaan seputar personel K3"
    items:
      - q: "Apa perbedaan Ahli K3 dan Teknisi K3?"
        a: "..."
      - q: "Apa tugas Operator K3?"
        a: "..."
```

**HowTo — kartu tahapan**

```yaml
blocks:
  - type: "howTo"
    component: "alt-comparison-cards"
    id: "tahapan-penerbitan-skp"
    title: "Tahapan penerbitan SKP"
    items:
      - title: "Persiapan dokumen"
        description: "..."
      - title: "Pengajuan permohonan"
        description: "..."
      - title: "Verifikasi dokumen"
        description: "..."
      - title: "Penerbitan SKP"
        description: "..."
```

### Aturan implementasi

1. Gunakan satu file komponen bersama, `AltComparisonCards.astro`. Jangan membuat komponen terpisah seperti `AltArticleComparisonCards.astro` atau `AltFaqComparisonCards.astro` hanya karena konteks koleksi atau schema berbeda.
2. Registry memetakan nama komponen `alt-comparison-cards` ke `AltComparisonCards`. Nama registry tidak diberi awalan `faq-`; pembeda jenis konten tetap berada pada field `type`.
3. `type` menentukan kontrak data dan jenis JSON-LD; `component` menentukan presentasi; `items` menyediakan data yang dirender.
4. Untuk `ItemList`, setiap item menggunakan `title` dan `description`. Untuk `faq`, setiap item menggunakan `q` dan `a`. Untuk `howTo`, setiap langkah menggunakan `title` dan `description`.
5. Generator JSON-LD harus membaca `type`, bukan menebak schema dari nama komponen atau bentuk visual. ItemList dipetakan ke elemen `ListItem`; FAQ dipetakan ke `Question` dan `acceptedAnswer`; HowTo dipetakan ke `HowToStep` dengan `name` dan `text`.
6. `id` adalah string non-kosong yang stabil dan unik pada halaman, serta diteruskan ke atribut HTML `id` sesuai kontrak block/section yang berlaku.
7. Judul block dan item harus bermakna. Untuk HowTo, urutan `items` adalah urutan langkah yang benar-benar prosedural; jangan gunakan `howTo` untuk daftar perbandingan atau kumpulan informasi yang tidak menjelaskan cara melakukan sesuatu.
8. Validasi harus bersifat diskriminatif berdasarkan `type`: tolak item yang memakai properti salah, properti wajib yang kosong/hilang, atau `type` yang tidak didukung. Jangan mengubah bentuk data diam-diam.
9. Komponen dapat memakai pola visual kartu yang sama, tetapi label/struktur semantik dan aksesibilitas harus mengikuti jenis konten. FAQ tetap menyampaikan pertanyaan dan jawaban; HowTo tetap menunjukkan urutan langkah.

**Status:** keputusan content-model dan pola frontmatter didokumentasikan. Ini belum menyatakan komponen, registry, validator, generator JSON-LD, atau test implementasinya sudah dibuat/terverifikasi.

## 18. Standar SEO metadata halaman detail jadwal

Aturan ini berlaku untuk **seluruh halaman detail** pada route `/jadwal/<tahun>/<bulan>/<tanggal>/<slug>/`.

### Keyword utama

Gunakan frasa **`Jadwal Pelatihan [Nama Program]`** secara konsisten dan alami pada seluruh elemen metadata yang relevan. Jangan menghilangkan kata `Pelatihan` dari judul hanya untuk memendekkan judul.

### Kontrak frontmatter

Setiap record schedule sebaiknya menetapkan:

- `title`: `Jadwal Pelatihan [Nama Program] — [Tanggal]`; dipakai sebagai H1, judul breadcrumb, dan nama Event.
- `pageTitle`: judul halaman untuk elemen HTML `<title>` dan judul Open Graph/Twitter; pertahankan frasa keyword utama, boleh ditambah suffix brand `| Adyuta Academy`.
- `description`: deskripsi informatif yang lebih lengkap, memuat frasa keyword secara alami, menjelaskan tanggal dan konteks jadwal. Jangan sekadar menyalin H1.
- `metaDescription`: deskripsi ringkas untuk hasil pencarian; wajib memuat frasa keyword utama, nama program, dan tanggal secara alami.

### Pemetaan metadata hasil render

- `<title>`, `og:title`, dan `twitter:title` menggunakan `pageTitle`.
- `meta description`, `og:description`, dan `twitter:description` menggunakan `metaDescription`.
- Deskripsi panjang tetap digunakan untuk pengantar/hero dan deskripsi entitas Event pada JSON-LD.
- Renderer tidak boleh menimpa nilai frontmatter yang telah ditetapkan. Jika record lama belum memiliki `pageTitle` atau `metaDescription`, renderer menyediakan fallback dengan pola keyword yang sama sampai record tersebut diperbarui.
- Relasi nama program dan tanggal harus berasal dari data schedule yang tervalidasi; jangan menambahkan tanggal, lokasi, durasi, atau klaim yang tidak tersedia.

Contoh:

```yaml
title: "Jadwal Pelatihan Operator Forklift Kelas II — 26–28 Januari 2027"
pageTitle: "Jadwal Pelatihan Operator Forklift Kelas II — 26–28 Januari 2027 | Adyuta Academy"
description: "Jadwal Pelatihan Operator Forklift Kelas II dilaksanakan pada 26–28 Januari 2027. Program berlangsung selama tiga hari di Adyuta Academy, Cilegon, dengan alokasi pembelajaran 30 JP."
metaDescription: "Jadwal Pelatihan Operator Forklift Kelas II, 26–28 Januari 2027. Lihat informasi tanggal, durasi, lokasi, dan pendaftaran."
```
