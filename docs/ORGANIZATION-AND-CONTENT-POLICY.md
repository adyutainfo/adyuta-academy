# Kebijakan Identitas dan Penyajian Konten — Adyuta Academy

**Status:** aturan wajib proyek  
**Entitas pengelola:** PT. Adyuta Buana Mandiri  
**Referensi penyajian pelatihan:** Pusattraining (betracom/pusattraining)

## 0. Cakupan master pelatihan Adyuta

Katalog Adyuta Academy hanya mencakup 22 program berikut. Daftar ini adalah whitelist eksplisit, bukan daftar contoh:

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

- Jangan mengimpor atau menampilkan program lain yang ada di Pusattraining.
- Audit dan migrasi konten dilakukan hanya untuk 22 master ini.
- Nama program dipertahankan sebagaimana daftar resmi ini, kecuali ada koreksi tertulis dari pemilik proyek.
- Jumlah katalog yang diharapkan adalah tepat 22 master program; jadwal/batch bukan bagian dari hitungan master.

## Aturan desain pembeda

Pola penyajian informasi, hierarki, kelengkapan dan kedalaman konten mengikuti standar halaman training Pusattraining. Namun tampilan visual Adyuta harus dirancang mandiri: identitas visual, warna, tipografi, komposisi, layout, kartu, navigasi, ilustrasi/fotografi, dan detail interaksi tidak menyalin tampilan Pusattraining. Kesamaan yang diminta adalah kualitas dan pola penyajian data pelatihan, bukan kemiripan desain frontend.

## 1. Pemisahan entitas

Adyuta Academy adalah situs baru yang dikelola oleh PT. Adyuta Buana Mandiri. Adyuta bukan cabang, sub-brand, penerus, atau representasi BETRACOM/Pusattraining.

Informasi resmi Adyuta Academy:

| Field | Nilai |
|---|---|
| Nama badan usaha | PT. Adyuta Buana Mandiri |
| Email | adyutainfo@gmail.com |
| WhatsApp | +62 858-8358-3090 |
| Alamat | Griya Sambirata Permai 2 No. 3, Cibeber, Cilegon, Banten |
| Jam operasional | Senin–Jumat, 08.00–17.00 WIB |

Data tersebut menjadi satu-satunya sumber identitas dan kontak pada frontend. Implementasi menggunakan konstanta bersama di src/lib/organization.ts; jangan menduplikasi nomor, email, atau alamat sebagai string lepas di komponen.

## 2. Batas penggunaan repository Pusattraining

Pusattraining dipakai sebagai acuan wajib untuk:
- kelengkapan informasi yang disajikan pada halaman master pelatihan;
- urutan/hierarki informasi dan cara pengunjung memahami program;
- pola katalog, kartu pelatihan, detail program, kategori, blok konten, dan hubungan program dengan jadwal;
- pola pemisahan master pelatihan dan batch pelaksanaan.

Adyuta harus membangun implementasi dan identitas visual sendiri. Jangan menyalin nama badan usaha, logo, kontak, alamat, staf, klaim legalitas, harga, CTA, testimoni, foto dokumentasi, atau informasi operasional milik Pusattraining.

## 3. Materi lintas tahun dan jadwal

- Jangan memigrasikan arsip jadwal/batch lintas tahun dari Pusattraining sebagai jadwal Adyuta.
- Jangan menampilkan tanggal atau status lama sebagai jadwal aktif.
- Master pelatihan merupakan materi inti yang dapat diaudit dan disusun ulang untuk Adyuta.
- Jadwal Adyuta hanya dibuat dari informasi batch baru yang secara khusus diberikan atau diverifikasi untuk PT. Adyuta Buana Mandiri.
- Jika belum ada jadwal Adyuta yang valid, tampilkan empty state yang jelas. Jangan mengisi dengan jadwal contoh atau jadwal historis sumber.

## 4. Standar penyajian data pelatihan — wajib

Penyajian master pelatihan tidak boleh disederhanakan menjadi hanya judul dan satu paragraf. Jadikan halaman training Pusattraining sebagai benchmark kelengkapan dan kedalaman informasi.

