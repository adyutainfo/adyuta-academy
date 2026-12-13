# Roadmap Halaman Khusus Perpanjangan SKP dan Lisensi K3

- Tanggal: 13 Desember 2026
- Status: 27 halaman layanan tersedia di source content sebagai produk prioritas atau informasi/konsultasi; deployment dan verifikasi production mengikuti CI; kesiapan pendampingan komersial tetap diverifikasi per kategori.
- Repository: `adyutainfo/adyuta-academy`

## 1. Keputusan arsitektur

**Checklist induk dan status kategori:** lihat Bagian 14 pada `docs/MATRIKS-PRODUK-DAN-KERANGKA-TARIF-LAYANAN-SKP-SIO.md`. Roadmap ini mengatur urutan halaman; matriks tersebut menjadi sumber status riset, kesiapan operasional, aktivasi, dan mutasi. Jangan membuat checklist kategori terpisah.

Setiap rumpun perpanjangan yang benar-benar siap dilayani memiliki halaman detail tersendiri di bawah direktori `/layanan/`. Halaman dibuat sebagai entri content collection `services`, bukan file Astro hardcoded baru untuk setiap kategori.

Pola implementasi:
- Direktori: `/layanan/` sebagai katalog/hub.
- Detail: `/layanan/[slug]/`, dirender oleh `src/pages/layanan/[slug].astro`.
- Konten: satu file Markdown per produk/rumpun di `src/content/services/`.
- Komponen harga, blok konten, referensi, dan CTA dipakai ulang.
- Kelas/jenis alat yang masih berada dalam satu rumpun regulasi dapat dijelaskan sebagai subbagian di halaman rumpun; halaman terpisah dibuat jika perbedaan persyaratan, pencarian, atau kebutuhan pelanggan memang signifikan.

## 2. Peta halaman yang direncanakan

