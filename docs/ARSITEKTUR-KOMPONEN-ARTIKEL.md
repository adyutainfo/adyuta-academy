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

## Komponen yang ditambahkan pada tahap pertama

`ArticleContentSection.astro` menjadi section editorial generik. Kontrak datanya:

- `type: article-content-section`
- `id`: ID block unik
- `title`: teks H2 wajib
- `paragraphs`: satu atau lebih paragraf pengantar section
- `subsections`: opsional; setiap item memiliki `title` (H3) dan `paragraphs` (paragraf di bawah H3)

Komponen ini menghasilkan satu `<section id="...">`, tepat satu H2, dan H3 hanya untuk subsections. Implementasi tahap pertama sengaja tidak mencoba merender semua elemen kompleks bersarang; tabel/checklist/callout tetap dapat memakai block khusus sampai kontrak nested elements ditetapkan.

## Matriks keputusan komponen

| Kelompok | Komponen/type | Keputusan |
|---|---|---|
| Pembuka | `article-intro`, `alt-article-intro` | Keep; khusus pembuka |
| Section editorial | `article-content-section` | Add; section generik baru |
| Definition | `*-article-definition` | Keep sementara; audit visual dan props sebelum merge |
| Fakta | `*-article-facts` | Keep sebagai facts panel, bukan pengganti section editorial |
| Tabel | `article-table`, `alt-article-table` | Keep sebagai elemen/block tabel |
| Proses/timeline | `article-process`, `article-timeline` dan alt | Keep; evaluasi menjadi elemen di dalam section |
| Checklist/risiko | `article-checklist`, `article-risk` dan alt | Keep; elemen pendukung |
| Notice/quote | `article-notice`, `article-quote` dan alt | Keep; elemen pendukung |
| FAQ/glossary | `article-faq`, `article-glossary` dan alt | Keep; section khusus atau elemen sesuai markup aktual |
| Relasi/CTA | `article-related-training`, `article-training-cta` dan alt | Keep; elemen konversi/relasi |

## Aturan heading

- Satu section = satu H2.
- Tidak boleh ada lebih dari satu H2 dalam satu section component.
- Section generik harus memiliki paragraf setelah H2 sebelum H3 pertama.
- H3 harus memiliki isi yang relevan; H4 hanya dipakai bila ada sub-subtopik yang memang diperlukan.
- Elemen pendukung tidak boleh menaikkan heading secara otomatis menjadi H2.
- Intro artikel harus menjadi paragraf pembuka setelah H1. Jika intro memakai H2, heading tersebut harus diperlakukan sebagai section pertama dan tidak boleh menciptakan hierarki yang melompat.

## Tahapan pengerjaan

1. Selesai: dokumentasikan kondisi, keputusan arsitektur, dan matriks awal.
2. Selesai: tambahkan `ArticleContentSection` serta type dan validasi dasarnya.
3. Berikutnya: migrasikan artikel contoh ke section generik tanpa mengubah isi substansial.
4. Berikutnya: audit semua komponen varian untuk menentukan mana yang benar-benar berbeda secara visual/fungsional.
5. Berikutnya: pindahkan elemen pendukung menjadi nested elements di dalam section setelah kontrak data dan tes disiapkan.
6. Berikutnya: tambahkan tes heading hierarchy dan paragraph placement pada hasil HTML.

## Batasan

Dokumen ini tidak menyatakan semua komponen lama telah selesai diaudit satu per satu. Keputusan merge/hapus varian harus didasarkan pada pemeriksaan markup, props, CSS, penggunaan aktual, dan hasil render. Perubahan tahap pertama bersifat aditif agar tidak memutus artikel yang sudah ada.
