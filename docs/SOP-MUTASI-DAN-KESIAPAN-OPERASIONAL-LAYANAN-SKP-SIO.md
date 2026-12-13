# SOP Mutasi dan Kesiapan Operasional Layanan SKP/SIO

- **Versi:** 1.0 — SOP operasional terkendali.
- **Tanggal pembaruan:** 13 Desember 2026.
- **Pemilik proses:** Adyuta Academy (ditetapkan pemilik usaha).
- **Konsultasi awal:** gratis, ditangani Rita pukul 09.00–17.00 WIB.
- **Status:** alur kerja dan kontrol minimum telah disusun. Adyuta telah menjalankan transaksi pengajuan SKP/SIO melalui TemanK3 dalam kegiatan sehari-hari; pemeriksaan akun/menu umum bukan lagi prasyarat. Kasus mutasi dan kategori khusus tetap mengikuti dasar regulasi, dokumen, kewenangan pemohon, serta SOP transaksi yang relevan. Kebijakan internal yang belum disahkan tetap ditandai terbuka.
- **Dokumen induk keputusan kategori dan harga:** `docs/MATRIKS-PRODUK-DAN-KERANGKA-TARIF-LAYANAN-SKP-SIO.md`.
- **Sumber tarif runtime website:** `src/data/service-manifest.ts` (single source of truth).

> Dokumen ini adalah standar kerja internal. Ia tidak menggantikan regulasi, SOP resmi TemanK3, keputusan pemilik usaha, maupun keputusan Kemnaker. Panduan portal yang lebih lama hanya menjadi referensi orientasi; setiap transaksi harus mengikuti tampilan dan instruksi resmi yang berlaku pada tanggal pengajuan.

## 1. Tujuan dan prinsip kontrol

SOP ini memisahkan perpanjangan rutin dari mutasi/pindah perusahaan, koreksi identitas, penggantian dokumen, kasus kedaluwarsa, dan gangguan data portal. Satu istilah pelanggan seperti “perpanjang SIO” atau “mutasi lisensi” tidak boleh langsung diterjemahkan menjadi satu jenis transaksi.

Prinsip wajib:
1. Identifikasi dokumen dan peristiwa administrasi sebelum memberi harga atau menyatakan bisa diproses.
2. Pihak pengaju formal mengikuti regulasi kategori. Adyuta berperan sebagai pendamping/PJK3 sesuai akses dan ruang lingkup yang berlaku; bukan otomatis pemohon formal.
3. Adyuta merupakan PJK3 Pembinaan dan memiliki SKP Pembinaan; kemampuan pengajuan melalui TemanK3 telah digunakan dalam kegiatan sehari-hari. Untuk setiap kasus, tetap periksa kategori, dokumen, kewenangan pemohon formal, dan instruksi transaksi yang relevan. Jangan menjadikan uji akun/menu umum sebagai gerbang berulang.
4. Jangan menganggap perpanjangan sama dengan mutasi, atau mutasi sama dengan koreksi identitas/penggantian dokumen.
5. Tidak ada pengajuan tanpa persetujuan tertulis pelanggan/perusahaan, dokumen minimum yang telah diperiksa, dan bukti kewenangan pemohon.
6. Jangan menjanjikan persetujuan, tanggal terbit, atau SLA instansi.
7. Jangan meminta, menerima, atau menyimpan kata sandi, OTP, PIN, atau mengambil alih akun personal pelanggan.
8. Tidak ada pungutan yang tidak resmi. Tarif standar yang sudah ditetapkan tidak boleh ditagih ulang untuk PNBP yang sama.

## 2. Klasifikasi jenis permintaan