| Prioritas | Halaman/rumpun | Slug usulan | Status publik | Catatan |
|---|---|---|---|---|
| 1 | Perpanjangan SKP Ahli K3 Umum | `perpanjangan-skp-ahli-k3` | Aktif — produk prioritas | Slug sesuai file aktual `perpanjangan-skp-ahli-k3.md`; tarif layanan Rp2.650.000/orang termasuk PNBP yang berlaku untuk proses standar. |
| 2 | Perpanjangan Lisensi K3/SIO Pesawat Angkat dan Angkut (PAA) | `perpanjangan-sio-paa` | Publik sebagai informasi/konsultasi; halaman Forklift dan Crane juga publik | File generik `perpanjangan-sio-paa.md` sekarang `draft: false`. Rigger dan alat PAA lainnya belum otomatis tercakup. Tarif SIO Operator Rp2.250.000/orang tidak berlaku otomatis untuk semua kategori; penawaran hanya setelah verifikasi kategori, akses, dan cakupan.
| 3 | Perpanjangan Lisensi Operator Pesawat Uap/Boiler | `perpanjangan-sio-pesawat-uap` | Publik sebagai informasi dan konsultasi awal | Permenaker 4/2025 Pasal 10: lisensi 5 tahun; pemakai mengajukan secara daring paling lambat 30 hari sebelum berakhir. Konsultasi gratis; prosedur, persyaratan, dan pembagian peran pengajuan dipetakan per kasus. |
| 4 | Perpanjangan Lisensi K3 Pesawat Tenaga dan Produksi (PTP) | `perpanjangan-lisensi-ptp` | Publik sebagai informasi dan konsultasi awal | Operator dan teknisi mengikuti rumpun aturan PTP; jenis mesin, kelas, akses, dan ruang lingkup pendampingan diperiksa per kasus. |
| 5 | Perpanjangan Lisensi K3 Elevator dan Eskalator | `perpanjangan-lisensi-elevator-eskalator` | Publik sebagai informasi dan konsultasi awal | Pisahkan operator dan teknisi; SOP, persyaratan, dan ruang lingkup pendampingan diperiksa per kasus. |
| 6 | Perpanjangan Lisensi Teknisi Bejana Tekanan/Tangki Timbun | `perpanjangan-lisensi-teknisi-bejana-tekanan` | Publik sebagai informasi dan konsultasi awal | Gunakan nomenklatur teknisi, bukan operator generik; SOP, persyaratan, dan ruang lingkup pendampingan diperiksa per kasus. |
| 7 | Perpanjangan SKP Ahli K3 PAA/spesialis | `perpanjangan-skp-ahli-k3-paa` | Publik sebagai informasi dan konsultasi awal | Halaman khusus SKP Ahli K3 PAA telah dibuat. Permenaker 8/2020 Pasal 162: masa berlaku 3 tahun; pengaju formal Pengurus dan/atau Pengusaha; dokumen perpanjangan termasuk SKP dan kartu kewenangan asli, surat sehat, KTP, sertifikat kompetensi, laporan kegiatan, dan foto. Tarif tidak ditampilkan; SOP transaksi khusus PAA tetap dipetakan. |
| 8 | Perpanjangan Lisensi Juru Ikat (Rigger) | `perpanjangan-sio-juru-ikat-rigger` | Publik sebagai informasi dan konsultasi awal | Kualifikasi, dokumen kompetensi, SOP, dan petugas diverifikasi per kasus. |
| 9 | Perpanjangan Lisensi Operator Gondola | `perpanjangan-sio-operator-gondola` | Publik sebagai informasi dan konsultasi awal | Jenis alat, kelas/kualifikasi, dokumen, SOP, dan cakupan PJK3 diverifikasi per kasus. |
| 10 | Perpanjangan Lisensi Operator Mobile Crane | `perpanjangan-sio-operator-mobile-crane` | Publik sebagai informasi dan konsultasi awal | Klasifikasi alat, kelas, dokumen, pihak pengaju, SOP, dan akses diverifikasi per kasus. |
| 11 | Perpanjangan Lisensi Operator Overhead Crane | `perpanjangan-sio-operator-overhead-crane` | Publik sebagai informasi dan konsultasi awal | Klasifikasi alat, kelas, dokumen, pihak pengaju, SOP, dan akses diverifikasi per kasus. |
| 12 | Perpanjangan Lisensi Operator Tower Crane | `perpanjangan-sio-operator-tower-crane` | Publik sebagai informasi dan konsultasi awal | Tinggi menara, kelas, dokumen, pihak pengaju, SOP, dan akses diverifikasi per kasus. |
| 13 | Perpanjangan Lisensi Operator K3 Elevator dan Eskalator | `perpanjangan-lisensi-operator-k3-elevator-eskalator` | Publik sebagai informasi dan konsultasi awal | Dibedakan dari Teknisi K3 dan dari halaman rumpun umum; kategori, SOP, dan akses diverifikasi per kasus. |
| 14 | Perpanjangan Lisensi Teknisi K3 Elevator dan Eskalator | `perpanjangan-lisensi-teknisi-k3-elevator-eskalator` | Publik sebagai informasi dan konsultasi awal | Dibedakan dari Operator K3; kategori, persyaratan, SOP, dan akses diverifikasi per kasus. |
| 15 | Perpanjangan SKP Ahli K3 Elevator dan Eskalator | `perpanjangan-skp-ahli-k3-elevator-eskalator` | Publik sebagai informasi dan konsultasi awal | SKP dibedakan dari Lisensi Operator/Teknisi; nomenklatur, SOP, dan persyaratan diverifikasi per kasus. |
| 16 | Personel K3 Listrik | — | Tidak dibuat sebagai halaman perpanjangan saat ini | Audit belum menemukan dasar yang cukup untuk layanan perpanjangan generik. |

## 3. Konten wajib pada setiap halaman detail

1. Identitas dokumen yang tepat dan istilah yang lazim dipakai pelanggan.
2. Kategori personel, rumpun alat, kelas/kualifikasi yang relevan.
3. Regulasi aktif dan pasal terkait perpanjangan.
4. Masa berlaku dan tenggat pengajuan hanya jika didukung regulasi kategori tersebut.
5. Pihak yang berwenang mengajukan (personel/perusahaan/pengurus/PJK3) sesuai aturan.
6. Persyaratan awal dan checklist resmi yang telah diverifikasi; jangan menyajikan daftar perkiraan sebagai checklist final.
7. Alur konsultasi gratis, verifikasi kasus, penawaran tertulis, persetujuan, pengajuan resmi, dan pemantauan.
8. Harga jasa per orang jika telah disetujui dan kategori telah lolos gerbang aktivasi.
9. Biaya pemerintah/PNBP, pajak, dan biaya eksternal ditampilkan terpisah bila memang berlaku.
10. Batas kewenangan: Adyuta Academy mendampingi proses, bukan penerbit/penentu persetujuan; tidak menjamin hasil atau waktu terbit.
11. CTA konsultasi yang meminta informasi non-sensitif saja.
12. Referensi resmi JDIH Kemnaker/TemanK3 yang relevan dengan kategori.

## 4. Gerbang aktivasi sebelum halaman kategori dipublikasikan

