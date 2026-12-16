# Arsitektur Komponen Artikel

Status: keputusan arsitektur awal dan implementasi tahap pertama  
Tanggal: 17 Desember 2026

## Tujuan

Menetapkan struktur komponen artikel agar konten dapat berkembang menjadi artikel panjang yang terstruktur, konsisten, mudah dirawat, dan sesuai standar pada `STANDAR-KONTEN-ARTIKEL.md`.

## Keputusan

1. Artikel tetap memiliki `ArticleBlockRenderer` tersendiri. Renderer ini adalah registry/dispatcher untuk block artikel, bukan tempat menyimpan markup seluruh komponen.
2. Komponen artikel dipisahkan secara konseptual menjadi:
   - **Layout**: kerangka halaman artikel, hero, breadcrumb, konten utama, dan sidebar.
   - **Section**: unit konten utama yang menghasilkan tepat satu `<section>` dan satu H2.
   - **Element**: elemen pendukung seperti tabel, checklist, callout, kutipan, daftar risiko, dan glossary.
3. Satu section memiliki satu H2. Paragraf pengantar diletakkan setelah H2 dan sebelum H3 pertama. H3/H4 berada di dalam section yang sama.
4. Elemen pendukung tidak boleh membuat H2 baru jika ia dipakai di dalam sebuah section. Elemen tersebut menerima data dan dirender di dalam section induk.
5. `DefinedTerm` utama tetap satu per artikel dan berada pada metadata artikel, bukan dibuat berulang oleh setiap section.
6. Block lama dipertahankan selama migrasi. Jangan menghapus atau mengganti type lama sebelum seluruh konten, schema, renderer, dan tes dipindahkan.

## Audit kondisi saat ini

| Area | Kondisi yang ditemukan | Tindakan |
|---|---|---|
| Renderer | `ArticleBlockRenderer.astro` sudah memiliki registry khusus artikel | Pertahankan sebagai dispatcher |
| Section generik | `article-section` diarahkan ke `ArticleKeyFacts` | Jangan gunakan sebagai section editorial generik |
| Intro | Intro panel saat ini dapat menghasilkan H2 | Pertahankan sebagai komponen pembuka khusus; evaluasi apakah judul intro perlu H2 dalam hierarki artikel |
| Definition/facts | Banyak varian visual (base, alt, Cerry, Gum, Alfa, Mint, Slate, Void, Nova, Luma, Piko, Tera, Orix, Vera) | Audit kesetaraan markup/props sebelum menggabungkan; hindari menambah varian baru tanpa kebutuhan nyata |
| Elements | Table, timeline, process, checklist, risk, notice, FAQ, quote, glossary, related training, CTA sudah tersedia | Pertahankan sebagai elemen khusus; saat berada di section, jangan menghasilkan heading level 2 |
| Contract | Memvalidasi tipe, ID, bentuk data, DefinedTerm, dan pembuka | Tambahkan validasi untuk section konten generik; perluasan validasi struktur heading dilakukan bertahap |
| Reuse | Service renderer memakai beberapa komponen artikel | Komponen yang benar-benar generik boleh dipakai lintas koleksi, dengan kontrak props yang jelas |


## Inventaris komponen artikel yang tersedia

Bagian ini mencatat kelompok komponen artikel yang sudah diregistrasikan atau digunakan oleh arsitektur artikel. Nama komponen di bawah adalah nama implementasi, sedangkan nama `type` adalah nilai block yang dipakai konten dan dipetakan oleh `ArticleBlockRenderer.astro`.

