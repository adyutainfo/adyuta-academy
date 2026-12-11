# Inventaris Konten Sumber — Pusattraining

**Tanggal audit:** 2026-12-11  
**Sumber:** `betracom/pusattraining`, branch `main`  
**Target:** adyutainfo/adyuta-academy  \n**Entitas target:** PT. Adyuta Buana Mandiri  \n**Kebijakan:** materi master pelatihan diaudit untuk penyajian ulang; jadwal/batch historis lintas tahun tidak dimigrasikan.

## 1. Hitungan file konten

Hitungan dilakukan dari Git tree repository sumber, hanya file Markdown di bawah `src/content/`. Angka ini adalah jumlah file, bukan jumlah record yang sudah dipastikan layak dipublikasikan.

| Collection | Lokasi | File Markdown |
|---|---|---:|
| Trainings | `src/content/trainings/` | 133 |
| Schedules | `src/content/schedules/` | 116 |
| Pages | `src/content/pages/` | 20 |
| Articles | `src/content/articles/` | 16 |
| Services | `src/content/services/` | 2 |
| **Total** | | **287** |

Selain collection tersebut, repository memiliki direktori kategori di bawah pages, aset/media, komponen, block renderer, route, dan scripts. Jadwal tersebar dalam subfolder tahun dan program.

## 2. Struktur aplikasi sumber yang diperiksa

- Schema: `src/content.config.ts`.
- Konten: `src/content/{pages,trainings,schedules,articles,services}/`.
- Komponen: 56 file Astro di bawah `src/components/` pada tree yang diperiksa.
- Route: beranda, katalog, detail program, kategori, pencarian, artikel, layanan, kontak, tentang, indeks jadwal, arsip bulanan, dan detail batch.
- Scripts: discovery jadwal, generator frontmatter, URL, sitemap, redirect, serta test terkait.
- Konfigurasi: Astro, Tailwind CSS v4, TypeScript, sitemap.

## 3. Kontrak dan hubungan data

### Trainings
- Master program memiliki identitas numerik dan ULID, `trainingSlug`, slug URL, judul, deskripsi, kategori, dan tanggal editorial.
- Satu master program dapat memiliki banyak jadwal.
- Detail program menggunakan blok konten terstruktur; informasi operasional yang tidak tersedia tidak boleh dibuat-buat.

### Schedules
- Setiap record adalah batch pelaksanaan yang berbeda dari master program.
- Relasi utama memakai `trainingSlug`; identitas schedule menggunakan `scheduleId`.
- Data mencakup tanggal mulai/akhir, label tanggal, timezone, status, registrasi, metode pelaksanaan, venue, completion, dan distribusi situs.
- Jadwal lampau harus diperlakukan sebagai arsip, bukan jadwal mendatang.
- Jangan membuat jadwal baru dari nama file atau dugaan.

### Pages dan categories
- Collection pages mencakup halaman institusional dan landing kategori.
- Kategori merupakan taksonomi/landing page; satu program dapat terhubung ke kategori melalui ID kategori.
- URL detail program tidak harus bersarang di bawah URL kategori.

### Articles dan services
- Artikel editorial dipisahkan dari brosur/halaman penawaran.
- Layanan non-pelatihan dipisahkan dari katalog master program.

## 4. Hal yang belum diverifikasi

- Status publikasi/draft dan kelayakan tayang setiap record.
- Kebenaran dan kemutakhiran seluruh tanggal, lokasi, harga, persyaratan, dan klaim operasional.
- Validitas setiap relasi schedule-training, relasi kategori, dan referensi lintas situs pada seluruh file.
- Kepemilikan serta lisensi setiap aset gambar.
- Pemetaan URL lama ke URL target dan kebutuhan redirect.
- Kesesuaian setiap program dengan identitas dan cakupan bisnis Adyuta Academy.

## 5. Keputusan migrasi