- [ ] Nomenklatur dokumen dan kategori personel telah dipastikan.
- [ ] Regulasi aktif dan ketentuan perpanjangan telah ditelaah.
- [ ] SOP/flow layanan terbaru telah diperiksa.
- [x] Akses umum Adyuta untuk pengajuan perpanjangan seluruh SKP/SIO telah ditegaskan pemilik usaha berdasarkan SKP Pembinaan; tidak perlu konfirmasi eksternal ulang.
- [ ] SOP, menu/transaksi, persyaratan, dan pihak pengaju kategori tersebut telah dipetakan.
- [ ] Pihak pengaju dan kewenangan tiap pihak telah dipastikan.
- [ ] Petugas internal, alur eskalasi, dan kanal aman dokumen telah ditetapkan.
- [ ] Tarif jasa dan komponen eksternal telah disetujui.
- [ ] Konten telah ditinjau agar tidak menyamaratakan persyaratan atau menjanjikan persetujuan/waktu.
- [ ] Build, rendered HTML tests, dan smoke test lulus.

Kategori yang belum lolos gerbang tidak boleh ditampilkan sebagai layanan siap dipesan. Bila diperlukan, pengunjung dapat diarahkan ke konsultasi awal untuk pemeriksaan kelayakan, dengan penjelasan bahwa ketersediaan layanan belum dipastikan.

## 5. Urutan implementasi teknis

1. Pertahankan halaman SKP Ahli K3 Umum sebagai halaman produk aktif.
2. Pertahankan halaman SIO Operator sebagai halaman konsultasi umum dengan penegasan bahwa kategori dan kelas diverifikasi satu per satu; halaman rumpun PAA tersedia sebagai informasi publik, sementara gerbang aktivasi pendampingan tetap berlaku.
3. `src/content/services/perpanjangan-sio-paa.md` berstatus `draft: false` dan tampil sebagai informasi/konsultasi publik. Jangan menganggap status publik tersebut sebagai aktivasi seluruh kategori PAA; buat atau aktifkan penawaran spesifik hanya setelah verifikasi masing-masing.
4. Halaman SKP Ahli K3 PAA telah dibuat sebagai informasi/konsultasi berdasarkan Permenaker 8/2020 Pasal 162; jangan mewarisi SOP SKP Ahli K3 Umum. SOP transaksi khusus PAA tetap perlu dipetakan.
5. Tambahkan tautan silang antarhalaman berdasarkan rumpun dan jenis dokumen, serta breadcrumb konsisten.
6. Tambahkan pengujian untuk memastikan hanya layanan non-draft yang dirender dan setiap halaman menampilkan harga hanya jika field pricing tersedia.

## 6. Prinsip SEO dan pengalaman pengguna

- Satu halaman menargetkan satu kebutuhan utama/rumpun regulasi agar judul, metadata, dan kontennya spesifik.
- Hindari membuat halaman tipis yang hanya mengganti nama alat tetapi mengulang isi identik.
- Perbedaan kelas/jenis alat dibahas sebagai subbagian jika aturan dan alurnya masih satu rumpun.
- Gunakan tautan internal dari direktori layanan, artikel edukasi terkait, dan halaman kategori yang relevan.
- Judul dan deskripsi tidak boleh menyiratkan jaminan hasil atau status resmi yang tidak dapat dibuktikan.
- CTA utama adalah konsultasi awal gratis bersama Rita pukul 09.00–17.00 WIB.

## 7. Status implementasi terkini

Bagian ini menggantikan snapshot awal pada saat roadmap pertama disusun. Status rinci dan checklist per kategori tetap merujuk Bagian 14 pada dokumen matriks induk.