| Kode | Jenis | Contoh | Perlakuan awal |
|---|---|---|---|
| REN | Perpanjangan rutin | Dokumen masih berlaku dan masuk tenggat perpanjangan | Cocokkan regulasi, tenggat, pemohon, dokumen, dan SOP kategori. |
| MUT | Pindah perusahaan/tempat kerja | Pemegang lisensi berpindah perusahaan | Gunakan jalur mutasi hanya jika dasar kategori mengaturnya; cek masa berlaku dan perusahaan baru. |
| COR | Koreksi identitas/data | Salah ejaan nama, tanggal lahir, data portal tidak cocok | Jangan ubah data sebelum bukti identitas dan kewenangan koreksi disetujui oleh pengelola sistem/instansi. |
| REP | Penggantian dokumen | Lisensi/SKP hilang, rusak, tidak terbaca | Prosedur penggantian harus diverifikasi ke penerbit/pengelola; bukan otomatis perpanjangan. |
| EXP | Dokumen kedaluwarsa | Masa berlaku sudah lewat | Jangan menjanjikan perpanjangan; tentukan apakah aturan mewajibkan permohonan baru atau jalur lain. |
| CAT | Salah kategori/kelas/nomenklatur | Nama alat, kelas, atau sertifikat tidak cocok | Hentikan penawaran sampai dokumen dan kualifikasi dipetakan ulang. |
| SYS | Masalah sistem | Data personel tidak ditemukan, akun/menu tidak muncul, unggah gagal | Simpan kode error dan bukti yang telah disamarkan; eskalasi melalui kanal resmi. |

## 3. Keputusan mutasi menurut kategori

### 3.1 Pesawat Angkat dan Pesawat Angkut (PAA)

Permenaker 8 Tahun 2020 Pasal 163 ayat (1) menyatakan SKP/kartu kewenangan/Lisensi K3 hanya berlaku selama personel bekerja di perusahaan yang mengajukan permohonan. Ayat (2) mengatur bahwa apabila Operator, Teknisi, Rigger, atau Ahli K3 Bidang PAA pindah tempat kerja sebelum masa berlaku berakhir, dokumen tersebut dapat diubah melalui permohonan dari perusahaan tempat personel bekerja.

**Keputusan operasional:**
- Mutasi PAA memiliki dasar regulasi yang eksplisit untuk kategori personel yang disebut Pasal 163 ayat (2).
- Pemohon formal pada ketentuan tersebut adalah perusahaan tempat personel bekerja (perusahaan baru), bukan Adyuta secara otomatis.
- Pasal 163 ayat (2) tidak merinci daftar dokumen mutasi maupun urutan menu portal. Jangan mengarang checklist dokumen atau langkah klik.
- Sebelum menerima kasus, verifikasi masa berlaku dokumen, jenis personel, perusahaan baru, surat/otorisasi perusahaan, dokumen yang diminta portal pada saat transaksi, dan menu/flow mutasi yang aktual.
- Perpanjangan rutin tetap dibedakan dari perubahan akibat pindah perusahaan.
- Halaman alat/jenis PAA yang berbeda tidak membuat jalur mutasi baru; klasifikasi mengikuti jenis personel dan ketentuan PAA yang relevan.

### 3.2 Operator Pesawat Uap

Permenaker 4 Tahun 2025 Pasal 12 ayat (1) mengaitkan keberlakuan lisensi dengan pekerjaan pada perusahaan yang mengajukan, dengan pengecualian pemakai perorangan untuk rumah tangga. Ayat (2) menyebut apabila Operator pindah tempat kerja sebelum lisensi berakhir, perubahan Lisensi K3 dapat dilakukan melalui permohonan dari tempat kerja baru sesuai Pasal 9 dan dengan melampirkan surat keterangan pindah kerja dari perusahaan sebelumnya.

**Keputusan operasional:**
- Mutasi Operator Pesawat Uap memiliki dasar regulasi eksplisit.
- Permohonan berasal dari tempat kerja baru; Adyuta hanya mendampingi sesuai peran dan akses yang sah.
- Dokumen mengikuti Pasal 9 dan surat keterangan pindah kerja dari perusahaan sebelumnya. Cocokkan kembali naskah Pasal 9 dan instruksi portal sebelum checklist pelanggan diterbitkan.
- Jangan menyamakan dokumen mutasi dengan dokumen perpanjangan Pasal 10.
- Jika lisensi sudah berakhir, jangan menggunakan jalur perubahan sebelum masa berlaku berakhir; minta verifikasi jalur permohonan baru/ketentuan lain.