Untuk setiap program, audit dan tampilkan bagian yang relevan serta didukung sumber, termasuk:
1. nama resmi program dan definisi/pengantar;
2. ringkasan atau informasi inti program;
3. tujuan dan kompetensi yang dituju;
4. sasaran peserta/persyaratan jika tersedia dan terverifikasi;
5. ruang lingkup, materi, atau silabus;
6. metode dan mekanisme pelaksanaan jika telah ditetapkan Adyuta;
7. informasi sertifikasi/lisensi hanya jika dasar dan kewenangannya dapat diverifikasi;
8. FAQ atau informasi pendukung bila tersedia;
9. jadwal Adyuta yang terkait, hanya jika batch baru valid;
10. CTA kontak/permintaan informasi yang menuju kanal resmi Adyuta.

Daftar tersebut adalah checklist audit, bukan izin untuk mengarang field yang tidak tersedia. Pertahankan jenis blok dan hierarki konten sumber yang relevan; petakan ke komponen Astro target secara eksplisit. Jangan membuang blok penting hanya karena renderer awal belum mendukungnya. Jika suatu informasi tidak dapat dibuktikan atau belum menjadi ketentuan Adyuta, jangan menyajikannya sebagai fakta.

## 5. Proses migrasi master pelatihan

Untuk setiap master:
1. baca seluruh frontmatter dan body/blocks sumber;
2. catat bagian konten dan jenis blok yang digunakan;
3. pisahkan pengetahuan umum tentang program dari promosi/operasional penyelenggara asal;
4. verifikasi istilah, definisi, tujuan, cakupan, prasyarat, dan klaim sertifikasi;
5. tulis ulang narasi agar sesuai PT. Adyuta Buana Mandiri tanpa mengubah fakta teknis;
6. ganti CTA dan kontak dengan kanal resmi Adyuta;
7. jangan membawa harga, jadwal, tanggal, lokasi, staf, legalitas, foto, atau klaim sumber;
8. uji halaman hasil migrasi dan bandingkan kelengkapan penyajiannya dengan halaman sumber.

## 6. Aturan penerimaan

Satu halaman pelatihan belum dianggap selesai hanya karena berhasil dirender. Halaman baru diterima jika:
- struktur informasi setara dengan standar penyajian Pusattraining untuk materi yang relevan;
- tidak ada identitas atau informasi operasional penyelenggara sumber yang tertinggal;
- tidak ada klaim tanpa sumber;
- CTA mengarah ke email/WhatsApp Adyuta;
- jadwal hanya berasal dari data Adyuta yang valid;
- layout responsif, aksesibel, dan konsisten dengan design system Adyuta.


## 7. Identitas section setiap block — ketentuan wajib

Adyuta menambahkan properti `id` bertipe **string** pada frontmatter setiap block yang dirender menjadi elemen `<section>`. Field ini belum tersedia pada frontmatter Pusattraining, sehingga wajib ditambahkan saat menyusun atau memigrasikan master ke skema Adyuta.

Nilai `id` dipetakan langsung ke atribut HTML section, misalnya:

```yaml
- type: training-content-section
  id: tujuan-pelatihan
  title: Tujuan Pelatihan
```

menjadi:

```html
<section id="tujuan-pelatihan" class="content-section">
```

Aturan yang harus diterapkan:
- Semua block section-generating (intro, summary, content section, FAQ, schedule list, CTA, dan jenis sejenis yang ditambahkan kelak) wajib memiliki `id` string non-kosong.
- Gunakan ID unik per halaman dengan format stabil `kebab-case`; jangan membuat ID secara otomatis dari judul.
- Renderer wajib meneruskan `block.id` ke atribut HTML `id`; class tetap mengikuti tipe block.
- Validator harus memeriksa tipe, nilai kosong, dan duplikasi ID dalam satu master.
- Jangan hard-code ID section di komponen renderer. Termasuk section jadwal, ID-nya harus datang dari frontmatter block.
- ID dipertahankan ketika judul atau isi block berubah agar deep link dan navigasi anchor tetap stabil.

Ketentuan ini merupakan ekstensi skema Adyuta, bukan perubahan yang harus dilakukan pada repository sumber Pusattraining.


Implementasi teknis ketentuan ID section berada pada `src/lib/training-block-contract.ts` (validasi) dan `src/components/TrainingBlockRenderer.astro` (pemetaan HTML). Setiap perubahan tipe block baru yang menghasilkan `<section>` wajib menambahkan validasi ID dan meneruskan ID tersebut dari frontmatter.