- Sistem dynamic route `/layanan/[slug]/` tersedia.
- Halaman publik yang sudah tersedia mencakup 20 route: SKP Ahli K3 Umum, SIO Operator umum, SIO PAA, Operator Forklift, Operator Crane, Operator Pesawat Uap, PTP, Elevator/Eskalator, Teknisi Bejana Tekanan/Tangki Timbun, SKP Ahli K3 PAA, Rigger, Gondola, Mobile Crane, Overhead Crane, Tower Crane, Operator K3 Elevator/Eskalator, Teknisi K3 Elevator/Eskalator, SKP Ahli K3 Elevator/Eskalator, Operator Alat Berat, dan Operator Dump Truck. Hanya SKP Ahli K3 Umum dan SIO Operator yang berstatus produk prioritas; 16 route lainnya berfungsi sebagai informasi dan konsultasi awal. Akses umum pengajuan seluruh perpanjangan SKP/SIO telah ditegaskan pemilik usaha, sedangkan kelayakan dan prosedur setiap kasus tetap mengikuti kategori dan SOP.
- `perpanjangan-sio-paa.md` sekarang publik sebagai informasi/konsultasi untuk rumpun PAA umum. Halaman Forklift dan Crane merupakan halaman khusus yang juga publik; jangan menyimpulkan seluruh kategori PAA sudah aktif.
- Halaman khusus SKP Ahli K3 PAA tersedia pada `perpanjangan-skp-ahli-k3-paa` sebagai informasi dan konsultasi awal. SKP PAA tetap dibedakan dari SIO Operator/Teknisi/Rigger PAA. SKP spesialis lain belum tersedia.
- Tarif publik Rp2.650.000/orang untuk SKP Ahli K3 Umum dan Rp2.250.000/orang untuk SIO Operator mencakup PNBP yang berlaku pada proses standar. Tarif SIO Operator hanya diterapkan pada kategori yang telah diverifikasi dapat ditangani; jangan menggeneralisasikannya ke seluruh rumpun.
- Status CI harus diperiksa berdasarkan workflow run pada commit terbaru; catatan nomor run historis tidak digunakan sebagai bukti status branch saat ini.


- **Perpanjangan Lisensi Operator Pesawat Uap/Boiler:** halaman informasi publik tersedia pada `src/content/services/perpanjangan-sio-pesawat-uap.md` dengan `draft: false`; konsultasi awal gratis, tanpa harga. Permenaker 4/2025 menyebut pemakai sebagai pengaju. Akses umum Adyuta telah ditegaskan pemilik usaha; petakan prosedur portal, peran pemakai sebagai pengaju formal, dokumen, dan SOP sebelum pendampingan kasus diterima.

- **Perpanjangan Lisensi K3 Pesawat Tenaga dan Produksi (PTP):** halaman informasi publik tersedia pada `src/content/services/perpanjangan-lisensi-ptp.md` dengan `draft: false`; konsultasi awal gratis, tanpa harga. Permenaker 38/2016 Pasal 121 mengatur masa berlaku 5 tahun, Pengusaha dan/atau Pengurus sebagai pengaju, dokumen Pasal 120 ayat (1) ditambah lisensi asli, dan batas pengajuan 30 hari sebelum berakhir. Akses umum Adyuta telah ditegaskan pemilik usaha; SOP, kategori/kelas, persyaratan, dan pihak pengaju tetap dipetakan per kasus.

- **Perpanjangan Lisensi K3 Elevator dan Eskalator:** halaman informasi publik tersedia pada `src/content/services/perpanjangan-lisensi-elevator-eskalator.md` dengan `draft: false`; konsultasi awal gratis, tanpa harga. Permenaker 6/2017 Pasal 60 menetapkan masa berlaku 5 tahun, Pengusaha dan/atau Pengurus sebagai pihak pengaju, dokumen Pasal 59 ayat (1) ditambah lisensi K3, dan batas pengajuan 30 hari sebelum berakhir. Teknisi dan Operator dibedakan; SOP, persyaratan, dan pihak pengaju kategori diverifikasi sebelum pendampingan kasus diterima.

- **Perpanjangan Lisensi K3 Teknisi Bejana Tekanan dan Tangki Timbun:** halaman informasi publik tersedia pada `src/content/services/perpanjangan-lisensi-teknisi-bejana-tekanan.md` dengan `draft: false`; konsultasi awal gratis, tanpa harga. Dasar utama Pasal 59–64 Permenaker 37/2016 (Pasal 59–64 tidak termasuk pasal yang dicabut sebagian oleh Permenaker 11/2026). Masa berlaku 5 tahun; Pengusaha atau Pengurus mengajukan; dokumen Pasal 61 ayat (1) ditambah lisensi asli; batas 30 hari sebelum berakhir. Akses umum Adyuta telah ditegaskan pemilik usaha; SOP, persyaratan teknisi, dan pihak pengaju diverifikasi sebelum pendampingan kasus diterima.


- **Operator K3 Bejana Tekanan dan Tangki Timbun — riset terpisah:** belum dibuat halaman layanan/draft perpanjangan. Permenaker 37/2016 Pasal 59 ayat (1) dan (4) menyebut fungsi Operator K3 serta kewajiban kompetensi/kewenangan sesuai peraturan perundang-undangan, tetapi Pasal 60–64 hanya mengatur lisensi Teknisi. Belum ditemukan ketentuan khusus masa berlaku, dokumen, pihak pengaju, atau prosedur perpanjangan lisensi Operator untuk kategori ini. Jangan menerapkan ketentuan perpanjangan Teknisi kepada Operator. Perlu identifikasi nomenklatur sertifikat/lisensi Operator dan dasar kompetensi yang tepat sebelum layanan dipertimbangkan.


