# Keputusan Kebutuhan dan Arah Desain — Adyuta Academy

**Status:** baseline desain untuk implementasi awal  
**Tanggal:** 2026-12-11  
**Repository:** `adyutainfo/adyuta-academy`  
**Referensi arsitektur dan materi:** `betracom/pusattraining`

## 1. Tujuan produk

Adyuta Academy dibangun sebagai portal informasi dan katalog pelatihan profesional, dengan jalur utama:

1. Pengunjung mengenali bidang pelatihan yang relevan.
2. Menemukan program melalui katalog, kategori, atau pencarian.
3. Memahami ruang lingkup program pada halaman detail.
4. Memeriksa jadwal pelaksanaan yang benar-benar tersedia.
5. Menghubungi penyelenggara atau menuju kanal pendaftaran resmi.

Antarmuka harus terasa tepercaya, lugas, modern, dan berorientasi pada keputusan. Jangan mengorbankan keterbacaan demi dekorasi.

## 2. Prinsip informasi dan data

- Master program pelatihan dan jadwal/batch adalah entitas berbeda.
- Satu program dapat mempunyai banyak jadwal; setiap jadwal harus merujuk pada program yang valid.
- ID numerik, ULID, slug, training ID/slug, dan schedule ID tidak boleh dipertukarkan.
- Kategori adalah taksonomi/landing page, bukan salinan program.
- Artikel editorial dipisahkan dari brosur/halaman penawaran.
- Layanan perusahaan dipisahkan dari program pelatihan.
- Informasi yang belum tersedia tidak ditampilkan sebagai fakta. Hindari harga, durasi, persyaratan, sertifikasi, tanggal, lokasi, logo mitra, testimoni, statistik, dan klaim yang tidak memiliki sumber.
- Data historis jadwal tidak boleh disajikan seolah-olah jadwal mendatang.
- Identitas resmi pengelola adalah PT. Adyuta Buana Mandiri; kontak wajib diambil dari profil bersama pada src/lib/organization.ts.
- Pusattraining adalah referensi wajib untuk kelengkapan dan hierarki penyajian master pelatihan, bukan sumber identitas atau data operasional Adyuta.
- Jangan memigrasikan jadwal/batch historis lintas tahun Pusattraining sebagai jadwal Adyuta. Jadwal target hanya berasal dari informasi batch Adyuta yang baru dan terverifikasi.

## 2A. Cakupan katalog master pelatihan