### 3.3 PTP, Elevator/Eskalator, dan Teknisi Bejana Tekanan/Tangki Timbun

Regulasi bidang yang diperiksa mengaitkan lisensi dengan perusahaan yang mengajukan:
- PTP: Permenaker 38 Tahun 2016 Pasal 122.
- Elevator/Eskalator: Permenaker 6 Tahun 2017 Pasal 61.
- Teknisi Bejana Tekanan/Tangki Timbun: Permenaker 37 Tahun 2016 Pasal 63.

Ketentuan tersebut menunjukkan keterikatan lisensi dengan perusahaan pengaju, tetapi belum cukup untuk menyimpulkan prosedur perubahan/mutasi, pihak pengaju baru, daftar dokumen, atau menu portal.

**Keputusan operasional:** jangan menjual atau memproses mutasi untuk ketiga kelompok ini sebagai alur yang sudah pasti. Lakukan konsultasi awal, kumpulkan informasi non-sensitif, lalu minta konfirmasi tertulis/rujukan SOP resmi atau bukti alur portal aktual sebelum menerima penawaran mutasi.

### 3.4 SKP Ahli K3 Umum dan SKP spesialis

Belum ditetapkan satu prosedur mutasi generik yang berlaku untuk SKP Ahli K3 Umum dan seluruh SKP spesialis. SOP perpanjangan SKP Ahli K3 Umum tidak boleh otomatis dianggap sebagai SOP mutasi atau diterapkan ke seluruh bidang spesialis.

**Keputusan operasional:** klasifikasikan jenis SKP, surat penunjukan, kartu kewenangan, perusahaan asal/baru, dan status masa berlaku; lanjutkan hanya setelah SOP kategori dan kewenangan pemohon dipastikan.

### 3.5 Koreksi identitas, penggantian dokumen, dan kasus kedaluwarsa

Belum ditemukan satu prosedur generik yang dapat diterapkan untuk semua kategori. Penanganannya harus dirujuk kepada penerbit/pengelola sistem dan aturan kategori. Kasus kedaluwarsa harus diperiksa apakah dapat diperpanjang atau harus mengajukan permohonan baru. Dokumen hilang/rusak bukan otomatis kasus perpanjangan.

## 4. Alur layanan operasional

| Tahap | Aktivitas | Penanggung jawab | Bukti/hasil minimum |
|---:|---|---|---|
| 1. Intake | Terima pertanyaan dan informasi non-sensitif | Rita — konsultasi awal | Nomor kasus internal; kategori awal; tanggal kontak |
| 2. Triage | Klasifikasikan REN/MUT/COR/REP/EXP/CAT/SYS | Petugas kasus yang ditunjuk | Jenis transaksi dan daftar hal yang belum jelas |
| 3. Verifikasi | Periksa regulasi, SOP/flow TemanK3, pihak pengaju, dokumen, akses, dan biaya resmi | Pemeriksa regulasi/operasional yang ditunjuk | Catatan sumber, tanggal cek, hasil dan bukti portal yang disamarkan |
| 4. Keputusan cakupan | Tentukan dapat ditangani, perlu klarifikasi, atau ditolak/dirujuk | Penanggung jawab operasional | Keputusan tertulis internal |
| 5. Penawaran | Susun ruang lingkup, harga, biaya termasuk/tidak termasuk, estimasi kerja internal, dan syarat | Petugas penawaran/keuangan yang ditunjuk | Penawaran bernomor dan tanggal kedaluwarsa yang disetujui |
| 6. Persetujuan | Dapatkan persetujuan tertulis dari pelanggan dan/atau perusahaan yang berwenang | Pelanggan/perusahaan; dicatat petugas | Persetujuan, kuasa/otorisasi bila diperlukan |
| 7. Pengumpulan dokumen | Kirim checklist spesifik kategori melalui kanal aman yang disahkan | Petugas dokumen | Daftar dokumen diterima/tidak lengkap; persetujuan pemrosesan |
| 8. Pemeriksaan akhir | Cocokkan nama, identitas, kategori, kelas, masa berlaku, kompetensi, perusahaan, dan dokumen | Pemeriksa kedua bila tersedia | Checklist lulus; daftar revisi bila gagal |
| 9. Pengajuan | Petugas berwenang melakukan tindakan pada sistem resmi sesuai peran pemohon | Operator portal yang ditunjuk | Bukti submit, nomor registrasi, tanggal, status awal |
| 10. Monitoring | Periksa status dan tangani notifikasi/revisi | Petugas kasus | Log status dan pembaruan pelanggan |
| 11. Penyelesaian | Serahkan hasil resmi/keputusan dan jelaskan status | Petugas kasus | Bukti penyerahan dan konfirmasi penerimaan |
| 12. Penutupan | Tutup administrasi, arsipkan seperlunya, terapkan retensi/penghapusan | Pengelola data/administrasi | Checklist penutupan dan tanggal retensi |

