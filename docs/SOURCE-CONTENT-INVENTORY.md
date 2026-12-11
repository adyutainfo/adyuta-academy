# Inventaris Konten Sumber — Pusattraining

**Tanggal audit:** 2026-12-11  
**Sumber:** `betracom/pusattraining`, branch `main`  
**Target:** `adyutainfo/adyuta-academy`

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
4. Pisahkan data faktual dari copy presentasi; jangan memindahkan harga/tanggal/status historis sebagai penawaran aktif tanpa verifikasi.
5. Migrasikan jadwal setelah master training target tersedia dan relasi dapat divalidasi.
6. Pertahankan artikel sebagai editorial dan layanan sebagai entitas terpisah.
7. Catat slug lama dan URL sumber sebelum menentukan route/redirect baru.

## 6. Kesimpulan

Repository sumber menyediakan bahan konten yang cukup besar: 133 master training dan 116 schedule Markdown, ditambah halaman, artikel, serta layanan. Pekerjaan berikutnya adalah audit per record dan pemetaan relasi, bukan langsung mengimpor semua file. Sampai proses itu selesai, halaman katalog dan jadwal pada target tetap menggunakan empty state.
