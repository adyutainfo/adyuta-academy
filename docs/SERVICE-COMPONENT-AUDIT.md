# Audit kontrak konten layanan

Tanggal audit: 2026-12-13

## Temuan repository

- Koleksi `services` telah didefinisikan di `src/content.config.ts` menggunakan loader `src/content/services/**/*.md`.
- Frontmatter layanan mewajibkan `type: service`, `id`, `ulid`, `serviceSlug`, `slug`, `title`, `description`, `pubDate`, `updatedDate`, dan `draft`.
- Frontmatter menyediakan `hero` sebagai record terbuka, `sections` sebagai array record, dan `blocks` sebagai array record terbuka.
- Renderer artikel berada di `src/components/article/ArticleBlockRenderer.astro`. Renderer memilih komponen berdasarkan `blocks[].type`; setiap block konten artikel menggunakan `id` untuk identitas section.
- Contoh pemanggilan komponen yang benar ada di `src/content/articles/calon-ahli-k3-umum.md`, misalnya `article-intro`, `article-table`, dan `article-section`.

## Kontrak block artikel yang dapat dipakai ulang

Registry renderer saat audit menyediakan antara lain:

| Tipe block | Komponen | Data utama |
|---|---|---|
| `article-intro` | Intro panel | `title`, `paragraphs[]`, opsional `eyebrow` |
| `base-article-definition` | Definition | `title`, `description` atau `text`, opsional `paragraphs[]` |
| `article-facts` | Key facts | `title`, `items[]` berisi `label/value/detail` |
| `article-checklist` | Requirements checklist | `title`, `description`, `items[]` berisi `title/description` |
| `article-process` | Process steps | `title`, `description`, `items[]` berisi `title/description` |
| `article-notice` | Legal notice | `title`, `text` atau `description` |
| `article-faq` | FAQ accordion | `title`, `items[]` berisi `question/answer` |
| `article-quote` | Quote callout | `quote` atau `text`, opsional `attribution` |
| `article-table` | Comparison table | `title`, `description`, `table.columns/rows` |

Nama tipe di atas harus dipakai persis seperti registry. Jangan mengasumsikan nama komponen Astro sama dengan nilai `type`.

## Keputusan implementasi

1. Gunakan koleksi `services` yang sudah ada; tidak perlu menambah koleksi baru atau mengubah schema hanya untuk dua halaman prioritas.
2. Gunakan `blocks` pada frontmatter sebagai sumber konten visual, mengikuti pola artikel yang sudah berjalan.
3. Gunakan ulang komponen artikel yang sesuai konteks layanan: intro, definition, facts, checklist, process, notice, FAQ, dan quote.
4. Jangan gunakan `article-training-cta` untuk layanan karena komponen tersebut secara khusus mengarahkan pengguna ke katalog pelatihan. CTA layanan akan menjadi komponen layanan tersendiri dan memakai nomor WhatsApp dari `src/lib/organization.ts`.
5. Jangan membuat variasi komponen baru sebelum kebutuhan desain/kontrak benar-benar terbukti.
6. `sections` tetap kompatibel untuk kebutuhan berikutnya, tetapi implementasi awal akan memusatkan konten halaman pada `blocks` agar satu pola pemanggilan dapat dipelihara.
7. Isi layanan harus membedakan konsultasi/pendampingan administrasi dari kewenangan penerbitan SKP atau SIO. Tidak boleh ada janji pasti terbit, jalan pintas, atau dokumen pendukung fiktif.

## Batas validasi konten saat ini

Schema koleksi `services` masih memakai record terbuka untuk `blocks`; ia belum memvalidasi tipe block per layanan seperti schema pelatihan. Karena itu, implementasi renderer harus menolak tipe yang tidak dikenal secara eksplisit dan test/build perlu memeriksa halaman layanan yang dirender.

## Tahapan commit

- Audit kontrak komponen dan dokumentasi keputusan.
- Tambah konten layanan perpanjangan SKP Ahli K3.
- Tambah konten layanan perpanjangan SIO Operator.
- Implementasi renderer, CTA, route dinamis, dan indeks layanan.
- QA, perbaikan, dan pembaruan progress log.