- **Pendalaman Operator K3 Bejana Tekanan dan Tangki Timbun (13 Desember 2026):** ditemukan jalur regulasi yang relevan jika pekerjaan pengangkutan/pemindahan dilakukan dengan Pesawat Angkat dan/atau Pesawat Angkut. Permenaker 8/2020 mendefinisikan Operator sebagai operator Pesawat Angkat/Angkut (Pasal 1 angka 16), mengatur jenis operator menurut alat (Pasal 145 dan 151), dan Lisensi K3 Operator berlaku 5 tahun serta dapat diperpanjang (Pasal 162 ayat (2), (4), dan (5)). Karena itu, jangan buat produk bernama “Lisensi Operator Bejana Tekanan dan Tangki Timbun”. Kebutuhan harus diklasifikasikan menurut alat yang dioperasikan: misalnya forklift/lifttruck, crane, truk pengangkut bahan berbahaya, atau alat lain yang tercakup; rigger juga merupakan kewenangan tersendiri. Layanan yang mungkin relevan adalah perpanjangan Lisensi K3 Operator Pesawat Angkat dan Pesawat Angkut menurut jenis/kualifikasi alat, bukan lisensi khusus bejana/tangki. Tetap perlu verifikasi jenis alat, kelas/kualifikasi, dokumen aktual, dan SOP kategori sebelum membuat atau mengaktifkan halaman; akses umum pengajuan SKP/SIO Adyuta telah ditegaskan pemilik usaha.

- **Operator forklift dan Operator crane — halaman informasi layanan konsultasi (13 Desember 2026):** berdasarkan Permenaker 8/2020, forklift/lifttruck termasuk Operator Pesawat Angkut (Pasal 151 huruf a, kelas I/II menurut Pasal 152–154), sedangkan crane termasuk Operator keran angkat/Pesawat Angkat (Pasal 145 huruf b dan Pasal 147–149, kelas I/II/III). Keduanya memiliki dasar perpanjangan pada Pasal 162 ayat (2), (4), (5): lisensi 5 tahun, pengajuan oleh Pengusaha dan/atau Pengurus, dokumen lisensi asli, surat sehat kerja, KTP, sertifikat kompetensi sesuai jenis/kualifikasi, foto 2x3 (3 lembar) dan 4x6 (2 lembar), diajukan paling lambat 30 hari sebelum berakhir. Pasal 163 mengaitkan lisensi dengan perusahaan pengaju. Halaman src/content/services/perpanjangan-lisensi-operator-forklift.md dan src/content/services/perpanjangan-lisensi-operator-crane.md berstatus publik (`draft: false`) sebagai halaman informasi dan konsultasi awal; tidak menampilkan harga atau menjanjikan pengajuan otomatis oleh PJK3. Konsultasi awal gratis ditangani Rita pukul 09.00–17.00 WIB. Sebelum menerima pendampingan pada kasus tertentu, Adyuta tetap memeriksa jenis/kelas alat, SOP TemanK3 terkini, persyaratan, serta pembagian peran dengan Pengusaha/Pengurus. Akses umum Adyuta untuk pengajuan seluruh perpanjangan SKP/SIO telah ditegaskan pemilik usaha. Jangan satukan keduanya ke layanan generik Operator Bejana/Tangki. Permenaker 8/2020 mengalami pencabutan sebagian oleh Permenaker 11/2026 hanya pada ketentuan yang tercatat (Pasal 1 angka 5, Pasal 141 ayat (4), Pasal 173 ayat (3)); pasal klasifikasi dan perpanjangan lisensi operator yang dipakai di sini tidak termasuk daftar tersebut. JDIH Kemnaker masih menampilkan status Berlaku.


