# Kandidat Tambahan Schema.org

## Tujuan

Dokumen ini mencatat hasil diskusi mengenai pengayaan JSON-LD Adyuta Academy. Data editorial tetap berasal dari frontmatter/content collection, sedangkan kode Astro membentuk JSON-LD dari data tersebut.

## Schema yang sudah berjalan

- `Organization` untuk identitas PT. Adyuta Buana Mandiri dan Adyuta Academy.
- `WebPage` untuk halaman umum.
- `BreadcrumbList` untuk navigasi halaman.
- `Course` untuk detail pelatihan.
- `CourseInstance` untuk jadwal pelatihan.
- `Event` dan `ItemList` untuk jadwal yang tampil di beranda dan halaman detail pelatihan.
- `FAQPage` dari blok `training-faq`.
- `HowTo` pendaftaran dari blok `cara-mendaftar`.
- `Service` untuk halaman layanan.
- `FAQPage` dan `HowTo` pada halaman beranda, katalog pelatihan, dan katalog layanan.

## Kandidat prioritas

### 1. DigitalDocument untuk PDF pelatihan

Setiap halaman pelatihan dapat memiliki PDF profil satu halaman. Schema yang sesuai adalah `DigitalDocument`, dengan data seperti:

- `name`
- `description`
- `url`
- `contentUrl`
- `encodingFormat: application/pdf`
- `publisher`
- hubungan ke `Course` melalui `subjectOf`

PDF bukan `Article`, `Product`, atau `Event`. Schema ini membantu menjelaskan dokumen yang dapat diunduh, tetapi tidak menjamin rich result PDF di Google.

### 2. Pengayaan Course

Data frontmatter pelatihan dapat dipetakan secara selektif ke:

- `coursePrerequisites` dari blok persyaratan peserta.
- `syllabusSections` dari blok materi pelatihan.
- `audience` dari blok sasaran peserta.
- `educationalLevel` jika jenjangnya benar-benar tersedia.
- `educationalCredentialAwarded` atau `occupationalCredentialAwarded` jika jenis sertifikat/lisensi dan penerimanya telah diverifikasi untuk program tersebut.

### 3. EducationalOccupationalProgram

Schema ini dapat dipertimbangkan untuk program yang jelas memiliki jalur kompetensi atau kredensial okupasional. Jangan menerapkannya otomatis ke semua pelatihan tanpa data tentang persyaratan, hasil, dan jalur kompetensinya.

### 4. Offer

`Offer` hanya digunakan jika nominal biaya, mata uang, ketersediaan, dan status pendaftaran tersedia serta dapat dipertanggungjawabkan. Daftar fasilitas atau komponen biaya tidak menggantikan `Offer`.

## Data konten yang telah dibahas

### Fasilitas peserta

Daftar fasilitas yang disampaikan:

1. Sertifikat Kementerian Ketenagakerjaan R.I.
2. Lisensi Kementerian Ketenagakerjaan R.I.
3. Soft file modul.
4. Instruktur profesional.
5. Sertifikat internal.
6. Surat keterangan sudah mengikuti pembinaan.
7. Souvenir.

Data ini sebaiknya menjadi blok konten `Fasilitas Peserta`. Jangan otomatis menjadikannya `Offer`.

### Persyaratan peserta

Daftar persyaratan yang disampaikan:

1. Pas foto 4x6.
2. KTP.
3. Ijazah asli berwarna, minimal SMP.
4. Surat keterangan bekerja atau surat tugas dari perusahaan.
5. Pakta integritas dari penyelenggara.
6. Surat keterangan sehat.
7. Smartphone.

Data ini dapat menjadi blok konten `Persyaratan Peserta` dan, setelah validasi per program, dipetakan ke `Course.coursePrerequisites`.

### Materi Operator Forklift Kelas II

Materi yang disampaikan dalam versi penawaran:

1. Undang-Undang No. 1 Tahun 1970.
2. Permennaker No. 8 Tahun 2020.
3. Kebijakan K3.
4. Dasar-dasar K3.
5. Pengetahuan dasar forklift.
6. Pengetahuan tenaga penggerak dan hidrolik.
7. Safety devices dan APD.
8. Sebab-sebab kecelakaan.
9. Memperkirakan berat beban.
10. Pengoperasian aman.
11. Perawatan dan pemeriksaan aman.

Data ini cocok menjadi blok `Materi Pelatihan` dan dapat dipetakan ke `Course.syllabusSections`. Rujukan regulasi harus diverifikasi sebelum dipublikasikan sebagai klaim faktual.

### Komponen biaya yang termasuk

Versi penawaran menyebutkan bahwa biaya meliputi:

1. Sertifikat dan Lisensi (SIO) Digital Kemnaker RI.
2. Honor pembicara, pelaksana, dan penguji.
3. E-Module, Zoom Meeting, dan Quiz.
4. E-Certificate.
5. E-Surat Keterangan Lulus.
6. Kaos praktik.
7. Ujian sertifikasi dan praktik.

Data ini sebaiknya menjadi blok konten `Biaya sudah termasuk`. Jika nominal biaya tersedia, daftar tersebut dapat diringkas dalam `Offer.description`; nominal, mata uang, dan ketersediaan tetap harus berasal dari data bisnis yang terverifikasi.

## HowTo pendaftaran

`HowTo` yang digunakan pada detail pelatihan adalah cara mendaftar program tertentu, bukan materi kurikulum. Langkahnya dibuat spesifik menggunakan nama pelatihan:

1. Pilih program pelatihan.
2. Periksa jadwal pelatihan.
3. Hubungi Adyuta Academy.
4. Konfirmasi persyaratan pendaftaran.

Langkah tersebut ditampilkan melalui komponen `ocla-objective-path` dan schema `HowTo` dibentuk dari blok frontmatter yang sama.

## Catatan validasi schema

- `performer` pada `Event` bukan organisasi penyelenggara. Organisasi ditempatkan pada `organizer`; `performer` hanya diisi jika instruktur atau pengajar disebutkan secara valid.
- `offers`, `aggregateRating`, `image`, dan `performer` yang ditandai validator sebagai opsional tidak perlu dipaksakan jika datanya tidak tersedia.
- `image` pada `Event` dapat memakai gambar utama master pelatihan jika gambar tersebut benar-benar tersedia.
- Alamat JSON-LD harus berupa teks bersih tanpa simbol tampilan seperti `↗`; simbol tersebut hanya untuk tautan Google Maps pada UI.
- Teks promosi dan data schema harus tetap konsisten dengan informasi yang terlihat pada halaman.

## Urutan implementasi yang disarankan

1. Tambahkan `DigitalDocument` untuk PDF pelatihan.
2. Tambahkan blok fasilitas dan persyaratan ke frontmatter berdasarkan cakupan program yang benar-benar berlaku.
3. Petakan materi ke `syllabusSections`.
4. Tambahkan `Offer` hanya setelah harga dan ketersediaan dipastikan.
5. Pertimbangkan `EducationalOccupationalProgram` hanya untuk program yang memenuhi makna schema tersebut.