| Kelompok | Komponen yang tersedia | Fungsi |
|---|---|---|
| Pengantar | `ArticleIntroPanel`, `AltArticleIntroPanel` | Pembuka artikel dan pengantar topik |
| Section editorial | `ArticleSectionRenderer`, `ArticleContentSection`, `ArticleDefinitionSection`, `ArticleFactsSection`, `ArticleProcessSection`, `ArticleRequirementsSection`, `ArticleRiskSection`, `ArticleFaqSection` | Dispatcher Section dan enam Section khusus dengan satu H2; Section generik juga mendukung nested elements serta subsection H3 |
| Element renderer | `ArticleElementRenderer` | Merender tabel, checklist, kutipan, notice, proses, timeline, risiko, FAQ, glosarium, dan fakta tanpa section/H2 baru |
| Definisi | `ArticleDefinitionBlock`, `AltArticleDefinitionBlock`, `CerryArticleDefinition`, `GumArticleDefinition`, `AlfaArticleDefinition`, `MintArticleDefinition`, `SlateArticleDefinition`, `VoidArticleDefinition`, `NovaArticleDefinition`, `LumaArticleDefinition`, `PikoArticleDefinition`, `TeraArticleDefinition`, `OrixArticleDefinition`, `VeraArticleDefinition` | Menjelaskan definisi istilah atau konsep utama |
| Fakta | `ArticleKeyFacts`, `AltArticleKeyFacts`, `CerryArticleKeyFacts`, `GumArticleKeyFacts`, `AlfaArticleKeyFacts`, `MintArticleKeyFacts`, `NovaArticleKeyFacts`, `LumaArticleKeyFacts`, `PikoArticleKeyFacts` | Menyajikan ringkasan fakta atau poin penting |
| Tabel | `ArticleComparisonTable`, `AltArticleComparisonTable` | Menyajikan data tabular atau perbandingan |
| Proses | `ArticleProcessSteps`, `AltArticleProcessSteps` | Menjelaskan tahapan atau prosedur secara berurutan |
| Timeline | `ArticleTimeline`, `AltArticleTimeline` | Menampilkan urutan tahapan berdasarkan alur atau waktu |
| Checklist | `ArticleRequirementsChecklist`, `AltArticleRequirementsChecklist` | Merangkum persyaratan atau dokumen yang perlu dipenuhi |
| Risiko | `ArticleRiskGrid`, `AltArticleRiskGrid` | Mengelompokkan potensi bahaya atau risiko |
| Pemberitahuan | `ArticleLegalNotice`, `AltArticleLegalNotice` | Menampilkan catatan regulasi, batasan, atau perhatian penting |
| FAQ | `ArticleFaqAccordion`, `AltArticleFaqAccordion` | Menyajikan pertanyaan dan jawaban umum |
| Glosarium | `ArticleGlossary`, `AltArticleGlossary` | Menjelaskan istilah pendukung dalam artikel |
| Kutipan/callout | `ArticleQuoteCallout`, `AltArticleQuoteCallout` | Menonjolkan kutipan atau pesan penting |
| Pelatihan terkait | `ArticleRelatedTraining`, `AltArticleRelatedTraining` | Menghubungkan artikel dengan pelatihan yang relevan |
| CTA pelatihan | `ArticleTrainingCta`, `AltArticleTrainingCta` | Mengarahkan pembaca ke tindakan atau informasi pelatihan |

### Renderer dan kontrak data

Alur render artikel saat ini:

`ArticleBlockRenderer` → `ArticleSectionRenderer` → salah satu Section (generik/khusus) → `ArticleElementRenderer` bila memerlukan Element.

- `ArticleBlockRenderer` tetap menangani registry block tingkat artikel dan mempertahankan pemetaan block lama.
- `ArticleSectionRenderer` menjadi dispatcher untuk Section generik dan enam Section khusus: Definition, Facts, Process, Requirements, Risk, serta FAQ.
- `ArticleContentSection` menghasilkan satu elemen `<section>` dengan satu H2. Di dalamnya dapat dirender paragraf, Element, serta subsection H3.
- `ArticleElementRenderer` merender Element tanpa membuat elemen `<section>` atau H2 baru. Heading item menggunakan H3 saat Element berada langsung di dalam Section dan H4 saat Element berada di dalam subsection H3.
- ID Element bersifat opsional; jika diisi, formatnya slug dan harus unik terhadap ID block serta Element lain dalam artikel.
- `article-block-contract.ts` memvalidasi tipe Section, isi paragraf, subsection, dan bentuk data Element sebelum konten diterima.

Tipe Element yang didukung pada tahap ini: `table`, `checklist`, `quote`, `notice`, `timeline`, `process`, `risk`, `faq`, `glossary`, dan `facts`.

### Catatan membaca inventaris

1. Komponen dengan awalan `Alt` merupakan varian implementasi, bukan otomatis jenis konten yang berbeda. Perbedaan markup, props, CSS, dan hasil tampilannya masih perlu diaudit sebelum varian digabung.
2. Varian definisi dan fakta (Cerry, Gum, Alfa, Mint, Slate, Void, Nova, Luma, Piko, Tera, Orix, dan Vera) dicatat sebagai komponen yang tersedia. Inventaris ini tidak menyatakan seluruh varian memiliki fungsi atau kualitas yang identik.
3. `ArticleContentSection` adalah section editorial generik. Komponen fakta seperti `ArticleKeyFacts` adalah panel ringkasan/fakta dan tidak boleh dianggap sebagai pengganti section editorial.
4. Daftar ini merupakan inventaris komponen artikel yang diketahui dari registry artikel, bukan daftar seluruh komponen situs. Komponen khusus layanan dan pelatihan berada di luar inventaris ini.
5. Komponen section lama seperti tabel, checklist, timeline, FAQ, dan glosarium masih dirender sebagai block tingkat artikel dan dapat menghasilkan `<section>`/H2 sendiri. Untuk penggunaan nested, gunakan tipe Element melalui `ArticleElementRenderer`, bukan komponen block lama secara langsung.