**Larangan:** status internal “sudah diajukan” hanya boleh dipakai setelah bukti submit/nomor registrasi dari sistem resmi tersedia. “Selesai” hanya boleh dipakai setelah hasil resmi diterima dan disampaikan kepada pelanggan.

## 5. Status kasus yang disarankan

Gunakan status tunggal dan konsisten pada tracker internal:

1. `NEW` — kontak baru.
2. `TRIAGE` — klasifikasi permintaan.
3. `WAITING_CLARIFICATION` — menunggu informasi non-sensitif.
4. `REGULATORY_CHECK` — pemeriksaan aturan/SOP.
5. `NOT_ELIGIBLE` — tidak dapat ditangani; berikan alasan/rujukan.
6. `QUOTE_PENDING` — penawaran sedang disiapkan.
7. `WAITING_APPROVAL` — menunggu persetujuan penawaran/otorisasi.
8. `WAITING_DOCUMENTS` — dokumen belum lengkap.
9. `DOCUMENT_REVIEW` — pemeriksaan dokumen.
10. `READY_TO_SUBMIT` — seluruh prasyarat internal dan kewenangan pemohon lengkap.
11. `SUBMITTED` — bukti pengajuan resmi tersedia.
12. `REVISION_REQUIRED` — ada revisi/klarifikasi.
13. `WAITING_AUTHORITY` — menunggu proses instansi.
14. `COMPLETED` — hasil resmi diterima dan disampaikan.
15. `CANCELLED` — dibatalkan sesuai ketentuan yang disetujui.
16. `CLOSED` — arsip dan administrasi selesai.

Jangan mencatat NIK lengkap, nomor lisensi lengkap, scan dokumen, atau kredensial pada tracker status umum. Gunakan nomor kasus internal sebagai referensi.

## 6. Peran dan kewenangan

| Peran | Penetapan saat ini | Tanggung jawab minimum |
|---|---|---|
| Pemilik usaha/approver | Pemilik usaha Adyuta Academy | Menyetujui kebijakan, tarif, refund, SLA final, kanal, retensi, dan petugas berwenang |
| Konsultasi awal | Rita (ditetapkan) | Intake non-sensitif, konsultasi gratis pukul 09.00–17.00 WIB, meneruskan kasus |
| Pemeriksa regulasi/SOP | Mengikuti penugasan internal Adyuta yang telah disampaikan kepada pemilik usaha | Memvalidasi dasar kategori, SOP, pemohon, dokumen, dan bukti transaksi |
| Operator portal | Mengikuti penugasan internal Adyuta yang telah disampaikan kepada pemilik usaha | Menjalankan pengajuan resmi sesuai akun/hak akses dan kewenangan yang sah |
| Pengelola dokumen/data | Mengikuti penugasan internal Adyuta yang telah disampaikan kepada pemilik usaha | Mengelola dokumen, persetujuan, akses, retensi, dan penghapusan sesuai kebijakan Adyuta |
| Keuangan/administrasi | Mengikuti penugasan internal Adyuta yang telah disampaikan kepada pemilik usaha | Penawaran, invoice, rekonsiliasi pembayaran, pembatalan/refund sesuai kebijakan yang berlaku |
| Pemohon formal | Sesuai regulasi kategori | Pengusaha/Pengurus/Pemakai/perusahaan baru/personel sesuai ketentuan kategori |