- **Operator Pesawat Uap/Boiler — halaman informasi layanan konsultasi (13 Desember 2026):** `src/content/services/perpanjangan-sio-pesawat-uap.md` dipertahankan publik (`draft: false`) sebagai halaman informasi dan konsultasi awal, bukan klaim bahwa pengajuan otomatis dilakukan Adyuta. Permenaker 4/2025 berstatus berlaku pada JDIH Kemnaker. Pasal 7 membagi Operator Pesawat Uap menjadi kelas I dan II; cakupan mencakup ketel uap, sterilizer, oil heater, dan peralatan sejenis yang ditetapkan Dirjen. Pasal 10 menetapkan lisensi berlaku 5 tahun dan dapat diperpanjang; permohonan diajukan oleh pemakai secara daring kepada Direktur Jenderal paling lambat 30 hari sebelum berakhir, dengan dokumen: surat permohonan, lisensi yang diperpanjang, keterangan bekerja di perusahaan yang sama (kecuali pemakai perorangan untuk rumah tangga), surat sehat dokter, KTP, Sertifikat Kompetensi Kerja sesuai jenis/kualifikasi, dan pas foto latar merah. Pasal 12 mengatur perubahan lisensi jika pindah tempat kerja. Konsultasi awal gratis ditangani Rita pukul 09.00–17.00 WIB. Tidak ada harga/PNBP yang ditampilkan; jangan menyamakan pemakai sebagai pengaju formal dengan pihak yang mendampingi proses. Akses umum Adyuta telah ditegaskan pemilik usaha. Sebelum menawarkan pendampingan, periksa prosedur portal terkini, SOP, dokumen, dan pembagian peran. Jangan menjanjikan persetujuan atau waktu terbit.

## 8. Bukti publik production

Pada 13 Desember 2026, indeks layanan dan seluruh 18 route di bawah diverifikasi melalui HTTP `200 OK` pada production `www.adyuta-academy.id`:

- [Direktori layanan](https://www.adyuta-academy.id/layanan/)
- [Perpanjangan SKP Ahli K3 Umum](https://www.adyuta-academy.id/layanan/perpanjangan-skp-ahli-k3/)
- [Perpanjangan Lisensi K3 / SIO Operator](https://www.adyuta-academy.id/layanan/perpanjangan-sio-operator/)
- [Perpanjangan Lisensi K3 PAA](https://www.adyuta-academy.id/layanan/perpanjangan-sio-paa/)
- [Perpanjangan SKP Ahli K3 PAA](https://www.adyuta-academy.id/layanan/perpanjangan-skp-ahli-k3-paa/)
- [Perpanjangan Lisensi Operator Crane](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-operator-crane/)
- [Perpanjangan Lisensi Operator Forklift](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-operator-forklift/)
- [Perpanjangan Lisensi Operator Pesawat Uap](https://www.adyuta-academy.id/layanan/perpanjangan-sio-pesawat-uap/)
- [Perpanjangan Lisensi PTP](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-ptp/)
- [Perpanjangan Lisensi Elevator dan Eskalator](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-elevator-eskalator/)
- [Perpanjangan Lisensi Teknisi Bejana Tekanan](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-teknisi-bejana-tekanan/)
- [Perpanjangan Lisensi Juru Ikat (Rigger)](https://www.adyuta-academy.id/layanan/perpanjangan-sio-juru-ikat-rigger/)
- [Perpanjangan Lisensi Operator Gondola](https://www.adyuta-academy.id/layanan/perpanjangan-sio-operator-gondola/)
- [Perpanjangan Lisensi Operator Mobile Crane](https://www.adyuta-academy.id/layanan/perpanjangan-sio-operator-mobile-crane/)
- [Perpanjangan Lisensi Operator Overhead Crane](https://www.adyuta-academy.id/layanan/perpanjangan-sio-operator-overhead-crane/)
- [Perpanjangan Lisensi Operator Tower Crane](https://www.adyuta-academy.id/layanan/perpanjangan-sio-operator-tower-crane/)
- [Perpanjangan Lisensi Operator K3 Elevator dan Eskalator](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-operator-k3-elevator-eskalator/)
- [Perpanjangan Lisensi Teknisi K3 Elevator dan Eskalator](https://www.adyuta-academy.id/layanan/perpanjangan-lisensi-teknisi-k3-elevator-eskalator/)
- [Perpanjangan SKP Ahli K3 Elevator dan Eskalator](https://www.adyuta-academy.id/layanan/perpanjangan-skp-ahli-k3-elevator-eskalator/)


### Pembaruan Tahap 13/14 — 13 Desember 2026

Dua halaman informasi/konsultasi baru telah ditambahkan berdasarkan Permenaker 8 Tahun 2020:

- `perpanjangan-sio-operator-alat-berat`: mencakup Excavator, Excavator Grapple, Backhoe, Loader (termasuk pemeriksaan nomenklatur Wheel Loader), Dozer/Bulldozer, Tractor, Grader/Motor Grader, Concrete Paver, Asphalt Paver, Asphalt Sprayer, Asphalt Finisher, dan Compactor Roller/Vibrator Roller sesuai Pasal 151 huruf a. Pasal 152 ayat (2) mengecualikan sebagian besar kategori tersebut dari pembagian kelas I/II forklift/telehandler; persyaratan Operator mengacu Pasal 155.
- `perpanjangan-sio-operator-dump-truck`: mencakup Operator dump truck dalam kelompok Operator truk pada Pasal 151 huruf d; persyaratan mengacu Pasal 155.

Kedua halaman merupakan informasi/konsultasi awal, bukan aktivasi otomatis untuk menerima seluruh kasus. Keduanya belum menampilkan tarif; manifest memetakan tarif acuan SIO Operator tetapi `showTariff: false`. Masa berlaku Lisensi K3 Operator 5 tahun, permohonan perpanjangan oleh Pengusaha dan/atau Pengurus paling lambat 30 hari sebelum berakhir, dengan dokumen Pasal 162 ayat (4). SOP/menu transaksi TemanK3 dan kelayakan kasus tetap diperiksa sebelum pendampingan diterima.


### Pembaruan Tahap 13/14 — batch klasifikasi kategori PAA berikutnya (13 Desember 2026)

Tujuh halaman konsultasi baru ditambahkan setelah memeriksa kelompok Operator pada Permenaker 8 Tahun 2020:

- perpanjangan-sio-operator-personal-basket: Manlift/Boomlift, Scissor Lift, Hydraulic Stairs — Pasal 151 huruf c dan Pasal 155.
- perpanjangan-sio-operator-kereta: kereta gantung, komidi putar, roller coaster, kereta ayun, lokomotif beserta rangkaiannya — Pasal 151 huruf b dan Pasal 156.
- perpanjangan-sio-operator-robotik-konveyor: AGV, sabuk berjalan, ban berjalan, rantai berjalan — Pasal 151 huruf e dan Pasal 156.
- perpanjangan-sio-operator-dongkrak-lier: lier/winch, dongkrak hidraulik/pneumatik, post lift, truck/car lift — Pasal 145 huruf a dan Pasal 146.
- perpanjangan-sio-operator-alat-angkat-pengatur-posisi: rotator, robotik, takel — Pasal 145 huruf c dan Pasal 150.
- perpanjangan-sio-operator-passenger-hoist: passenger hoist sebagai personal platform — Pasal 145 huruf d dan Pasal 146. Operator Gondola tetap di halaman khusus yang sudah ada.
- perpanjangan-sio-operator-hydraulic-drilling-piling: hydraulic drilling rig dan piling crane/mesin pancang — Pasal 145 huruf b, Pasal 147 ayat (2), dan Pasal 148 ayat (1); kategori ini dikecualikan dari kelas III, II, dan I.

Pembedaan persyaratan:
- Pasal 146 (Operator dongkrak dan personal platform): SMP/sederajat, pengalaman 1 tahun, sehat, usia minimal 19 tahun, sertifikat kompetensi, Lisensi K3.
- Pasal 150 (Operator alat angkat pengatur posisi benda kerja): SMA/sederajat, pengalaman 2 tahun, sehat, usia minimal 20 tahun, sertifikat kompetensi, Lisensi K3.
- Pasal 155 (personal basket, truk, dan kelompok alat berat tertentu): SMP/sederajat, pengalaman 1 tahun, sehat, usia minimal 19 tahun, sertifikat kompetensi, Lisensi K3.
- Pasal 156 (kereta serta robotik/konveyor Pesawat Angkut): SMA/sederajat, pengalaman 2 tahun, sehat, usia minimal 20 tahun, sertifikat kompetensi, Lisensi K3.
- Pasal 148 ayat (1) (hydraulic drilling rig dan piling crane/mesin pancang): SMP/sederajat, pengalaman 1 tahun, sehat, usia minimal 19 tahun, sertifikat kompetensi, Lisensi K3.

Seluruh halaman baru berstatus konsultasi, tarif tidak ditampilkan, dan pemetaan tarif acuan SIO Operator di manifest hanya relasi internal (showTariff: false). Jumlah source content kini 27 halaman. Ini bukan klaim bahwa 27 halaman sudah terbit di production; route live harus diverifikasi setelah CI/deployment.

Pembaruan status regulasi: Permenaker 8 Tahun 2020 dicabut sebagian oleh Permenaker 11 Tahun 2026, tetapi daftar pencabutan yang ditemukan hanya Pasal 1 angka 5, Pasal 141 ayat (4), dan Pasal 173 ayat (3). Pasal 145–156 dan Pasal 162–163 yang menjadi dasar kategori dan perpanjangan di atas tidak termasuk daftar pasal yang dicabut. Rujuk JDIH BPK dan JDIH Kemnaker sebelum ada perubahan berikutnya.

**Penutupan Tahap 13/14 — selesai (4/4 sub-tahap).** Seluruh inventaris awal dan subkategori PAA khusus telah memperoleh keputusan klasifikasi serta pemetaan halaman. Tidak ada halaman duplikat yang perlu dibuat untuk setiap nama alat. Sembilan halaman informasi/konsultasi tambahan dicatat pada matriks induk Bagian 14.12.

Sisa yang masih harus dikerjakan bukan lagi inventaris Tahap 13, melainkan kesiapan operasional Tahap 14/14: verifikasi menu/flow transaksi TemanK3 aktual, dokumen kasus nyata, pembagian peran Pengusaha/Pengurus dan pendamping, kanal aman dokumen, biaya eksternal, mutasi/perubahan data, pembayaran/refund, petugas/SLA, serta QA. Semua halaman Tahap 13 tetap konsultasi tanpa tarif publik sampai gerbang operasional tersebut lulus.


### Penutupan Tahap 13/14 — 13 Desember 2026

**Selesai: seluruh 4 sub-tahap.** Klasifikasi alat berat dan PAA, keputusan halaman, audit tumpang tindih, audit manifest, serta sinkronisasi matriks/roadmap telah ditutup. Terdapat 27 file Markdown layanan di src/content/services/ pada saat pemeriksaan repository; angka ini menunjukkan jumlah source content, bukan jumlah route yang telah diverifikasi live di production.

Sembilan halaman tambahan Tahap 13 semuanya merupakan informasi/konsultasi awal. Tidak ada perubahan harga atau aktivasi: activation consultation, showTariff false. Manifest tetap menjadi single source of truth tarif dan status publikasi.

**Tahap berikutnya: 14/14 — Penutupan alur mutasi/perubahan data dan kesiapan operasional lintas kategori.** Fokusnya adalah SOP/flow TemanK3 aktual, pihak pengaju formal, verifikasi dokumen kasus, petugas dan SLA, kanal aman, biaya/pembayaran/refund, serta QA. Kategori Tahap 13 tidak boleh dipromosikan menjadi siap transaksi hanya karena halaman informasinya sudah tersedia.


## 9. Tahap 14/14 — Penutupan alur mutasi/perubahan data dan kesiapan operasional

**Status: sebagian besar kerangka Tahap 14 telah disusun dan akses TemanK3 rutin serta penugasan internal telah dikonfirmasi pemilik usaha. Penutupan akhir tinggal audit kebijakan administrasi/data, template, dan QA; bukan validasi akun TemanK3.**

Dokumen kerja: `docs/SOP-MUTASI-DAN-KESIAPAN-OPERASIONAL-LAYANAN-SKP-SIO.md`.

### Pekerjaan yang sudah dilakukan
- Memisahkan perpanjangan rutin, mutasi, koreksi data, penggantian dokumen, kedaluwarsa, salah kategori, dan gangguan sistem.
- Memetakan dasar mutasi PAA (Permenaker 8/2020 Pasal 163 ayat (2)) dan perubahan Lisensi Operator Pesawat Uap (Permenaker 4/2025 Pasal 12 ayat (2)).
- Memastikan bahwa PTP, Elevator/Eskalator, dan Teknisi Bejana memiliki keterikatan lisensi pada perusahaan pengaju, tetapi prosedur mutasi eksplisit belum terkonfirmasi.
- Menyusun alur kasus, status tracker, pembagian peran, kontrol data/dokumen, penawaran, pembayaran/refund, dan QA.
- Menetapkan batas tegas: belum ada aktivasi kategori atau tarif baru.

### Pekerjaan yang masih perlu dituntaskan
1. Rapikan dokumentasi kanal aman, pemberitahuan privasi, persetujuan, retensi/penghapusan, dan penanganan insiden sesuai kebijakan Adyuta yang berlaku.
2. Cocokkan SLA, termin pembayaran, masa berlaku penawaran, invoice/pajak, pembatalan, dan refund dengan keputusan internal yang sudah ada; jangan menganggap belum diputuskan tanpa memeriksa sumber internal.
3. Lengkapi template penawaran, otorisasi, checklist kategori, bukti submit, dan laporan status bila belum tersedia.
4. Catat prosedur khusus mutasi/koreksi/penggantian dokumen berdasarkan kasus nyata; jangan menguji transaksi produksi dengan data fiktif.
5. Jalankan QA dokumen, tautan, manifest, build, dan halaman production.

Tahap 14 tidak boleh ditandai selesai penuh sebelum seluruh gerbang tersebut memiliki bukti. Halaman publik yang sudah ada tetap dapat digunakan untuk konsultasi awal gratis; status halaman tidak berarti semua mutasi/kategori siap diterima sebagai transaksi.