## Komponen yang ditambahkan pada tahap pertama

`ArticleContentSection.astro` menjadi section editorial generik. Kontrak datanya:

- `type: article-content-section`
- `id`: ID block unik
- `title`: teks H2 wajib
- `paragraphs`: satu atau lebih paragraf pengantar section
- `elements`: opsional; daftar Element pendukung yang dirender tanpa `<section>` atau H2 tambahan\n- `subsections`: opsional; setiap item memiliki `title` (H3), serta minimal satu paragraf atau satu Element

Komponen ini menghasilkan satu `<section id="...">`, tepat satu H2, dan H3 hanya untuk subsections. Element dirender oleh `ArticleElementRenderer` dan tidak membuat section/H2 baru. Kontrak Element memvalidasi tipe, tabel, daftar item, kutipan, dan pemberitahuan.

## Matriks keputusan komponen

| Kelompok | Komponen/type | Keputusan |
|---|---|---|
| Pembuka | `article-intro`, `alt-article-intro` | Keep; khusus pembuka |
| Section editorial | `article-content-section` | Keep; Section generik dengan nested Element dan subsection |
| Section khusus | `article-definition-section`, `article-facts-section`, `article-process-section`, `article-requirements-section`, `article-risk-section`, `article-faq-section` | Add; gunakan untuk konten baru sesuai semantik masing-masing |
| Definition | `*-article-definition` | Keep sementara; audit visual dan props sebelum merge |
| Fakta | `*-article-facts` | Keep sebagai facts panel, bukan pengganti section editorial |
| Tabel | `article-table`, `alt-article-table`; nested `table` | Pertahankan block lama; gunakan nested Element untuk isi di dalam Section |
| Proses/timeline | `article-process`, `article-timeline` dan alt; nested `process`, `timeline` | Pertahankan block lama; nested Element tersedia untuk Section |
| Checklist/risiko | `article-checklist`, `article-risk` dan alt; nested `checklist`, `risk` | Pertahankan block lama; nested Element tersedia untuk Section |
| Notice/quote | `article-notice`, `article-quote` dan alt; nested `notice`, `quote` | Pertahankan block lama; nested Element tersedia untuk Section |
| FAQ/glossary | `article-faq`, `article-glossary` dan alt; nested `faq`, `glossary` | Pertahankan block lama; nested Element tersedia untuk Section |
| Relasi/CTA | `article-related-training`, `article-training-cta` dan alt | Keep; elemen konversi/relasi |

## Aturan heading

- Satu section = satu H2.
- Tidak boleh ada lebih dari satu H2 dalam satu section component.
- Section generik harus memiliki paragraf setelah H2 sebelum H3 pertama.
- H3 harus memiliki isi yang relevan; H4 hanya dipakai bila ada sub-subtopik yang memang diperlukan.
- Elemen pendukung tidak boleh menaikkan heading secara otomatis menjadi H2.
- Intro artikel harus menjadi paragraf pembuka setelah H1. Jika intro memakai H2, heading tersebut harus diperlakukan sebagai section pertama dan tidak boleh menciptakan hierarki yang melompat.

## Tahapan pengerjaan

1. Selesai: dokumentasikan kondisi, keputusan arsitektur, dan inventaris komponen.
2. Selesai: pisahkan `ArticleSectionRenderer` dan `ArticleElementRenderer`.
3. Selesai tahap awal: tambahkan kontrak nested Element untuk 10 tipe dan validasi bentuk datanya.
4. Selesai: migrasikan tabel pada artikel `calon-ahli-k3-umum` menjadi Element di dalam Section tanpa mengubah isi informasinya.
5. Selesai: migrasikan tabel tahapan kualifikasi pada artikel `calon-ahli-k3-listrik` menjadi Element di dalam Section; seluruh kolom, baris, dan catatan kewenangan dipertahankan.
6. Selesai: audit 14 varian definisi dan 9 varian fakta dari markup, props, serta CSS; varian yang berbeda dipertahankan sebagai legacy visual.
7. Selesai: bangun enam Section khusus (Definition, Facts, Process, Requirements, Risk, FAQ), daftarkan pada kedua dispatcher, dan validasi kontrak datanya.
8. Selesai: migrasikan satu artikel sampel (`calon-ahli-k3-listrik`) ke keenam Section khusus tanpa mengubah isi item, serta mempertahankan ID block.
9. Selesai: tambahkan tes kontrak, registry, struktur root Section/H2, ID, dan penggunaan keenam tipe pada artikel sampel.
10. Verifikasi akhir: jalankan CI lengkap, termasuk build, rendered HTML, dan smoke test; hasil CI terbaru menjadi penentu status selesai.