Penugasan petugas tidak dibuka kembali sebagai pekerjaan penetapan. Nama dan pembagian tugas mengikuti informasi/penugasan internal yang telah disampaikan pemilik usaha; dokumen ini tidak mengarang atau mengubah nama petugas.

## 7. SLA internal — usulan untuk disetujui, belum berlaku

Hari kerja, kalender operasional, dan jam layanan di luar konsultasi belum ditetapkan. Karena itu angka berikut adalah **usulan target internal**, bukan janji kepada pelanggan:

| Aktivitas | Usulan target | Catatan |
|---|---:|---|
| Respons awal pada jam konsultasi | Maksimal 1 hari kerja | Rita; bukan jaminan konsultasi selesai pada hari yang sama |
| Klasifikasi awal setelah informasi minimum lengkap | Maksimal 2 hari kerja | Bisa lebih lama bila nomenklatur/dokumen belum jelas |
| Pemeriksaan checklist setelah dokumen lengkap | Maksimal 2 hari kerja | Hanya target kerja internal |
| Pemberitahuan status saat menunggu instansi | Setiap 3 hari kerja atau saat ada perubahan | Tidak mengendalikan kecepatan instansi |
| Eskalasi gangguan portal | Maksimal 1 hari kerja setelah diketahui | Ikuti kanal resmi yang tersedia |

Sebelum disetujui, jangan menampilkan target ini sebagai SLA publik. Waktu verifikasi, revisi, dan penerbitan oleh Kemnaker tidak dijanjikan oleh Adyuta.

## 8. Kanal dokumen dan perlindungan data

**Status:** rincian kanal aman, pemberitahuan privasi, masa retensi, dan prosedur penghapusan belum tercatat sebagai kebijakan final dalam dokumen ini. Ini merupakan pekerjaan tata kelola dokumen, bukan pemeriksaan akses TemanK3. Sampai kebijakan tertulis tersedia:
- Konsultasi awal hanya meminta data non-sensitif.
- Jangan meminta scan KTP, NIK lengkap, nomor lisensi lengkap, data kesehatan, atau dokumen personal melalui WhatsApp pribadi.
- Jangan meminta kata sandi, OTP, PIN, atau akses akun personel.
- Jangan menerima dokumen lengkap melalui kanal yang belum disetujui.
- Sebelum pengumpulan, sampaikan tujuan, kategori data, dasar/otorisasi pemrosesan, pihak yang dapat mengakses, penggunaan untuk pengajuan resmi, dan cara menghubungi Adyuta terkait data.
- Dapatkan persetujuan/otorisasi yang sesuai dari personel dan perusahaan yang berwenang.
- Batasi akses berdasarkan kebutuhan kerja; gunakan penyimpanan dengan kontrol akses dan audit; hindari tautan publik.
- Tetapkan masa simpan berdasarkan kebutuhan, kewajiban hukum, dan kebijakan pemilik usaha. Jangan mengarang periode retensi.
- Setelah tujuan dan kewajiban arsip terpenuhi, hapus atau anonimisasi sesuai prosedur yang disahkan.
- Jika terjadi salah kirim/akses tidak sah, hentikan distribusi, amankan bukti, laporkan segera kepada pemilik usaha, batasi akses, dan jalankan prosedur insiden yang disahkan.

## 9. Penawaran, pembayaran, dan refund