Katalog target dibatasi tepat pada 22 program yang ditetapkan dalam [FRONTEND-REDESIGN-TRACKER.md](./FRONTEND-REDESIGN-TRACKER.md#cakupan-katalog-resmi-adyuta-academy) dan [ORGANIZATION-AND-CONTENT-POLICY.md](./ORGANIZATION-AND-CONTENT-POLICY.md). Jangan menambahkan program lain dari repository Pusattraining. Pusattraining hanya menjadi benchmark kelengkapan dan struktur penyajian informasi. Visualisasi frontend Adyuta harus berbeda dan dibangun mandiri.

## 3. Peta halaman rilis awal

| Halaman | Route kanonis | Tujuan |
|---|---|---|
| Beranda | `/` | Memperkenalkan portal dan mengarahkan ke pencarian/katalog |
| Katalog pelatihan | `/pelatihan/` | Menelusuri semua program |
| Detail pelatihan | `/pelatihan/<slug>/` | Memahami satu program dan jadwal terkait |
| Kategori | `/pelatihan/<category-slug>/` | Menjelajahi rumpun/topik pelatihan |
| Indeks jadwal | `/jadwal/` | Melihat jadwal yang relevan dan arsip |
| Detail jadwal | `/jadwal/<slug>/` | Memeriksa satu batch secara spesifik |
| Artikel | `/artikel/` dan `/artikel/<slug>/` | Konten editorial dan edukasi |
| Layanan | `/layanan/` dan `/layanan/<slug>/` | Informasi jasa yang bukan pelatihan |
| Tentang | `/tentang-kami/` | Informasi institusi |
| Kontak | `/kontak/` | Kanal komunikasi resmi |

Kategori dan master training memakai namespace route bersama `/pelatihan/<slug>/`, dibedakan melalui `pageType` pada pages dan collection trainings. Karena itu slug kategori dan training wajib unik lintas kedua collection. Route final harus diperiksa terhadap inventaris URL legacy sebelum rilis. Struktur di atas adalah baseline baru, bukan izin untuk menghapus atau mengalihkan URL lama tanpa pemetaan.

## 4. Navigasi dan prioritas UX

- Navigasi utama: Pelatihan, Jadwal, Artikel, Layanan, Tentang, Kontak.
- Aksi utama selalu membantu pengunjung menemukan program atau menghubungi penyelenggara.
- Search ditempatkan sebagai kontrol yang terlihat, bukan tersembunyi di footer.
- Katalog menyediakan pencarian teks dan filter kategori bila data kategori tersedia.
- Kartu program menampilkan informasi pembeda yang bersumber dari data; jangan menampilkan label kosong.
- Detail program wajib mengikuti kelengkapan dan pola penyajian training Pusattraining: pengantar, ringkasan, tujuan, sasaran/persyaratan, kurikulum, informasi pendukung/FAQ, serta blok relevan lainnya. Jangan menyederhanakan menjadi judul dan satu paragraf.
- Informasi yang tidak tersedia atau tidak terverifikasi untuk Adyuta tidak boleh ditampilkan sebagai fakta. CTA dan kontak harus menggunakan kanal resmi Adyuta. Jadwal terkait hanya ditampilkan jika batch Adyuta telah dikonfirmasi.
- Jadwal menampilkan status dan tanggal dari data schedule, bukan tanggal yang diturunkan dari nama file.
- Semua halaman menyediakan breadcrumb dan tautan internal yang masuk akal.
- Mobile-first: navigasi ringkas, target sentuh memadai, filter mudah digunakan, tabel tidak memaksa overflow halaman.

## 5. Arah visual Adyuta Academy

### Karakter

**Editorial industrial modern**: tegas, rapi, berwibawa, dengan aksen keselamatan yang terukur. Visual tidak meniru layout, komposisi hero, atau komponen milik repository referensi.

### Palet awal

| Token | Nilai | Peran |
|---|---|---|
| Ink | `#14232D` | Teks utama, header/area gelap |
| Deep | `#203743` | Permukaan gelap sekunder |
| Safety orange | `#E66A32` | CTA dan aksen utama |
| Warm paper | `#F5F3ED` | Latar halaman |
| White | `#FFFFFF` | Kartu dan bidang baca |
| Muted | `#66757C` | Teks sekunder |
| Line | `#DCE1DE` | Border dan pemisah |
| Success | `#267653` | Status positif dengan label teks |

Warna status tidak boleh menjadi satu-satunya pembeda; sertakan label tekstual. Kontras teks dan kontrol harus diperiksa pada QA.

### Tipografi dan layout

- Gunakan sans-serif modern yang mudah dibaca; gunakan satu keluarga utama dan bobot terbatas.
- Judul besar dan editorial, body text nyaman untuk bacaan panjang.
- Container konten dibatasi agar baris teks tidak terlalu lebar.
- Gunakan grid responsif dan ruang putih yang konsisten.
- Kartu memiliki border halus, radius moderat, dan hover/focus yang jelas; hindari shadow berat.
- Gunakan foto hanya jika aset legal dan relevan tersedia. Jangan memakai gambar stok generik seolah-olah dokumentasi kegiatan Adyuta.
- Ikon menggunakan satu sistem konsisten; jangan mencampur emoji sebagai ikon antarmuka.

## 6. Responsiveness dan aksesibilitas

- Breakpoint mobile, tablet, desktop ditetapkan dari kebutuhan konten, bukan hanya ukuran perangkat populer.
- HTML semantik: header, nav, main, section, article, aside, footer.
- Satu H1 yang jelas pada setiap halaman.
- Semua kontrol dapat dioperasikan dengan keyboard dan memiliki focus-visible.
- Form memiliki label, petunjuk, dan pesan error yang dapat dibaca teknologi bantu.
- Link dan tombol memiliki nama aksesibel yang bermakna.
- Hormati `prefers-reduced-motion`; animasi dekoratif tidak boleh menghambat.
- Target kontras minimum WCAG AA untuk teks normal.
- Hindari elemen interaktif yang hanya bekerja melalui hover.

## 7. Baseline teknis

- Astro + TypeScript + Tailwind CSS v4, static-first.
- Komponen native Astro/HTML; tidak menambah framework client-side tanpa kebutuhan interaksi yang terbukti.
- Content Collections dengan schema eksplisit dan validasi relasi.
- URL menggunakan trailing slash secara konsisten.
- Sitemap, canonical, metadata sosial, dan structured data ditambahkan sesuai data faktual.
- Deployment adapter/domain belum dipilih; jangan mengunci konfigurasi hosting sebelum ada informasi resmi.
- Build dan type-check wajib dijalankan dari lingkungan Node/npm sebelum menyatakan scaffold siap.

## 8. Di luar lingkup sementara

- Checkout, pembayaran, LMS, akun peserta, dashboard admin, dan autentikasi.
- Form pendaftaran yang menyimpan data pribadi tanpa backend dan kebijakan privasi.
- Klaim sertifikasi/akreditasi atau afiliasi yang belum didukung dokumen.
- Integrasi API jadwal eksternal sebelum kontrak dan sumbernya dipastikan.
- Redirect massal sebelum audit URL lama selesai.

## 9. Risiko dan pekerjaan yang masih harus ditutup

1. Inventaris dan audit materi sumber per file belum selesai.
2. Pemetaan URL legacy dan strategi redirect perlu verifikasi terhadap domain serta sitemap aktual.
3. Logo/aset visual dan domain produksi Adyuta masih perlu dikonfirmasi; identitas perusahaan dan kanal kontak telah ditetapkan dalam kebijakan organisasi.
4. Kontrak final untuk layanan, kategori, dan halaman institusional perlu diselaraskan dengan data yang benar-benar akan dimigrasikan.
5. Belum ada build/test target karena scaffold belum dibuat.

## 10. Kriteria keputusan

Keputusan desain ini cukup untuk memulai fondasi dan komponen dasar. Keputusan yang bergantung pada data organisasi, aset, URL legacy, atau deployment tetap terbuka dan harus ditutup sebelum rilis produksi.

## 6A. Kontrak section dan component

Aturan struktur frontend: **1 section = 1 component section = tepat 1 H2**.

- Setiap component section merender satu elemen `<section>` dengan satu `<h2>` sebagai judul utama.
- ID section berasal dari `id` string pada block frontmatter dan dipetakan langsung ke atribut HTML `id`.
- Elemen anak (card, badge, daftar, accordion item, icon, dan sejenisnya) merupakan bagian dari component section, bukan section/H2 baru kecuali memang merepresentasikan topik mandiri.
- Satu component section boleh memiliki beberapa variasi presentasi, misalnya `default`, `cards`, `numbered`, `accordion`, dan `two-column`. Variasi hanya mengubah layout/presentasi; struktur semantik, satu H2, dan ID section tetap sama.
- Jika diperlukan lebih dari satu H2 untuk topik-topik mandiri, masing-masing harus menjadi section/component terpisah dengan ID unik.

Kontrak ini berlaku untuk seluruh jenis block yang menghasilkan `<section>` dan wajib dipenuhi oleh renderer serta data frontmatter.


## 6B. Status audit implementasi kontrak section

Audit statis awal pada `TrainingBlockRenderer.astro` menunjukkan enam cabang block normal masing-masing menghasilkan satu `<section>` dan satu `<h2>`. Namun, ini belum membuktikan HTML akhir karena belum tersedia fixture/test render.

Celah implementasi yang wajib ditutup:
- fallback saat daftar block kosong tidak boleh menghasilkan section tanpa ID dari data;
- schema dan validator harus memeriksa struktur block serta judul H2 efektif;
- variant harus menjadi properti data yang eksplisit dan divalidasi per jenis block;
- fixture render harus menguji tepat satu section, tepat satu H2, ID yang sesuai, serta tidak adanya section/H2 tambahan dari component anak.

Status audit: **parsial — struktur statis enam cabang normal sesuai, tetapi kontrak belum final**.


## 6C. Matriks variant eksplisit untuk block training

Setiap block training wajib memiliki field `variant` yang eksplisit. Variant hanya mengendalikan presentasi; tidak boleh mengubah ID section atau jumlah H2.

| Block | Variant yang sah |
|---|---|
| training-detail-intro | notice |
| training-summary | cards |
| training-content-section | default, cards, numbered, two-column |
| training-faq | accordion |
| training-schedule-list | cards |
| training-cta | banner |

Schema Astro dan validator harus menolak variant yang tidak dikenal atau tidak sesuai type. Heading intro berasal dari `noticeTitle`; heading lima block lain berasal dari `title`. Keduanya wajib berisi teks non-kosong.

Penambahan variant wajib memperbarui schema, validator, renderer, test, dan dokumen kontrak dalam satu perubahan terkoordinasi. Status implementasi awal: telah diterapkan untuk master Calon Ahli K3 Listrik; HTML fixture dan visual QA belum selesai.


## 6D. Verifikasi kontrak renderer dan schema variant

Implementasi kontrak section kini telah melewati pemeriksaan HTML hasil build pada halaman training yang tersedia.

- Keenam jenis block memakai schema discriminated union dengan variant yang eksplisit.
- Heading utama wajib berupa teks non-kosong: `noticeTitle` untuk intro dan `title` untuk block lainnya.
- Data item summary, content section, dan FAQ memiliki bentuk yang divalidasi.
- Setiap block merender satu section dengan satu H2; ID berasal dari frontmatter.
- Empty state tidak menambah section di luar block.
- Test HTML memverifikasi 11 section ID aktual, satu H2 per section, tidak ada nested section, dan class variant.

CI terakhir yang diverifikasi: commit `b40edb3d7a17c42956e81a41a4b2dd2c27be4d65`, run `48710895446`, sukses pada unit test, type-check, production build, rendered HTML test, dan smoke test.

Status: kontrak implementasi renderer siap digunakan untuk migrasi konten berikutnya. Visual QA responsif variant tetap bagian dari pekerjaan design system dan frontend.


## 5A. Prioritas visualisasi informasi modern

Arah visual Adyuta bukan sekadar tampilan corporate yang rapi. Produk ini harus mengutamakan **visualisasi informasi yang mutakhir, jelas, dan fungsional**. Karena konten training sengaja dijaga ringkas, kualitas pengalaman terutama dibangun melalui cara informasi diorganisasikan dan divisualisasikan.

Prioritas:
- Gunakan cards, grid, typographic hierarchy, whitespace, dan komposisi editorial untuk membuat informasi mudah dipindai.
- Pilih visual yang sesuai konteks: ikon konsisten, ilustrasi, foto relevan, diagram, timeline, atau visual data jika memang memperjelas materi.
- Gunakan komponen interaktif seperti accordion, filter, pencarian, dan anchor navigation secara terarah.
- Tambahkan micro-interaction/animasi seperlunya; hormati `prefers-reduced-motion` dan jangan mengorbankan performa.
- Pastikan seluruh visual tetap responsif, aksesibel, cepat, dan terbaca pada mobile, tablet, serta desktop.
- Setiap visual harus memiliki fungsi informasi atau navigasi; hindari dekorasi tanpa tujuan, grafik dari data rekaan, dan aset yang memberi kesan dokumentasi kegiatan Adyuta padahal bukan.

**Prinsip keputusan:** utamakan visualisasi yang membantu pengguna memahami, membandingkan, dan mengambil tindakan; bukan memperbanyak teks atau efek visual. Kualitas visual/responsif harus diperiksa pada browser/viewport nyata sebelum komponen dinyatakan selesai.