## Batasan

Audit menyeluruh dalam tahap ini mencakup seluruh varian definisi dan fakta yang terdaftar. Varian legacy dari kelompok komponen lain belum menjadi target audit visual pada tahap ini. Keputusan merge/hapus komponen kelompok lain tetap harus didasarkan pada pemeriksaan markup, props, CSS, penggunaan aktual, dan hasil render. Perubahan bersifat aditif agar tidak memutus artikel yang sudah ada.


## Implementasi Section khusus

Audit markup dan CSS pada varian definisi dan fakta menunjukkan bahwa variasi visual memang nyata (panel terang/gelap, split layout, rail, grid, daftar bernomor, dan kartu). Karena itu, varian lama dipertahankan untuk konten yang masih menggunakannya; tidak ada penghapusan atau pemaksaan satu gaya visual.

Untuk konten baru, Section khusus menggunakan kontrak semantik yang konsisten:
- `article-definition-section`: definisi dengan lead dan paragraf penjelas.
- `article-facts-section`: fakta ringkas, dirender sebagai Element `facts`.
- `article-process-section`: urutan proses, dirender sebagai Element `process`.
- `article-requirements-section`: persyaratan, dirender sebagai Element `checklist`.
- `article-risk-section`: risiko, dirender sebagai Element `risk`.
- `article-faq-section`: tanya jawab, dirender sebagai Element `faq`.

Setiap Section khusus memiliki satu root `<section id>` dan satu H2. Item headings yang dihasilkan Element renderer tetap H3, dan Section tidak menggandakan markup Element lama. Section khusus didaftarkan di `ArticleSectionRenderer`; `ArticleBlockRenderer` hanya mendelegasikan tipe Section tersebut.

### Keputusan audit varian

- Definisi: komponen Base/Alt/Cerry/Gum/Alfa/Mint/Slate/Void/Nova/Luma/Piko/Tera/Orix/Vera memiliki variasi markup/CSS yang cukup berbeda; semua dipertahankan sebagai varian legacy.
- Fakta: Base/Alt/Cerry/Gum/Alfa/Mint/Nova/Luma/Piko menampilkan layout berbeda; semua dipertahankan sebagai varian legacy.
- Alias `*-article-section` yang sudah ada tetap dipertahankan sebagai alias facts-panel untuk backward compatibility. Jangan gunakan alias ini untuk Section khusus baru.
- Komponen legacy Process/Requirements/Risk/FAQ juga tetap didukung oleh registry. Tipe Section khusus baru menjadi pola yang disarankan untuk konten baru.

Status tahap: enam Section khusus telah dibuat dan didaftarkan; migrasi artikel sampel dan verifikasi rendered HTML masih menjadi bagian dari pengujian sebelum menandai tahap ini selesai.


### Audit visual: ringkasan hasil

Audit dilakukan pada seluruh komponen definisi dan fakta yang terdaftar di `ArticleBlockRenderer`, bukan hanya pada nama file:
- 14 definisi: Base, Alt, Cerry, Gum, Alfa, Mint, Slate, Void, Nova, Luma, Piko, Tera, Orix, dan Vera.
- 9 fakta: Base, Alt, Cerry, Gum, Alfa, Mint, Nova, Luma, dan Piko.

Variasi yang ditemukan meliputi panel terang/gelap, panel dua kolom, rail vertikal, badge, grid kartu, daftar bernomor, tabel baris, kolom nilai-detail, serta penekanan lead. Karena variasi ini berpengaruh pada komposisi visual, semua komponen lama dipertahankan dan tidak digabung secara paksa. Section khusus yang baru adalah kontrak semantik untuk konten baru, bukan pengganti otomatis semua gaya lama.

### Artikel uji migrasi enam Section

Artikel `calon-ahli-k3-listrik` menjadi sampel migrasi. Lima blok lama definisi, fakta, persyaratan, proses, risiko, dan FAQ dialihkan ke tipe Section khusus yang sesuai. Isi judul, uraian, item, jawaban, serta ID dipertahankan. Section tabel tetap menggunakan `article-content-section` dengan nested Element `table`.

Artikel `calon-ahli-k3-umum` tetap menjadi contoh kompatibilitas untuk Section generik dan Element tabel. Tidak semua artikel lama dimigrasikan sekaligus; komponen lama tetap tersedia agar migrasi berikutnya bisa dilakukan terukur.