### Aturan yang sudah berlaku
- Konsultasi awal gratis.
- Tarif publik SKP Ahli K3 Umum Rp2.650.000/orang dan SIO Operator Rp2.250.000/orang tetap mengikuti manifest.
- Kedua tarif tersebut mencakup PNBP yang berlaku untuk proses standar; jangan menagih ulang komponen PNBP yang sama.
- Tarif internal kategori lain tidak otomatis menjadi tarif publik.
- Kasus mutasi, kedaluwarsa, koreksi data, dokumen hilang/rusak, dan ketidaksesuaian portal harus diperiksa dan diberi penawaran tertulis tersendiri.
- Tidak ada harga atau janji biaya untuk mutasi yang belum disetujui.

### Keputusan yang masih memerlukan persetujuan pemilik usaha
| Item | Status | Kontrol sampai disahkan |
|---|---|---|
| Uang muka/minimum pembayaran | Belum ditetapkan | Jangan menagih uang muka dengan persentase asumsi |
| Termin dan waktu pelunasan | Belum ditetapkan | Cantumkan hanya setelah disetujui dalam penawaran |
| Masa berlaku penawaran | Belum ditetapkan | Cantumkan tanggal berlaku yang disetujui per penawaran; jangan menganggap ada masa standar |
| Pembatalan sebelum pekerjaan dimulai | Belum ditetapkan | Jangan menjanjikan refund penuh/parsial tanpa kebijakan |
| Pembatalan setelah pekerjaan dimulai | Belum ditetapkan | Catat pekerjaan yang telah dilakukan; keputusan refund mengikuti persetujuan tertulis dan aturan yang berlaku |
| Gagal/tidak disetujui instansi | Belum ditetapkan | Jangan menjanjikan refund otomatis atau non-refundable otomatis |
| Pajak dan invoice | Perlu verifikasi status perpajakan | Jangan mengarang status/nominal pajak |
| Biaya eksternal/kurir/perjalanan | Berdasarkan biaya aktual dan persetujuan | Harus dirinci, disetujui sebelum dibebankan, dan disertai bukti |

## 10. Kontrol kualitas dan bukti pengajuan

Sebelum pengajuan:
- Cocokkan nama, tanggal lahir/identitas, jenis dokumen, kategori, kelas, kompetensi, perusahaan, dan masa berlaku.
- Cocokkan pihak yang memberi persetujuan/menjadi pemohon formal.
- Pastikan tidak ada dokumen kedaluwarsa, salah kategori, atau data saling bertentangan.
- Periksa instruksi portal pada tanggal transaksi.
- Lakukan pemeriksaan kedua untuk kasus mutasi, koreksi identitas, dan kasus kompleks bila personel tersedia.

Setelah pengajuan:
- Simpan nomor registrasi, waktu submit, nama kategori transaksi, dan bukti status.
- Samarkan data pribadi pada bukti yang dipakai untuk pelaporan internal.
- Catat notifikasi/revisi secara utuh tanpa menambahkan interpretasi yang tidak terkonfirmasi.
- Sampaikan perkembangan secara berkala sesuai SLA internal yang telah disahkan.
- Tutup kasus hanya setelah hasil resmi diterima dan diserahkan.

## 11. Checklist go-live Tahap 14

### A. Sudah dikerjakan dalam repository
- [x] Klasifikasi REN/MUT/COR/REP/EXP/CAT/SYS disusun.
- [x] Dasar mutasi PAA Pasal 163 Permenaker 8/2020 dipetakan.
- [x] Dasar perubahan lisensi Operator Pesawat Uap Pasal 12 Permenaker 4/2025 dipetakan.
- [x] Batas kategori PTP, Elevator/Eskalator, Bejana Tekanan, SKP Ahli K3, koreksi data, dokumen hilang/rusak, dan kedaluwarsa didokumentasikan.
- [x] Alur kasus, status tracker, peran minimum, kontrol dokumen, penawaran, dan QA disusun.
- [x] Status yang belum disahkan tidak ditulis sebagai kebijakan final atau janji publik.
- [x] Tarif dan aktivasi website tetap terkendali melalui manifest.