1. Jangan menyalin seluruh 287 file secara otomatis.
2. Pertahankan struktur collection dan relasi sebagai dasar, lalu adaptasikan schema secara sadar ke target.
3. Audit materi secara bertahap, mulai dari master training dan kategori yang diprioritaskan.
4. Pertahankan kelengkapan dan hierarki penyajian master training seperti Pusattraining, tetapi tulis ulang identitas dan promosi agar sesuai PT. Adyuta Buana Mandiri. Jangan memindahkan harga/tanggal/status historis sebagai penawaran aktif.
5. Jangan migrasikan schedule lama; buat record jadwal hanya dari batch Adyuta baru yang dikonfirmasi.
6. Pertahankan artikel sebagai editorial dan layanan sebagai entitas terpisah.
7. Catat slug lama dan URL sumber sebelum menentukan route/redirect baru.

## 6. Kesimpulan

Repository sumber menyediakan bahan konten yang cukup besar: 133 master training dan 116 schedule Markdown, ditambah halaman, artikel, serta layanan. Pekerjaan berikutnya adalah audit per record dan pemetaan relasi, bukan langsung mengimpor semua file. Sampai proses itu selesai, halaman katalog dan jadwal pada target tetap menggunakan empty state.

## 7. Pemeriksaan sampel frontmatter dan konten

Sampel yang dibaca langsung dari file sumber:

- `trainings/ahli-k3-umum.md`
- `trainings/operator-forklift.md`
- `pages/categories/ahli-k3.md`
- `pages/home.md`
- `articles/pelatihan-ahli-k3-listrik.md`
- `services/perpanjang-lisensi-k3.md`
- satu schedule Ahli K3 Umum pada Desember 2026.

Temuan penting:

1. Master training memuat copy editorial, hero, CTA, trust items, dan blocks. Beberapa field operasional seperti `price` dan `duration` bersifat opsional; jangan menganggap tersedia atau masih berlaku untuk target.
2. Konten training dapat mengandung nama BETRACOM, staf tertentu, WhatsApp, lokasi praktik, klaim PJK3, harga, dan detail penyelenggaraan. Semua itu adalah informasi spesifik sumber dan tidak boleh otomatis dipindahkan ke Adyuta Academy.
3. Relasi `trainingId` opsional pada training dan `trainingSlug` pada schedule memiliki fungsi berbeda. Schedule merujuk master melalui slug yang stabil.
4. Record schedule contoh memakai `publisherId: pusattrainingk3` dan `sites.main.enabled: true`. Nilai publisher/distribusi harus ditinjau ulang untuk target, bukan diganti massal tanpa keputusan.
5. Schedule contoh tanggal 1–14 Desember 2026 menggunakan status `scheduled`; karena tanggal audit adalah 11 Desember 2026, status tersebut perlu direkonsiliasi terhadap tanggal dan sumber sebelum dipakai. Jangan menyalin status operasional tanpa validasi.
6. Artikel contoh secara eksplisit membedakan informasi jadwal historis dari pendaftaran aktif. Pola editorial ini harus dipertahankan saat migrasi.
7. Halaman kategori menggunakan `id` yang menjadi referensi `categoryIds` pada master training. Relasi kategori harus dimigrasikan berdasarkan ID, bukan kecocokan label.
8. Service memiliki hero, section, dan CTA sendiri. Link CTA dan data kontak di dalamnya tetap perlu diverifikasi.

## 8. Aturan transformasi untuk Adyuta Academy

- Jangan mengganti string BETRACOM/Pusattraining secara otomatis menjadi Adyuta Academy; lakukan penulisan ulang yang sesuai fakta entitas target.
- Jangan memindahkan nomor WhatsApp, nama staf, email, alamat, lokasi, legalitas, harga, atau janji layanan dari sumber ke target tanpa persetujuan dan verifikasi.
- Simpan atribusi dan asal-usul data dalam catatan migrasi agar sumber fakta dapat ditelusuri.
- Pisahkan materi pelatihan yang bersifat umum dari materi promosi milik penyelenggara asal.
- Untuk setiap training, validasi nama resmi, definisi, ruang lingkup, persyaratan, dan skema sertifikasi terhadap sumber yang relevan.
- Untuk setiap schedule, verifikasi publisher, tanggal, status, lokasi/metode, CTA, dan kelayakan distribusi ke situs target.
- Jadikan data kosong sebagai empty state; jangan mengisi field wajib dengan data contoh yang tampak nyata.
