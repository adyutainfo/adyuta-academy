# Manifest Katalog Pelatihan Tahunan

## Sumber data

Setiap edisi katalog memiliki satu manifest JSON di `src/data/training-catalogs/<tahun>.json`. Manifest adalah sumber data utama untuk urutan dan identitas program, judul yang tampil di daftar isi, nama PDF sampul, PDF daftar isi, serta PDF individual.

Jangan membuat daftar slug/judul atau daftar nama PDF kedua secara manual di halaman daftar isi maupun script generator.

## Struktur manifest

- `year`: tahun edisi dan nama folder PDF.
- `title`: judul edisi katalog.
- `cover`: nama file PDF sampul di `public/downloads/pelatihan/<tahun>/`.
- `toc`: nama file PDF daftar isi pada folder yang sama.
- `programs`: daftar program sesuai urutan katalog. Setiap entri memiliki `order`, `slug`, `title`, dan `pdf`.

Nama file PDF disimpan eksplisit karena nama file historis dapat memiliki alias yang tidak sama dengan slug halaman (contohnya Rescuer). Urutan array dan nilai `order` harus sama serta berurutan mulai dari 1.

## Menambahkan edisi baru

1. Salin manifest edisi sebelumnya ke file tahun baru.
2. Ubah `year`, `title`, `cover`, dan `toc`.
3. Sesuaikan daftar program, urutan, judul, dan nama PDF. Program dapat ditambah, dihapus, atau diurutkan ulang untuk edisi baru tanpa mengubah manifest lama.
4. Letakkan PDF sampul, daftar isi, dan seluruh PDF individual di `public/downloads/pelatihan/<tahun>/`.
5. Buat route cetak untuk tahun tersebut dengan mengambil data melalui `getTrainingCatalog(<tahun>)`.
6. Jalankan generator: `node scripts/generate-training-catalog.mjs [output-path] <tahun>`.
7. Jalankan `npm test`, `npm run check`, dan generator katalog. Generator akan gagal lebih awal jika manifest tidak valid, file sumber hilang, atau PDF sumber bukan satu halaman A4.
8. Periksa ringkasan generator: jumlah halaman harus sama dengan jumlah program + 2 dan jumlah tautan daftar isi harus sama dengan jumlah program.

## Validasi otomatis

Test kontrak memeriksa keunikan slug/nama file, urutan, pasangan judul dan slug, serta keberadaan file PDF edisi yang terdaftar. Generator memvalidasi kembali file sumber dan metadata PDF sebelum menggabungkannya. PDF katalog gabungan adalah artefak internal yang dihasilkan lokal; bukan file yang wajib disimpan atau di-deploy.