### B. Pekerjaan tata kelola yang masih terbuka
- [x] Penugasan petugas mengikuti pembagian internal Adyuta yang telah disampaikan pemilik usaha; tidak perlu meminta penunjukan ulang.
- [x] Akses dan penggunaan TemanK3 untuk pengajuan SKP/SIO telah menjadi kegiatan operasional rutin Adyuta; tidak perlu uji akun/menu umum sebagai prasyarat roadmap.
- [ ] Kanal aman dokumen dan tata cara pengiriman/penyimpanan ditetapkan secara tertulis, bila belum tercakup dalam kebijakan internal yang berlaku.
- [ ] Pemberitahuan privasi, persetujuan pemrosesan, akses, retensi, penghapusan, dan penanganan insiden disahkan.
- [ ] SLA usulan disetujui atau diganti oleh pemilik usaha.
- [ ] Uang muka, termin, masa berlaku penawaran, invoice/pajak, pembatalan, dan refund disahkan.
- [ ] Template penawaran, persetujuan/kuasa, checklist kategori, bukti submit, pembaruan status, dan penutupan disiapkan.
- [ ] Untuk jalur mutasi/koreksi/penggantian dokumen yang belum rutin dijalankan, catat bukti transaksi nyata pertama saat kasus sah diterima; jangan membuat transaksi produksi fiktif.

**Status Tahap 14:** kerangka SOP, klasifikasi regulasi, penugasan petugas internal, dan penggunaan TemanK3 untuk transaksi rutin telah dikonfirmasi. Tahap 14 belum sepenuhnya ditutup karena kebijakan tertulis perlindungan/retensi dokumen, SLA final, termin/pembatalan/refund, perlakuan pajak/invoice, dan template administrasi masih perlu dicocokkan dengan kebijakan Adyuta yang berlaku.

## 12. Referensi resmi

1. Permenaker 8 Tahun 2020, terutama Pasal 162–163 (PAA): https://jdih.kemnaker.go.id/asset/data_puu/Permen_8_Tahun_2020.pdf
2. Permenaker 4 Tahun 2025, terutama Pasal 9–13 (Operator Pesawat Uap): https://jdih.kemnaker.go.id/asset/data_puu/2025pmnaker004.pdf
3. Permenaker 38 Tahun 2016, Pasal 121–122 (PTP): https://jdih.kemnaker.go.id/asset/data_puu/permen_38_2016.pdf
4. Permenaker 6 Tahun 2017, Pasal 60–61 (Elevator/Eskalator): https://jdih.kemnaker.go.id/asset/data_puu/Permen_6_2017.pdf
5. Permenaker 37 Tahun 2016, Pasal 62–63 (Teknisi Bejana Tekanan/Tangki Timbun): https://jdih.kemnaker.go.id/asset/data_puu/Permen_37_2016.pdf
6. TemanK3 — halaman Personel: https://temank3.kemnaker.go.id/page/personel
7. TemanK3 — Flow Chart Layanan K3: https://temank3.kemnaker.go.id/page/flowchart
8. TemanK3 — User Guide Tata Cara Pembinaan Personel K3 di PJK3 dan PNBP versi 3.2 (2024): https://temank3.kemnaker.go.id/page/perundangan_detail/96/99596699cac2517e8ff43eb982938927
9. TemanK3 — User Guide Perpanjangan Personel versi 2.1 (2022), hanya sebagai referensi lama dan bukan acuan tunggal: https://temank3.kemnaker.go.id/public/media/files/220720025302.pdf

---

**Catatan pemeliharaan:** setiap perubahan SOP resmi, menu TemanK3, hak akses, tarif, atau kebijakan internal harus mencatat tanggal pemeriksaan, sumber, petugas pemeriksa, dan commit perubahan. Jangan memperbarui status go-live hanya karena halaman website telah tersedia.
