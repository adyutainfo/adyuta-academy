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
