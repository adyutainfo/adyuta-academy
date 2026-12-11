# Audit Padanan Sumber untuk 22 Program Resmi Adyuta

**Status:** audit awal padanan nama/berkas; belum merupakan persetujuan migrasi isi.  
**Referensi:** repository Pusattraining pada branch `main`, diperiksa 11 Desember 2026.

Dokumen ini memisahkan tiga hal: program yang disetujui Adyuta, berkas yang tampak berhubungan pada repository referensi, dan keputusan apakah isi berkas tersebut aman dijadikan bahan penyusunan. Nama yang mirip tidak otomatis membuktikan kesetaraan ruang lingkup atau kurikulum.

| Program resmi Adyuta | Kandidat berkas sumber | Status padanan awal |
|---|---|---|
| Calon Ahli K3 Listrik | `ahli-k3-listrik.md` | Kandidat kuat; perlu audit isi dan penyesuaian nomenklatur |
| Calon Ahli K3 Umum | `ahli-k3-umum.md` | Kandidat kuat; perlu audit isi dan penyesuaian nomenklatur |
| Operator Boiler Kelas I | `operator-boiler-tingkat-1.md` | Kandidat kuat; verifikasi istilah kelas/tingkat |
| Operator Boiler Kelas II | `operator-boiler-tingkat-2.md` | Kandidat kuat; verifikasi istilah kelas/tingkat |
| Operator Penggerak Mula I | Belum ditemukan padanan yang dapat dipastikan | Jangan samakan otomatis dengan operator genset |
| Operator Penggerak Mula II | Belum ditemukan padanan yang dapat dipastikan | Jangan samakan otomatis dengan operator genset |
| Operator PTP I | `operator-mesin-produksi-perkakas-kelas-1.md` | Kandidat belum terverifikasi; pastikan PTP dan ruang lingkup program identik |
| Operator PTP II | `operator-mesin-produksi-perkakas-kelas-2.md` | Kandidat belum terverifikasi; pastikan PTP dan ruang lingkup program identik |
| Petugas Damkar Kelas A | `damkar-kelas-a.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas B | `damkar-kelas-b.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas C | `damkar-kelas-c.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas D | `damkar-kelas-d.md` | Kandidat kuat; audit isi |
| Petugas K3 Penyelamat Ruang Terbatas (Rescuer) | `training-petugas-penyelamat-ruang-terbatas.md` | Kandidat kuat; audit isi dan klaim sertifikasi |
| Supervisi Perancah | `supervisi-k3-perancah.md` | Kandidat kuat; audit isi dan nomenklatur |
| Teknisi K3 Deteksi Gas Ruang Terbatas | Belum ditemukan padanan langsung | Jangan anggap materi CSE umum setara dengan kompetensi deteksi gas |
| Teknisi K3 Listrik | `teknisi-k3-listrik.md` | Kandidat kuat; audit isi |
| Teknisi K3 Ruang Terbatas (CSE) | `training-k3-bahaya-confined-space.md` | Kandidat belum terverifikasi; periksa apakah benar program teknisi/CSE |
| Teknisi Perancah | `teknisi-k3-perancah.md` | Kandidat kuat; audit isi dan nomenklatur |
| TKBT I | Belum ditemukan berkas tingkat I yang cocok | Jangan turunkan atau menyalin isi TKBT II sebagai TKBT I |
| TKBT II | `training-tkbt-2.md` | Kandidat kuat; audit isi |
| TKPK I | `training-tkpk-1.md` | Kandidat kuat; audit isi |
| TKPK II | `training-tkpk-2.md` | Kandidat kuat; audit isi |

## Temuan awal

- 22 program resmi telah memiliki satu identitas katalog Adyuta masing-masing.
- 18 program memiliki kandidat berkas sumber untuk diperiksa lebih lanjut; sebagian masih memerlukan verifikasi kesetaraan nama/ruang lingkup.
- 4 program belum memiliki kandidat berkas sumber langsung pada audit awal: Operator Penggerak Mula I/II, Teknisi K3 Deteksi Gas Ruang Terbatas, dan TKBT I. Kandidat Operator PTP I/II serta Teknisi K3 Ruang Terbatas (CSE) masih perlu verifikasi kesetaraan. Catatan ini sengaja konservatif; bukan pernyataan bahwa materi tersebut tidak ada di luar berkas yang diperiksa.
- Berkas sumber memuat blok `training-detail-intro`, `training-summary`, `training-cta`, `training-schedule-list`, `training-content-section`, dan `training-faq`. Renderer Adyuta harus diuji terhadap seluruh struktur tersebut.
- Schedule/batch sumber tidak menjadi data jadwal Adyuta. Blok jadwal dalam master sumber harus ditinjau dan ditulis ulang agar tidak menampilkan batch atau CTA penyelenggara lama.

## Aturan tahap migrasi berikutnya

1. Baca frontmatter dan seluruh body setiap kandidat, bukan hanya judul.
2. Inventaris semua properti dan subtipe block, termasuk tabel, daftar, notice, FAQ, kompetensi, persyaratan, serta materi.
3. Pisahkan materi teknis dari promosi, harga, kontak, jadwal, lokasi, instruktur, dan klaim penyelenggara sumber.
4. Verifikasi terminologi dan klaim regulasi/sertifikasi dari sumber resmi yang relevan sebelum menyusun ulang.
5. Tulis ulang untuk PT. Adyuta Buana Mandiri; jangan menyalin identitas atau kalimat promosi sumber.
6. Jangan mengisi materi yang tidak memiliki dasar. Tandai kebutuhan verifikasi dan pertahankan status persiapan pada katalog.
7. Setelah konten Adyuta selesai, jalankan check, build, dan review visual tiap jenis block.

## Batasan

Audit ini hanya memeriksa keberadaan dan identitas awal berkas kandidat pada repository referensi. Audit ini belum membuktikan akurasi teknis, kepatuhan regulasi terkini, kesetaraan kurikulum, kelayakan sertifikasi, atau persetujuan penggunaan materi.


## Audit isi kandidat pertama: Ahli K3 Listrik

Berkas `ahli-k3-listrik.md` diperiksa penuh pada 11 Desember 2026. Temuan struktur:

- Memiliki keenam jenis block inti: `training-detail-intro`, `training-summary`, `training-content-section`, `training-faq`, `training-schedule-list`, dan `training-cta`.
- Isi membahas pengantar dan perbedaan pelatihan/sertifikat/penunjukan, ringkasan, urgensi, kompetensi, materi, sasaran peserta, persyaratan, regulasi, FAQ, jadwal, dan CTA.
- Block intro dan CTA pada sumber tidak memiliki `id`; seluruh block Adyuta yang menghasilkan section kini diberi ID string eksplisit.
- Ringkasan sumber memuat klaim durasi sekitar 120 JP dan persyaratan D3/S1 plus pengalaman dua tahun. Angka/syarat tersebut tidak dipindahkan menjadi ketentuan Adyuta karena belum diverifikasi sebagai syarat resmi program dan angkatan Adyuta.
- Klaim metode, jadwal, biaya, batch, dan promosi penyelenggara sumber tidak dipindahkan.
- Materi Adyuta disusun ulang dengan uraian teknis yang bersifat pengantar, tanpa menyatakan bahwa peserta otomatis memperoleh penunjukan atau kewenangan pemeriksaan/pengujian.

### Catatan verifikasi regulasi

Rujukan utama yang diperiksa:
- Permenaker Nomor 12 Tahun 2015 tentang K3 Listrik di Tempat Kerja; JDIH Kemnaker mencantumkan ruang lingkup pembinaan, pengawasan, pemeriksaan dan pengujian instalasi/perlengkapan/peralatan listrik.
- Permenaker Nomor 33 Tahun 2015 mengubah Pasal 10 Permenaker 12/2015.
- Database Peraturan BPK mencatat sebagian ketentuan Permenaker 12/2015 dan 33/2015 dicabut oleh Permenaker Nomor 11 Tahun 2026, antara lain Pasal 1 angka 13 dan Pasal 10 ayat (1) pada Permenaker 12/2015. Materi tidak boleh mengutip kewenangan lama tanpa memeriksa ketentuan terbaru.
- Referensi lama KEP-75/MEN/2002/PUIL 2000 pada halaman sumber tidak digunakan sebagai acuan terkini; statusnya dicatat telah dicabut oleh Permenaker 12/2015 pada database BPK.

Sumber resmi:
- https://jdih.kemnaker.go.id/peraturan/detail/610/peraturan-menteri-nomor-12-tahun-2015
- https://jdih.kemnaker.go.id/peraturan/baca_digital/3070
- https://peraturan.bpk.go.id/Details/145984/permenaker-no-12-tahun-2015
- https://peraturan.bpk.go.id/Details/146032/permenaker-no-33-tahun-2015

Status: materi awal Adyuta sudah dibuat, tetapi silabus, persyaratan peserta, durasi, metode, evaluasi, sertifikasi, dan kelayakan penyelenggaraan masih memerlukan konfirmasi internal sebelum dinyatakan sebagai penawaran final.


## Audit inventaris komponen referensi dan implikasi renderer

Dokumen `docs/COMPONENT-BLOCK-INVENTORY.md` pada Pusattraining juga mencatat komponen reusable yang lebih luas, antara lain syllabus, requirement list, training facts, materi list, tabs, checklist, document list, glossary, source links, timeline, gallery, comparison table, dan FAQ. Daftar tersebut adalah inventaris komponen/pola antarmuka, bukan bukti bahwa semuanya merupakan tipe block frontmatter pada setiap master training.

Untuk detail training Adyuta, kontrak frontmatter yang ditemukan pada master sumber tetap menggunakan enam tipe block inti yang telah didukung. Konten section dapat memuat daftar materi/kompetensi melalui `items`; komponen khusus seperti tab, unduhan dokumen, galeri, atau tabel perbandingan hanya perlu ditambahkan bila audit isi program yang relevan menemukan kebutuhan nyata. Jangan menambahkan block kosong atau komponen dekoratif semata-mata untuk menyamai jumlah komponen referensi.


## Audit isi kandidat kedua: Ahli K3 Umum

Berkas contoh `docs/SAMPLE-CONTENT-TRAINING-AHLI-K3-UMUM.md` telah tersedia pada branch `main` dan diperiksa penuh pada 11 Desember 2026. Struktur sumber memuat keenam jenis block inti: intro, summary, content section, FAQ, schedule, dan CTA. Konten target disusun ulang pada `src/content/trainings/calon-ahli-k3-umum.md` dengan identitas dan slug whitelist Adyuta, bukan menyalin ID sumber.

### Penyaringan dan koreksi materi

- Informasi harga, kontak Tiara, metode blended, jumlah hari, batch, klaim PJK3, instruktur, dan janji layanan sumber tidak dipindahkan karena bukan fakta operasional Adyuta yang telah diverifikasi.
- Durasi 120 jam pelajaran tidak ditulis sebagai durasi penawaran angkatan Adyuta. JDIH Kemnaker mencatat KEP.239/MEN/2003 berstatus berlaku dan merangkum acuan materi dasar minimal 120 jam pelajaran; hal ini dijelaskan sebagai acuan regulasi, bukan konfirmasi jadwal atau durasi kelas Adyuta.
- Contoh sumber menyebut PER.02/MEN/1992 sebagai acuan penunjukan; rujukan ini dipertahankan dengan penjelasan bahwa persyaratan penunjukan tidak boleh otomatis dianggap sebagai persyaratan pendaftaran kelas.
- Contoh menyebut Permenaker 5 Tahun 2023; klaim tersebut tidak diadopsi. Rujukan P2K3 diperbarui ke Permenaker 13 Tahun 2025 yang berstatus berlaku dan mencabut PER.04/MEN/1987.
- Deskripsi, tujuan program, tujuan pembelajaran, sasaran, ruang lingkup materi, persyaratan, dasar hukum, FAQ, jadwal kosong, dan CTA disusun ulang untuk konteks Adyuta.
- Revisi 11 Desember 2026 merampingkan copy dan memisahkan tujuan program dari tujuan pembelajaran. Master kini memiliki 12 block section, masing-masing dengan ID eksplisit kebab-case, variant sesuai schema, dan satu heading H2 sesuai kontrak renderer.

### Sumber resmi yang diperiksa

- UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja — JDIH Kemnaker mencatat berlaku.
- Permenaker PER.02/MEN/1992 tentang Tata Cara Penunjukan, Kewajiban dan Wewenang Ahli K3 — JDIH Kemnaker mencatat berlaku.
- KEP.239/MEN/2003 tentang Pedoman Pelaksanaan Sertifikasi Kompetensi Calon Ahli K3 Umum — JDIH Kemnaker mencatat berlaku.
- PP Nomor 50 Tahun 2012 tentang Penerapan SMK3 — JDIH Kemnaker mencatat berlaku.
- Permenaker Nomor 13 Tahun 2025 tentang P2K3 — JDIH Kemnaker mencatat berlaku dan menyatakan pencabutan PER.04/MEN/1987.

Status: master konten Adyuta telah dibuat. Klaim operasional Adyuta (durasi angkatan, biaya, jadwal, metode, persyaratan administratif final, penyelenggaraan/sertifikasi) tetap harus dikonfirmasi sebelum halaman diperlakukan sebagai penawaran final.
