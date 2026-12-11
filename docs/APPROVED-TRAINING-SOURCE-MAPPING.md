# Audit Padanan Sumber untuk 22 Program Resmi Adyuta

**Status:** audit awal padanan nama/berkas; belum merupakan persetujuan migrasi isi.  
**Referensi:** repository Pusattraining pada branch `main`, diperiksa 11 Desember 2026.

Dokumen ini memisahkan tiga hal: program yang disetujui Adyuta, berkas yang tampak berhubungan pada repository referensi, dan keputusan apakah isi berkas tersebut aman dijadikan bahan penyusunan. Nama yang mirip tidak otomatis membuktikan kesetaraan ruang lingkup atau kurikulum.

| Program resmi Adyuta | Kandidat berkas sumber | Status padanan awal |
|---|---|---|
| Calon Ahli K3 Listrik | `ahli-k3-listrik.md` | Kandidat kuat; perlu audit isi dan penyesuaian nomenklatur |
| Calon Ahli K3 Umum | `ahli-k3-umum.md` | Kandidat kuat; perlu audit isi dan penyesuaian nomenklatur |
| Operator Boiler Kelas I | `operator-boiler-tingkat-1.md` | Audit isi selesai; istilah dinormalisasi ke “Kelas I” dan regulasi diperbarui ke Permenaker 4/2025 |
| Operator Boiler Kelas II | `operator-boiler-tingkat-2.md` | Audit isi selesai; istilah dinormalisasi ke “Kelas II” dan regulasi diperbarui ke Permenaker 4/2025 |
| Operator Penggerak Mula I | Tidak ada kandidat Pusattraining langsung; regulasi + outline eksternal | Audit regulasi selesai; cakupan mencakup motor bakar dan turbin, bukan hanya genset |
| Operator Penggerak Mula II | Tidak ada kandidat Pusattraining langsung; regulasi + outline eksternal | Audit regulasi selesai; cakupan mencakup motor bakar dan turbin, bukan hanya genset |
| Operator PTP I | `operator-mesin-produksi-perkakas-kelas-1.md` | Kandidat diaudit; nomenklatur sumber “Kelas 1 (Otomatis)” dipadankan secara hati-hati dengan kelas I CNC pada Pasal 125 |
| Operator PTP II | `operator-mesin-produksi-perkakas-kelas-2.md` | Audit selesai; istilah “Kelas 2 (Manual)” dipadankan hati-hati dengan kelas II konvensional pada Pasal 125 |
| Petugas Damkar Kelas A | `damkar-kelas-a.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas B | `damkar-kelas-b.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas C | `damkar-kelas-c.md` | Kandidat kuat; audit isi |
| Petugas Damkar Kelas D | `damkar-kelas-d.md` | Kandidat kuat; audit isi |
| Petugas K3 Penyelamat Ruang Terbatas (Rescuer) | `training-petugas-penyelamat-ruang-terbatas.md` | Kandidat kuat; audit isi dan klaim sertifikasi |
| Supervisi Perancah | `supervisi-k3-perancah.md` | Kandidat kuat; audit isi dan nomenklatur |
| Teknisi K3 Deteksi Gas Ruang Terbatas | Belum ditemukan padanan langsung | Jangan anggap materi CSE umum setara dengan kompetensi deteksi gas |
| Teknisi K3 Listrik | `teknisi-k3-listrik.md` | Kandidat kuat; audit isi |
| Teknisi K3 Ruang Terbatas (CSE) | `training-k3-bahaya-confined-space.md` | Audit isi selesai; padanan sesuai Teknisi K3 Ruang Terbatas menurut Permenaker 11/2023, dengan batas kewenangan personel dibedakan |
| Teknisi Perancah | `teknisi-k3-perancah.md` | Audit isi selesai; topik diverifikasi terhadap SKKNI Operasi Scaffolding dan batas peran teknisi/supervisi |
| TKBT I | Tidak ada kandidat tingkat I yang cocok; disusun dari Permenaker 9/2016 dan Kepmenaker 393/2020 | Audit regulasi selesai; jangan menyalin isi TKBT II atau TKPK I |
| TKBT II | `training-tkbt-2.md` | Kandidat kuat; audit isi |
| TKPK I | `training-tkpk-1.md` | Kandidat kuat; audit isi |
| TKPK II | `training-tkpk-2.md` | Kandidat kuat; audit isi |

## Temuan awal

- 22 program resmi telah memiliki satu identitas katalog Adyuta masing-masing.
- 18 program memiliki kandidat berkas sumber untuk diperiksa lebih lanjut; sebagian masih memerlukan verifikasi kesetaraan nama/ruang lingkup.
- 4 program belum memiliki kandidat berkas sumber langsung pada audit awal: Operator Penggerak Mula I/II, Teknisi K3 Deteksi Gas Ruang Terbatas, dan TKBT I. Teknisi K3 Ruang Terbatas (CSE) masih perlu verifikasi kesetaraan; kandidat PTP I dan II sudah diaudit dengan catatan istilah “otomatis”/“manual” pada sumber bukan nomenklatur kelas formal. Catatan ini sengaja konservatif; bukan pernyataan bahwa materi tersebut tidak ada di luar berkas yang diperiksa.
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


## Audit isi kandidat ketiga: Operator Boiler Kelas I

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator Boiler Kelas I  
**Slug Adyuta:** `operator-boiler-kelas-i`  
**Kandidat sumber:** `betracom/pusattraining/src/content/trainings/operator-boiler-tingkat-1.md`  
**Status padanan:** kandidat kuat untuk topik Operator Pesawat Uap kelas I; istilah “Tingkat 1” pada sumber dinormalisasi menjadi nama program resmi Adyuta “Kelas I”.

### Sumber utama dan hasil verifikasi regulasi

1. **Permenaker Nomor 4 Tahun 2025 tentang Operator Pesawat Uap** — berlaku sejak 21 Mei 2025 dan secara eksplisit mencabut PER.01/MEN/1988. Ini menjadi rujukan utama; materi tidak boleh lagi mengutip PER.01/MEN/1988 sebagai ketentuan yang masih berlaku.
2. **UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja** — dasar umum kewajiban keselamatan kerja.
3. **Undang-Undang Uap Tahun 1930 (Stoom Ordonnantie 1930)** dan **Peraturan Uap Tahun 1930 (Stoom Verordening 1930)** — disebut sebagai dasar hukum dalam Permenaker 4/2025.
4. **PP Nomor 50 Tahun 2012 tentang Penerapan SMK3** — rujukan sistem manajemen K3 yang disebut dalam konsiderans Permenaker 4/2025.

Tautan resmi:
- JDIH Kemnaker — Permenaker 4/2025: https://jdih.kemnaker.go.id/peraturan/detail/2684
- Naskah resmi PDF Permenaker 4/2025: https://jdih.kemnaker.go.id/asset/data_puu/2025pmnaker004.pdf
- JDIH BPK — metadata dan status Permenaker 4/2025: https://peraturan.bpk.go.id/Details/319729/permenaker-no-4-tahun-2025
- JDIH BPK — UU Nomor 1 Tahun 1970: https://peraturan.bpk.go.id/Details/47618/uu-no-1-tahun-1970
- JDIH BPK — PP Nomor 50 Tahun 2012: https://peraturan.bpk.go.id/Details/5263/pp-no-50-tahun-2012

### Pokok ketentuan Permenaker 4/2025 yang relevan

- **Pasal 5:** pemakai pesawat uap wajib mempekerjakan operator yang memiliki kompetensi dan kewenangan. Kompetensi dibuktikan dengan Sertifikat Kompetensi Kerja; kewenangan dibuktikan dengan Lisensi K3.
- **Pasal 5 ayat (3) dan Pasal 11:** SKKNI operator ditetapkan paling lama dua tahun sejak peraturan diundangkan. Jika SKKNI belum ditetapkan, Sertifikat Kompetensi Kerja dapat menggunakan Surat Keterangan Pembinaan K3 yang diterbitkan Direktur Jenderal setelah peserta mengikuti pembinaan sesuai Lampiran II. Jangan menyatakan jalur transisi ini masih tersedia tanpa memeriksa status SKKNI terbaru ketika halaman dipublikasikan.
- **Pasal 8:** syarat operator kelas I adalah usia minimal 20 tahun, sehat untuk bekerja menurut keterangan dokter, pengalaman minimal dua tahun membantu pelayanan/pengoperasian pesawat uap **atau** pendidikan minimal SLTA/sederajat, memiliki Sertifikat Kompetensi Kerja sesuai bidang, dan memiliki Lisensi K3 Operator Pesawat Uap kelas I. Ini adalah kualifikasi formal operator/lisensi, bukan otomatis syarat administrasi untuk sekadar mengikuti kelas pelatihan.
- **Pasal 9–10:** permohonan lisensi memerlukan dokumen sesuai ketentuan; lisensi berlaku lima tahun dan dapat diperpanjang.
- **Pasal 12:** Lisensi K3 berlaku selama operator bekerja pada perusahaan yang mengajukan permohonan (dengan pengecualian khusus untuk pemakai perorangan rumah tangga). Jangan menyederhanakan lisensi sebagai sertifikat pelatihan yang bebas dipakai tanpa memperhatikan status hubungan kerja.
- **Pasal 14:** tugas operator meliputi pemeriksaan kondisi dan perlengkapan keselamatan sebelum operasi, pemantauan selama operasi, identifikasi potensi bahaya, penerapan teknik/persyaratan operasi, dan pelayanan/pengoperasian yang aman.
- **Pasal 15:** operator kelas I berwenang melayani/mengoperasikan ketel uap dengan kapasitas uap lebih dari 10 ton/jam; juga sterilizer, oil heater, atau peralatan sejenis untuk semua ukuran; menghentikan operasi bila perlengkapan keselamatan tidak berfungsi baik/rusak; serta mengawasi operator kelas II bila diperlukan beberapa operator.
- **Pasal 16:** operator wajib mengikuti prosedur kerja aman, tidak meninggalkan tempat pelayanan/pengoperasian, mengisi laporan harian (antara lain tekanan kerja, produksi uap, debit air pengisi, pH air, bahan bakar, parameter lain dan tindakan), serta melaporkan kerusakan/gangguan. Operator kelas I juga membimbing dan berkoordinasi dengan operator kelas II.

### Kualifikasi kelas dan kapasitas — jangan sederhanakan secara keliru

Lampiran I membedakan konfigurasi instalasi:
- Untuk satu ketel uap pada ruangan terpisah: kelas I mulai kapasitas >10 sampai <20 T/jam; pada kapasitas yang lebih tinggi dapat dibutuhkan kombinasi/jumlah operator kelas I dan II sesuai tabel.
- Untuk beberapa ketel uap paralel dalam satu ruangan yang tidak terpisah, kebutuhan kelas dan jumlah operator dihitung berdasarkan kapasitas masing-masing dan total kapasitas (EQ), bukan hanya ambang satu ketel.
- Untuk beberapa ketel uap dengan kontrol otomatis yang saling terhubung, tabel khusus berlaku.
- Jangan tampilkan klaim “semua boiler di atas 10 ton/jam cukup satu operator kelas I”; itu tidak benar untuk seluruh rentang kapasitas/konfigurasi.

### Materi pembinaan resmi — Lampiran II

Lampiran II Permenaker 4/2025 menetapkan materi pembinaan K3 Operator Pesawat Uap. Total untuk kelas I adalah **60 Jam Pelajaran (JP)** (kelas II 40 JP), dengan rincian kelompok:
- Dasar: kebijakan dan dasar K3; peraturan perundang-undangan pesawat uap (6 JP).
- Inti: jenis pesawat uap dan cara kerja; fungsi appendages/perlengkapan; air pengisi dan pengolahan; sebab peledakan; cara pengoperasian; persiapan pemeriksaan/pengujian; troubleshooting; bahan bakar dan pembakaran; analisis kecelakaan/peledakan.
- Penunjang kelas I: pengetahuan instalasi listrik ketel uap, bahan, konstruksi, pemeriksaan tidak merusak, inspeksi dan reparasi.
- Evaluasi: teori dan praktik, masing-masing 5 JP.

60 JP adalah durasi materi pembinaan yang ditetapkan dalam lampiran regulasi, bukan klaim jadwal atau durasi angkatan Adyuta. Pelaksanaan kelas, metode, fasilitas, instruktur, dan pembagian teori/praktik Adyuta tetap harus dikonfirmasi.

### Audit kandidat Pusattraining

Berkas `operator-boiler-tingkat-1.md` diperiksa penuh. Ia memuat enam block inti dan topik tentang prinsip kerja boiler, perlengkapan keselamatan, air umpan, pengoperasian, troubleshooting, bahan bakar/pembakaran, inspeksi, pengujian, serta praktik. Kandidat berguna sebagai peta topik, tetapi:
- Penamaan “Tingkat 1” dinormalisasi ke “Kelas I” sesuai whitelist dan nomenklatur regulasi.
- Penjelasan sumber mengenai kelas I hanya berdasarkan kapasitas >10 T/jam tidak cukup untuk mewakili seluruh Lampiran I; gunakan keterangan ringkas dan beri konteks konfigurasi instalasi.
- Materi lama yang menyebut PER.01/MEN/1988 harus diperbarui ke Permenaker 4/2025.
- Harga Rp7.000.000, kontak Tiara, metode blended, jadwal 2026, lokasi, persyaratan dokumen komersial, dan klaim penyelenggara tidak boleh dipindahkan ke Adyuta.
- Jangan menganggap peserta otomatis memperoleh Sertifikat Kompetensi Kerja atau Lisensi K3 hanya karena mengikuti pelatihan.
- Jangan mempublikasikan syarat pendaftaran kelas sebagai persyaratan legal operator tanpa menjelaskan perbedaan antara administrasi pelatihan dan kualifikasi formal.

### Keputusan konten master Adyuta

- Pertahankan 6 jenis block yang didukung renderer, dengan ID frontmatter unik.
- Pisahkan tujuan program dari tujuan pembelajaran; masing-masing 3–5 butir singkat.
- Materi diringkas menjadi 5–8 kelompok berdasarkan Lampiran II, bukan menyalin daftar panjang sumber.
- Jelaskan perbedaan kompetensi (sertifikat) dan kewenangan (Lisensi K3).
- Persyaratan harus menyatakan kualifikasi formal kelas I sesuai Pasal 8, tetapi jangan menyatakan seluruhnya sebagai prasyarat ikut kelas Adyuta.
- Cantumkan 60 JP hanya sebagai acuan pembinaan resmi Lampiran II, bukan jadwal Adyuta.
- Jadwal, biaya, metode, lokasi, instruktur, dan persyaratan administrasi kelas Adyuta tetap kosong/perlu konfirmasi sampai ada data internal yang sah.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas. Verifikasi status SKKNI dan rincian operasional kelas Adyuta tetap perlu dilakukan sebelum klaim terkait dipublikasikan.


## Audit isi kandidat keempat: Operator Boiler Kelas II

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator Boiler Kelas II  
**Slug Adyuta:** `operator-boiler-kelas-ii`  
**Kandidat sumber:** `betracom/pusattraining/src/content/trainings/operator-boiler-tingkat-2.md`  
**Status padanan:** kandidat kuat untuk topik Operator Pesawat Uap kelas II; istilah “Tingkat 2” dinormalisasi menjadi “Kelas II” mengikuti whitelist Adyuta.

### Regulasi dan ketentuan kelas II

Rujukan hukum utama sama dengan program kelas I, yaitu **Permenaker Nomor 4 Tahun 2025 tentang Operator Pesawat Uap** (berlaku sejak 21 Mei 2025 dan mencabut PER.01/MEN/1988), UU Nomor 1 Tahun 1970, Undang-Undang Uap Tahun 1930, Peraturan Uap Tahun 1930, dan PP Nomor 50 Tahun 2012.

Ketentuan kelas II yang perlu dijaga akurasinya:
- **Pasal 8 ayat (2):** usia minimal 19 tahun; sehat untuk bekerja menurut keterangan dokter; pengalaman minimal satu tahun membantu pelayanan/pengoperasian pesawat uap **atau** pendidikan minimal SLTP/sederajat; memiliki Sertifikat Kompetensi Kerja sesuai bidang; dan memiliki Lisensi K3 Operator Pesawat Uap kelas II.
- **Pasal 11:** apabila SKKNI operator belum ditetapkan, Sertifikat Kompetensi Kerja dapat menggunakan Surat Keterangan Pembinaan K3 yang diterbitkan Direktur Jenderal setelah pembinaan sesuai Lampiran II. Status SKKNI harus diverifikasi kembali saat materi dipublikasikan/peserta mengurus lisensi.
- **Pasal 15 ayat (2):** operator kelas II berwenang melayani dan mengoperasikan ketel uap dengan kapasitas uap paling tinggi 10 ton/jam; juga sterilizer, oil heater, atau peralatan sejenis untuk semua ukuran; serta menghentikan operasi jika perlengkapan keselamatan tidak berfungsi baik atau rusak.
- **Pasal 16:** operator wajib mematuhi K3 dan prosedur kerja aman, tidak meninggalkan tempat pelayanan/pengoperasian, mengisi laporan harian parameter operasi, dan melaporkan gangguan/kerusakan.
- **Pasal 10:** Lisensi K3 berlaku lima tahun dan dapat diperpanjang.

### Kapasitas dan jumlah operator — batas interpretasi

Lampiran I untuk satu ketel uap pada ruangan terpisah mencantumkan satu operator kelas II pada kapasitas sampai dengan 10 T/jam. Namun instalasi beberapa ketel uap yang dipasang paralel pada satu ruangan tidak terpisah mempunyai tabel jumlah operator tersendiri, termasuk konfigurasi kontrol otomatis. Karena itu, jangan menulis klaim umum bahwa “setiap boiler sampai 10 ton/jam hanya membutuhkan satu operator kelas II” tanpa menyebut konfigurasi satu ketel/ruangan terpisah dan pengecualian perhitungan instalasi jamak.

### Materi pembinaan resmi — Lampiran II

Lampiran II Permenaker 4/2025 menetapkan **40 Jam Pelajaran (JP)** untuk pembinaan kelas II. Kelompok materi:
- Dasar: kebijakan dan dasar K3; peraturan perundang-undangan pesawat uap.
- Inti: jenis pesawat uap dan cara kerja; fungsi appendages/perlengkapan; air pengisi dan pengolahan; sebab peledakan; cara pengoperasian; persiapan pemeriksaan/pengujian; troubleshooting.
- Penunjang: materi instalasi listrik ketel, bahan, konstruksi, pemeriksaan tidak merusak, dan inspeksi/reparasi pada tabel Lampiran II tidak diberi alokasi JP untuk kelas II.
- Evaluasi: teori 5 JP dan praktik 5 JP.

40 JP merupakan acuan materi pembinaan resmi kelas II, bukan durasi atau jadwal angkatan Adyuta. Metode, fasilitas, instruktur, lokasi, dan porsi praktik aktual harus dikonfirmasi internal.

### Audit kandidat Pusattraining

Berkas `operator-boiler-tingkat-2.md` diperiksa penuh. Topiknya meliputi dasar K3, regulasi, jenis dan prinsip kerja, pengoperasian, appendages, air pengisi, sebab peledakan, pemeriksaan/pengujian, instalasi listrik, bahan bakar/pembakaran, dan praktik. Kandidat dipakai sebagai peta topik, bukan template panjang atau sumber fakta operasional Adyuta.

Tidak diadopsi:
- harga sumber Rp5.500.000;
- kontak Tiara dan CTA penyelenggara;
- metode blended/teori online dan praktik offline;
- jadwal, lokasi, dan fasilitas;
- persyaratan administrasi komersial sumber seperti ukuran/jumlah pasfoto, surat pernyataan, perangkat, dan APD yang diklaim khusus oleh penyelenggara.

### Keputusan konten master Adyuta

- Gunakan nama program resmi “Operator Boiler Kelas II” dan slug whitelist `operator-boiler-kelas-ii`.
- Ringkas materi Lampiran II menjadi 5–7 kelompok.
- Pisahkan tujuan program dan tujuan pembelajaran.
- Jelaskan persyaratan formal operator kelas II menurut Pasal 8 sebagai kualifikasi operator/lisensi, bukan otomatis sebagai seluruh syarat pendaftaran kelas.
- Cantumkan 40 JP sebagai acuan regulasi Lampiran II, bukan durasi kelas Adyuta.
- Bedakan sertifikat kompetensi dan Lisensi K3; jangan menjanjikan keduanya otomatis diperoleh setelah pelatihan.
- Jadwal, biaya, metode, lokasi, instruktur, dan administrasi Adyuta tetap perlu konfirmasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas. Status SKKNI dan informasi operasional kelas Adyuta tetap harus diperiksa sebelum dipublikasikan sebagai fakta.


## Audit regulasi dan sumber topik kelima: Operator Penggerak Mula I

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator Penggerak Mula I  
**Slug Adyuta:** `operator-penggerak-mula-i`  
**Kandidat sumber Pusattraining:** `betracom/pusattraining/src/content/trainings/operator-mesin-produksi-perkakas-kelas-1.md`.  
**Sumber pengayaan topik:** regulasi resmi dan outline pembinaan dari penyedia pelatihan eksternal; outline eksternal hanya dipakai sebagai pembanding topik, bukan bukti kurikulum resmi atau fakta Adyuta.

### Regulasi utama dan status

**Permenaker Nomor 38 Tahun 2016 tentang K3 Pesawat Tenaga dan Produksi** menjadi rujukan utama. JDIH BPK mencatat peraturan ini masih berstatus berlaku, tetapi **dicabut sebagian** oleh Permenaker Nomor 11 Tahun 2026 hanya pada Pasal 1 angka 2, Pasal 137, Pasal 138, dan Pasal 143. Ketentuan operator penggerak mula pada Pasal 113–127 tidak termasuk pasal yang disebut dicabut sebagian pada halaman status tersebut. Tetap periksa naskah konsolidasi saat publikasi.

Rujukan:
- JDIH Kemnaker — naskah resmi Permenaker 38/2016: https://jdih.kemnaker.go.id/asset/data_puu/permen_38_2016.pdf
- JDIH BPK — metadata dan status Permenaker 38/2016: https://peraturan.bpk.go.id/Details/146207/permenaker-no-38-tahun-2016
- UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja: https://peraturan.bpk.go.id/Details/47618/uu-no-1-tahun-1970
- PP Nomor 50 Tahun 2012 tentang Penerapan SMK3: https://peraturan.bpk.go.id/Details/5263/pp-no-50-tahun-2012

### Definisi, jenis, dan batas kelas

- **Pasal 29:** penggerak mula adalah pesawat yang mengubah suatu bentuk energi menjadi tenaga mekanik untuk menggerakkan pesawat atau mesin.
- **Pasal 29 dan Pasal 113:** cakupan penggerak mula meliputi motor bakar, turbin uap, turbin air, turbin gas, dan kincir angin (serta motor penggerak lain menurut rumusan Pasal 29).
- Operator motor bakar/turbin diklasifikasikan kelas II dan kelas I. Klasifikasi kelas I/II tersebut **tidak berlaku bagi operator kincir angin**, yang mempunyai ketentuan tersendiri.
- **Pasal 124:** operator kelas I berwenang mengoperasikan penggerak mula sesuai jenisnya dengan kapasitas **lebih dari 214,47 HP** dan mengawasi/membimbing operator kelas II. Operator kelas II berwenang pada kapasitas sama dengan atau lebih kecil dari 214,47 HP.
- **Lampiran Tabel E:** untuk kapasitas sampai dengan 214,47 HP diperlukan satu operator kelas II; untuk kapasitas lebih dari 214,47 HP diperlukan satu operator kelas II dan satu operator kelas I. Jangan menulis seolah operator kelas I bekerja sendirian pada kapasitas di atas ambang tersebut.

### Persyaratan formal Operator Penggerak Mula Kelas I

**Pasal 114 ayat (2)** menetapkan:
- pendidikan minimal SLTA/sederajat dan/atau pengalaman paling sedikit lima tahun membantu pengoperasian di bidangnya;
- sehat menurut keterangan dokter;
- usia paling rendah 23 tahun; dan
- memiliki Lisensi K3.

**Pasal 120–123** mengatur pengajuan lisensi, masa berlaku lima tahun, keterkaitan lisensi dengan perusahaan pemohon, dan kemungkinan penggunaan surat keterangan telah mengikuti pembinaan K3 dari Direktur Jenderal apabila sertifikat kompetensi belum dapat dilaksanakan. Jangan menyamakan sertifikat/hasil pembinaan dengan Lisensi K3, atau menganggap lisensi otomatis diperoleh hanya dengan ikut pelatihan.

### Tugas dan prinsip keselamatan yang relevan

- **Pasal 21–22:** operator memeriksa mesin sebelum dioperasikan, mengawasi mesin saat beroperasi, dan tidak meninggalkan tempat kerja ketika pesawat tenaga/produksi sedang beroperasi.
- **Pasal 27:** saat perbaikan, tenaga penggerak dimatikan, alat kontrol dikunci dan diberi tanda larangan pengoperasian sampai pekerjaan selesai dan aman.
- **Pasal 33–37:** penggerak mula harus memperhatikan pelindung bagian bergerak, regulator dan penghenti otomatis, pembatas kecepatan, penghenti darurat, pembuangan gas buang yang aman, dan sistem kendali yang memberi informasi operasi secara akurat.
- **Pasal 127:** operator memeriksa kondisi dan alat pengaman sebelum operasi, bertanggung jawab atas operasi aman, tidak meninggalkan mesin saat hidup, menghentikan mesin dan melapor jika alat pengaman/perlengkapan rusak, serta operator kelas I mengawasi dan berkoordinasi dengan kelas II.

### Ruang lingkup pembelajaran yang disusun

Permenaker 38/2016 menetapkan kewajiban, kualifikasi, kewenangan, dan persyaratan keselamatan; halaman regulasi tersebut tidak menetapkan durasi pembinaan Operator Penggerak Mula Kelas I. Karena itu jangan mengarang jumlah JP atau hari pelatihan. Area pembelajaran ringkas dapat disusun dari kewajiban dan risiko yang diatur, dengan pembanding outline penyedia eksternal:
- dasar K3 dan peraturan pesawat tenaga dan produksi;
- prinsip penggerak mula, jenis mesin, dan konversi energi menjadi tenaga mekanik;
- sistem kendali, regulator, alat pengaman, perlindungan bagian bergerak, dan penghenti darurat;
- pemeriksaan pra-operasi, pengoperasian, pemantauan, dan penghentian aman;
- identifikasi bahaya, troubleshooting, penanganan kondisi tidak aman, dan pencegahan kecelakaan;
- pemeliharaan, pemeriksaan/pengujian sesuai kewenangan, dasar kelistrikan, dan pengendalian lingkungan kerja.

Penyedia eksternal yang ditinjau sebagai pembanding topik:
- Indo Safe Academy: https://indosafeacademy.co.id/pelatihan/operator-penggerak-mula-kelas-i
- Grow Safety Institute: https://growsafetyinstitute.co.id/jenis-pelatihan/sertifikasi-kemnaker-ri/operator-penggerak-mula/
- Training Center: https://www.trainingcenter.co.id/operator-penggerak-mula-kelas-1

Harga, jadwal, durasi komersial, fasilitas, lokasi, instruktur, persyaratan administrasi, dan klaim keluaran dari penyedia tersebut tidak diadopsi.

### Keputusan konten master Adyuta

- Gunakan istilah formal “Operator Penggerak Mula Kelas I” dan slug whitelist `operator-penggerak-mula-i`.
- Jelaskan ruang lingkupnya tidak terbatas pada genset/motor bakar; regulasi juga mencakup turbin uap, air, dan gas. Kincir angin mempunyai ketentuan non-kelas.
- Tegaskan ambang kewenangan kelas I >214,47 HP dan kebutuhan operator kelas II yang tercantum pada Tabel E.
- Pisahkan persyaratan formal operator dari administrasi pendaftaran kelas Adyuta.
- Jangan mencantumkan durasi JP/hari karena tidak ditemukan ketentuan durasi resmi dalam Permenaker 38/2016.
- Ringkas materi menjadi 5–7 kelompok yang terkait dengan regulasi dan tugas operator.
- Jadwal, biaya, metode, lokasi, instruktur, dan dokumen pendaftaran Adyuta tetap perlu konfirmasi internal.

**Status:** riset regulasi dan audit sumber topik selesai untuk penyusunan master ringkas. Tidak ada kandidat Pusattraining langsung; materi harus dibangun dari sumber hukum utama dan diverifikasi agar tidak mengasumsikan seluruh penggerak mula hanya genset.


## Audit regulasi dan sumber topik keenam: Operator Penggerak Mula II

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator Penggerak Mula II  
**Slug Adyuta:** `operator-penggerak-mula-ii`  
**Padanan Pusattraining:** belum ditemukan kandidat berkas langsung pada audit awal.  
**Sumber pengayaan topik:** Permenaker 38/2016 dan outline eksternal yang sama-sama membahas penggerak mula. Outline eksternal hanya pembanding topik, bukan bukti kurikulum resmi atau informasi operasional Adyuta.

### Ketentuan formal kelas II

Permenaker Nomor 38 Tahun 2016 tentang K3 Pesawat Tenaga dan Produksi tetap tercatat berlaku dengan pencabutan sebagian oleh Permenaker 11/2026 pada Pasal 1 angka 2, 137, 138, dan 143. Ketentuan operator penggerak mula pada Pasal 113–127 tidak termasuk daftar pasal yang dicabut sebagian pada status JDIH BPK yang ditinjau.

- **Pasal 114 ayat (1):** pendidikan minimal SLTP/sederajat dan/atau pengalaman paling sedikit tiga tahun membantu pengoperasian di bidangnya; sehat menurut keterangan dokter; usia minimal 21 tahun; dan memiliki Lisensi K3.
- **Pasal 124 ayat (2):** operator kelas II berwenang mengoperasikan penggerak mula sesuai jenisnya dengan kapasitas sama dengan atau lebih kecil dari 214,47 HP.
- **Pasal 114 ayat (3):** operator kelas II dapat ditunjuk menjadi operator kelas I setelah memiliki pengalaman sebagai operator sesuai kelasnya minimal dua tahun terus-menerus dan lulus uji operator sesuai kualifikasinya. Ini bukan kenaikan otomatis hanya karena masa kerja.
- **Pasal 120–123:** mengatur dokumen permohonan lisensi, masa berlaku lima tahun, keterkaitan lisensi dengan perusahaan pemohon, dan penggunaan surat keterangan pembinaan K3 dari Direktur Jenderal apabila sertifikat kompetensi belum dapat dilaksanakan.
- **Pasal 127:** operator wajib memeriksa kondisi dan alat pengaman sebelum operasi, bertanggung jawab atas operasi aman, tidak meninggalkan tempat pengoperasian selama mesin hidup, menghentikan dan melapor jika alat pengaman/perlengkapan rusak, serta mengikuti tindakan pengamanan yang ditetapkan.

### Kewenangan dan kebutuhan jumlah operator

- Penggerak mula mencakup motor bakar dan turbin (uap, air, gas); kincir angin memiliki ketentuan operator tersendiri dan tidak termasuk klasifikasi kelas I/II.
- Operator kelas II menangani kapasitas sampai dengan 214,47 HP.
- Lampiran Tabel E menetapkan satu operator kelas II untuk kapasitas sampai dengan 214,47 HP.
- Untuk kapasitas di atas 214,47 HP, Tabel E mencantumkan satu operator kelas II dan satu operator kelas I; operator kelas I mengawasi/membimbing operator kelas II.

### Ruang lingkup pembelajaran

Permenaker 38/2016 tidak menetapkan durasi pembinaan Operator Penggerak Mula Kelas II. Karena itu, tidak boleh menyebut jumlah JP atau hari pelatihan sebagai ketentuan resmi. Area pembelajaran ringkas:
- dasar K3 dan ketentuan pesawat tenaga dan produksi;
- pengenalan jenis penggerak mula dan prinsip konversi energi;
- alat pengaman, pelindung bagian bergerak, regulator, dan penghenti darurat;
- pemeriksaan pra-operasi, pengoperasian, pemantauan, dan penghentian aman;
- identifikasi bahaya, penanganan gangguan, dan pelaporan;
- prinsip pemeliharaan, pengamanan sebelum perbaikan, dan koordinasi dengan pengawas/teknisi.

### Keputusan konten master Adyuta

- Gunakan nama “Operator Penggerak Mula II” dan slug whitelist `operator-penggerak-mula-ii`.
- Tegaskan kewenangan kelas II sampai dengan 214,47 HP; untuk kapasitas lebih besar, Tabel E mensyaratkan kombinasi operator kelas II dan kelas I.
- Persyaratan formal kelas II (SLTP dan/atau pengalaman 3 tahun, sehat, usia minimal 21 tahun, Lisensi K3) harus dibedakan dari administrasi pendaftaran pelatihan.
- Jelaskan bahwa perpindahan dari kelas II ke kelas I mensyaratkan pengalaman 2 tahun terus-menerus dan lulus uji; bukan otomatis.
- Jangan mencantumkan durasi pembinaan resmi karena tidak ditetapkan pada Permenaker 38/2016.
- Jadwal, biaya, metode, lokasi, instruktur, dan persyaratan administrasi Adyuta tetap perlu konfirmasi internal.

**Status:** riset regulasi dan audit sumber topik selesai untuk penyusunan master ringkas.


## Audit regulasi dan padanan ketujuh: Operator PTP I

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator PTP I  
**Slug Adyuta:** `operator-ptp-i`  
**Padanan regulasi paling kuat:** Operator Mesin Perkakas dan Produksi Kelas I dalam Permenaker 38/2016.  
**Padanan Pusattraining:** belum ditemukan kandidat berkas langsung pada audit awal.

### Keputusan padanan

Dalam Permenaker 38/2016, istilah Pesawat Tenaga dan Produksi (PTP) merupakan kategori luas yang meliputi penggerak mula, mesin perkakas dan produksi, transmisi tenaga mekanik, serta tanur. Operator mesin perkakas dan produksi merupakan salah satu kelompok operator tersendiri pada Pasal 116–117. Kandidat Pusattraining memakai nama “Operator Mesin Produksi dan Perkakas Kelas 1 (Otomatis)” dan secara eksplisit mengingatkan bahwa istilah “otomatis” adalah nomenklatur penyelenggara. Padanan regulasi paling kuat untuk program Adyuta “Operator PTP I” adalah **Operator Mesin Perkakas dan Produksi Kelas I**; Pasal 125 menyatakan kewenangannya mengoperasikan mesin berbasis CNC. Jangan menyamakan setiap mesin otomatis dengan CNC atau menganggap label sumber sebagai klasifikasi hukum.

### Regulasi dan ketentuan utama

Rujukan utama adalah Permenaker Nomor 38 Tahun 2016 tentang K3 Pesawat Tenaga dan Produksi. JDIH BPK mencatat peraturan ini masih berlaku dengan pencabutan sebagian oleh Permenaker 11/2026 pada Pasal 1 angka 2, 137, 138, dan 143; Pasal 116–127 tentang operator mesin perkakas dan produksi tidak termasuk daftar pasal yang dicabut sebagian.

- **Pasal 116:** mesin perkakas dan produksi meliputi antara lain mesin asah, poles/pelicin, tuang/cetak, tempa/pres, pon, penghancur, penggiling/penumbuk, bor, frais, bubut, potong/tekuk plat, mesin kayu, ayak/pemisah, penyaring pasir, pintal/tenun, jahit, pengisi, dan mesin sejenis. Operator diklasifikasikan kelas II dan kelas I.
- **Pasal 117 ayat (2):** operator kelas I harus berpendidikan minimal SLTA/sederajat dan/atau memiliki pengalaman paling sedikit lima tahun membantu pengoperasian di bidangnya, sehat menurut keterangan dokter, berusia minimal 23 tahun, dan memiliki Lisensi K3.
- **Pasal 117 ayat (3):** operator kelas II dapat ditingkatkan menjadi kelas I jika memiliki pengalaman sebagai operator sesuai kelasnya minimal dua tahun terus-menerus dan lulus uji sesuai kualifikasi.
- **Pasal 125 ayat (1):** operator mesin perkakas dan produksi kelas I berwenang mengoperasikan mesin perkakas dan produksi berbasis komputer kontrol numerik (CNC). Kelas II berwenang mengoperasikan mesin konvensional.
- **Pasal 127:** operator memeriksa kondisi dan alat pengaman sebelum operasi, bertanggung jawab atas pengoperasian aman, tidak meninggalkan tempat pengoperasian selama mesin hidup, menghentikan dan melaporkan bila alat pengaman/perlengkapan rusak, serta mematuhi tindakan pengamanan.

### Materi dan risiko yang relevan

Permenaker 38/2016 menetapkan persyaratan keselamatan mesin dan kewajiban operator, tetapi tidak menetapkan durasi JP/hari pembinaan Operator Mesin Perkakas dan Produksi Kelas I. Area pembelajaran ringkas dapat meliputi:
- dasar K3 dan peraturan pesawat tenaga dan produksi;
- pengenalan jenis mesin perkakas/produksi serta prinsip kerja CNC;
- sistem kendali, alat pengaman, pelindung titik operasi, dan penghenti darurat;
- pemeriksaan pra-operasi, pengoperasian, pemantauan, dan penghentian aman;
- identifikasi bahaya mekanis, listrik, serpihan/debu, dan bahan yang digunakan;
- troubleshooting dasar, pemeliharaan, pengamanan sebelum perbaikan, serta JSA.

### Pembanding sumber eksternal

- Indo Safe Academy, Operator Mesin Perkakas dan Produksi Kelas I: https://indosafeacademy.co.id/pelatihan/operator-mesin-perkakas-dan-produksi-kelas-i
- Gaharu Safety Solution, Operator Mesin Perkakas & Produksi Kelas I (CNC): https://www.safetygroup.id/2023/03/operator-mesin-perkakas-produksi-kelas_30.html

Outline eksternal membantu memetakan topik seperti dasar K3, regulasi, mesin, kelistrikan, B3, alat pengaman, troubleshooting, pemeliharaan, alat kontrol otomatis, JSA, praktik CNC, dan evaluasi. Durasi 5 hari/50 JP yang tercantum salah satu penyedia bukan durasi resmi yang ditetapkan Permenaker 38/2016 dan tidak boleh dipindahkan sebagai durasi Adyuta. Harga, jadwal, metode, lokasi, instruktur, fasilitas, dan persyaratan administrasi penyedia tidak diadopsi.

### Keputusan konten master Adyuta

- Gunakan nama whitelist “Operator PTP I” dan jelaskan padanan bidangnya sebagai Operator Mesin Perkakas dan Produksi Kelas I. Kandidat sumber memakai istilah “Kelas 1 (Otomatis)”, tetapi istilah otomatis bukan nomenklatur kelas hukum; Pasal 125 mengatur kewenangan kelas I pada mesin CNC.
- Fokuskan kewenangan pada pengoperasian mesin CNC sesuai Pasal 125; jangan menyebut kelas I berwenang mengoperasikan seluruh mesin produksi tanpa batas.
- Pisahkan persyaratan formal operator dari administrasi pendaftaran kelas.
- Jelaskan bahwa peningkatan dari kelas II ke kelas I mensyaratkan pengalaman dua tahun terus-menerus dan lulus uji.
- Jangan mencantumkan durasi resmi karena tidak ditetapkan dalam Permenaker 38/2016.
- Ringkas materi menjadi 5–7 kelompok dan jangan menyalin daftar mesin yang panjang secara verbatim.
- Jadwal, biaya, metode, lokasi, instruktur, dan dokumen pendaftaran Adyuta tetap perlu konfirmasi internal.

**Status:** padanan regulasi paling kuat telah teridentifikasi dan riset selesai untuk penyusunan master ringkas. Nama katalog “PTP I” tetap dipertahankan, dengan penjelasan eksplisit mengenai padanan operator mesin perkakas dan produksi kelas I.


## Audit regulasi dan padanan kedelapan: Operator PTP II

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Operator PTP II  
**Slug Adyuta:** `operator-ptp-ii`  
**Kandidat sumber Pusattraining:** `betracom/pusattraining/src/content/trainings/operator-mesin-produksi-perkakas-kelas-2.md`  
**Padanan regulasi:** Operator Mesin Perkakas dan Produksi Kelas II dalam Permenaker 38/2016.

### Keputusan padanan dan batas istilah

Kandidat Pusattraining memakai nomenklatur “Kelas 2 (Manual)”. Istilah “manual” merupakan label program penyelenggara, bukan nama klasifikasi hukum. Permenaker 38/2016 membagi operator mesin perkakas dan produksi menjadi kelas II dan kelas I; Pasal 125 ayat (2) menetapkan kewenangan kelas II untuk mengoperasikan mesin perkakas dan produksi konvensional. Karena itu, padanan katalog yang paling konsisten untuk Operator PTP II adalah **Operator Mesin Perkakas dan Produksi Kelas II**. Jangan menganggap setiap mesin manual otomatis masuk kelas II tanpa memeriksa jenis mesin dan tugasnya.

### Regulasi dan kualifikasi formal

Rujukan utama adalah Permenaker Nomor 38 Tahun 2016 tentang K3 Pesawat Tenaga dan Produksi. Status JDIH BPK mencatat peraturan masih berlaku dengan pencabutan sebagian oleh Permenaker 11/2026 pada pasal-pasal tertentu; ketentuan operator mesin perkakas dan produksi Pasal 116–127 tidak termasuk daftar pasal yang dicabut sebagian.

- **Pasal 117 ayat (1):** operator kelas II harus berpendidikan minimal SLTP/sederajat dan/atau memiliki pengalaman paling sedikit tiga tahun membantu pengoperasian di bidangnya; sehat menurut keterangan dokter; berusia minimal 21 tahun; dan memiliki Lisensi K3.
- **Pasal 125 ayat (2):** operator mesin perkakas dan produksi kelas II berwenang mengoperasikan mesin perkakas dan produksi konvensional.
- **Pasal 117 ayat (3):** operator kelas II dapat ditingkatkan menjadi kelas I setelah memiliki pengalaman sebagai operator sesuai kelasnya minimal dua tahun terus-menerus dan lulus uji sesuai kualifikasi. Peningkatan bukan otomatis.
- **Pasal 127:** operator wajib memeriksa kondisi dan alat pengaman sebelum operasi, bertanggung jawab atas pengoperasian aman, tidak meninggalkan tempat pengoperasian selama mesin hidup, menghentikan dan melaporkan bila alat pengaman/perlengkapan rusak, serta mematuhi tindakan pengamanan.

### Ruang lingkup materi dan durasi

Permenaker 38/2016 tidak menetapkan durasi JP/hari pembinaan Operator Mesin Perkakas dan Produksi Kelas II. Area pembelajaran ringkas:
- dasar K3 dan peraturan pesawat tenaga dan produksi;
- jenis, fungsi, dan prinsip kerja mesin perkakas/produksi konvensional;
- sistem kendali, alat pengaman, pelindung titik operasi, dan penghenti darurat;
- pemeriksaan pra-operasi, prosedur pengoperasian, pemantauan, dan penghentian aman;
- identifikasi bahaya mekanis, listrik, material, dan lingkungan kerja;
- troubleshooting dasar, pelaporan, pemeliharaan, dan pengamanan sebelum perbaikan.

Kandidat sumber mencantumkan durasi empat hari serta metode blended, tetapi ini informasi penyelenggara, bukan durasi yang ditetapkan Permenaker dan bukan informasi kelas Adyuta. Harga, jadwal, metode, lokasi, fasilitas, instruktur, dan dokumen pendaftaran sumber tidak diadopsi.

### Keputusan konten master Adyuta

- Gunakan nama whitelist “Operator PTP II” dan jelaskan padanannya sebagai Operator Mesin Perkakas dan Produksi Kelas II.
- Terangkan bahwa istilah “Manual” pada sumber merupakan label penyelenggara; kewenangan hukum kelas II adalah mesin perkakas/produksi konvensional.
- Bedakan persyaratan formal operator (SLTP dan/atau pengalaman 3 tahun, sehat, usia minimal 21 tahun, Lisensi K3) dari administrasi pendaftaran kelas.
- Jelaskan jalur peningkatan ke kelas I memerlukan pengalaman dua tahun terus-menerus dan lulus uji.
- Jangan mencantumkan durasi resmi karena tidak ditetapkan Permenaker 38/2016.
- Jadwal, biaya, metode, lokasi, instruktur, dan persyaratan administrasi Adyuta tetap perlu konfirmasi internal.

**Status:** kandidat sumber dan padanan regulasi telah diaudit; riset selesai untuk penyusunan master ringkas.


## Audit regulasi dan kandidat kesembilan: Petugas Damkar Kelas A

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Petugas Damkar Kelas A  
**Slug:** `petugas-damkar-kelas-a`  
**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/damkar-kelas-a.md`  
**Status padanan:** kandidat kuat untuk topik Paket A / Tingkat Ahli Madya; nomenklatur katalog Adyuta dipertahankan dengan penjelasan padanan formal.

### Temuan nomenklatur — jangan samakan kelas dengan jenis bahaya kebakaran

Kepmenaker KEP.186/MEN/1999 membedakan empat peran dalam unit penanggulangan kebakaran (Pasal 5): petugas peran kebakaran, regu penanggulangan kebakaran, koordinator unit, dan Ahli K3 Spesialis Penanggulangan Kebakaran. Lampiran III memetakan tingkat D sebagai pemimpin petugas peran kebakaran, C sebagai regu penanggulangan kebakaran, B sebagai koordinator unit, dan A sebagai Ahli K3 Spesialis Penanggulangan Kebakaran. Lampiran II menyebut Paket A sebagai kursus teknis Tingkat Ahli Madya. Karena itu, Kelas A bukan sekadar tingkat teknik pemadaman yang lebih tinggi.

### Regulasi utama dan status

JDIH Kemnaker mencatat Kepmenaker KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja berstatus **berlaku**. Keputusan ini ditetapkan 29 September 1999. Rujukan:
- JDIH Kemnaker — metadata dan status: https://jdih.kemnaker.go.id/peraturan/detail/3122/keputusan-menteri-tenaga-kerja-nomor-186-tahun-1999
- Naskah resmi PDF: https://jdih.kemnaker.go.id/asset/data_puu/1999kmnaker186.pdf
- SE Menaker Nomor 13/MEN/XI/2015 — peningkatan pembinaan dan pengawasan K3 penanggulangan kebakaran: https://jdih.kemnaker.go.id/peraturan/detail/1184/surat-edaran-menteri-nomor-13-tahun-2015
- UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja: https://peraturan.bpk.go.id/Details/47618/uu-no-1-tahun-1970

### Peran, kewenangan, dan syarat formal

Pasal 10 Kepmenaker 186/1999 menetapkan tugas Ahli K3 Spesialis Penanggulangan Kebakaran, antara lain membantu mengawasi pelaksanaan peraturan, memberikan laporan kepada Menteri/pejabat yang ditunjuk, memimpin penanggulangan sebelum bantuan instansi berwenang tiba, menyusun program kerja, mengusulkan anggaran/sarana/fasilitas, dan berkoordinasi dengan instansi terkait. Wewenangnya mencakup memerintahkan penghentian atau menolak pekerjaan yang dapat menimbulkan kebakaran/peledakan serta meminta informasi penerapan syarat K3 kebakaran.

Syarat Pasal 10 ayat (2):
- sehat jasmani dan rohani;
- pendidikan minimal D3 teknik;
- bekerja pada perusahaan yang bersangkutan dengan masa kerja minimal lima tahun;
- telah mengikuti kursus teknis tingkat Dasar I, Dasar II, Ahli K3 Pratama, dan Ahli Madya; dan
- memiliki surat penunjukan dari Menteri atau pejabat yang ditunjuk.

Jangan menyederhanakan syarat menjadi “D3 + sertifikat D/C/B”. Ketentuan formal menyebut D3 **teknik**, pengalaman kerja lima tahun pada perusahaan yang bersangkutan, urutan pembinaan hingga Ahli Madya, dan surat penunjukan. Sertifikat kursus tidak sama dengan surat penunjukan.

### Kurikulum Paket A dan durasi

Lampiran II menetapkan Paket A (Tingkat Ahli Madya) sebanyak **60 jam pelajaran @45 menit**. Topik resmi meliputi pengembangan program K3, pola komunikasi industri, fire risk assessment, analisis biaya-manfaat keselamatan, perlindungan ledakan, sistem pengendalian asap, konstruksi bangunan, dampak lingkungan kebakaran, desain keselamatan kebakaran berbasis kinerja, pemodelan/simulasi kebakaran, audit internal, desain dan evaluasi keselamatan kebakaran, praktik kunjungan laboratorium uji api, kertas kerja, diskusi/ekspose, dan evaluasi.

Angka 60 JP adalah durasi kursus dalam kurikulum Lampiran II, bukan jadwal atau janji durasi kelas Adyuta. Pelaksanaan dan pembagian kegiatan angkatan Adyuta tetap harus dikonfirmasi.

### Audit kandidat Pusattraining

Berkas `damkar-kelas-a.md` diperiksa penuh. Kandidat menyebut Kelas A sebagai jenjang Ahli K3 Pemadam Kebakaran dan mencantumkan D3 serta sertifikat D/C/B. Topik yang dicantumkan banyak yang selaras dengan Lampiran II Paket A, termasuk fire risk assessment, performance-based design, pemodelan/simulasi, smoke control, dampak lingkungan, audit, praktik desain, dan uji api.

Tidak diadopsi: biaya Rp9.500.000, metode offline, tanggal/batch, lokasi, kontak Tiara, klaim fasilitas, dan fakta operasional penyelenggara. Persyaratan sumber diselaraskan kembali dengan rumusan Pasal 10; jangan mewarisi syarat pendidikan D3 tanpa penjelasan bahwa regulasi menyebut D3 teknik dan masa kerja lima tahun.

### Keputusan konten master Adyuta

- Pertahankan nama katalog whitelist “Petugas Damkar Kelas A”; jelaskan padanan formalnya sebagai Ahli K3 Spesialis Penanggulangan Kebakaran dan Paket A/Tingkat Ahli Madya.
- Buat 12 section dengan ID eksplisit dan component visual eksplisit pada setiap block.
- Pisahkan Tujuan Program dan Tujuan Pembelajaran.
- Ringkas kurikulum menjadi tujuh kelompok materi tanpa menghilangkan cakupan Lampiran II.
- Jelaskan kualifikasi formal Pasal 10 secara lengkap; bedakan dari administrasi kelas.
- Cantumkan 60 JP sebagai acuan kurikulum resmi, bukan durasi angkatan Adyuta.
- Jangan menjanjikan sertifikat atau surat penunjukan otomatis.
- Jadwal, metode, lokasi, biaya, dan administrasi Adyuta tetap perlu konfirmasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas.


## Audit regulasi dan kandidat kesepuluh: Petugas Damkar Kelas B

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Petugas Damkar Kelas B  
**Slug:** `petugas-damkar-kelas-b`  
**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/damkar-kelas-b.md`  
**Status padanan:** topik kandidat berguna, tetapi istilah peran “Ketua Regu” tidak sesuai pemetaan resmi tingkat B. Gunakan Koordinator Unit Penanggulangan Kebakaran dan Paket B/Tingkat Ahli Pratama.

### Nomenklatur dan peran formal

Kepmenaker KEP.186/MEN/1999 Pasal 5 membedakan Petugas Peran Kebakaran, Regu Penanggulangan Kebakaran, Koordinator Unit Penanggulangan Kebakaran, dan Ahli K3 Spesialis Penanggulangan Kebakaran sebagai penanggung jawab teknis. Lampiran III memetakan tingkat D sebagai Pemimpin Petugas Peran Kebakaran, C sebagai Regu Penanggulangan Kebakaran, B sebagai Koordinator Unit Penanggulangan Kebakaran, dan A sebagai Ahli K3 Spesialis Penanggulangan Kebakaran.

Lampiran II menamai Paket B sebagai **Tingkat Ahli Pratama**. Jadi, nama katalog “Petugas Damkar Kelas B” perlu dijelaskan sebagai pembinaan Paket B/Tingkat Ahli Pratama yang berkaitan dengan peran Koordinator Unit, bukan Ketua Regu. “Ketua Regu” bukan padanan resmi tingkat B dalam keputusan ini.

### Regulasi utama dan status

JDIH Kemnaker mencatat Kepmenaker KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja berstatus **berlaku**:
- JDIH Kemnaker — metadata dan status: https://jdih.kemnaker.go.id/peraturan/detail/3122/keputusan-menteri-tenaga-kerja-nomor-186-tahun-1999
- Naskah resmi PDF: https://jdih.kemnaker.go.id/asset/data_puu/1999kmnaker186.pdf
- UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja: https://peraturan.bpk.go.id/Details/47618/uu-no-1-tahun-1970

### Tugas dan syarat Koordinator Unit (Pasal 9)

Tugas Koordinator Unit:
- memimpin penanggulangan kebakaran sebelum bantuan instansi berwenang tiba;
- menyusun program kerja dan kegiatan penanggulangan kebakaran; dan
- mengusulkan anggaran, sarana, serta fasilitas penanggulangan kebakaran kepada pengurus.

Syarat formal untuk ditunjuk sebagai Koordinator Unit:
- sehat jasmani dan rohani;
- pendidikan minimal SLTA;
- bekerja pada perusahaan yang bersangkutan dengan masa kerja minimal lima tahun; dan
- telah mengikuti kursus teknis penanggulangan kebakaran tingkat Dasar I (Paket D), Dasar II (Paket C), dan Ahli K3 Pratama (Paket B).

Pasal 9 tidak menyebut batas usia khusus. Jangan menambahkan batas usia dari persyaratan anggota Regu pada Pasal 8 untuk peran Koordinator Unit. Persyaratan formal penunjukan juga jangan disajikan seolah-olah semuanya merupakan dokumen administrasi pendaftaran kelas Adyuta.

### Kurikulum Paket B dan durasi

Lampiran II menetapkan Paket B/Tingkat Ahli Pratama sebanyak **60 jam pelajaran @45 menit**. Topik kurikulum:
1. Sistem pengawasan K3 dan kebijakan/program pengembangan pembinaan serta pengawasan.
2. Sistem manajemen K3 (dokumen 1999 merujuk Permenaker PER.05/MEN/1996; penyampaian saat ini harus memperhatikan regulasi SMK3 yang berlaku).
3. Konsep perencanaan sistem proteksi kebakaran: peraturan/standar proteksi dan penerapan 5R.
4. Teknik inspeksi: evaluasi potensi bahaya, penanganan benda/pekerjaan berbahaya, instalasi listrik dan penyalur petir, serta manajemen pengamanan kebakaran.
5. Sistem pelaporan kecelakaan dan kebakaran, analisis kasus, dan kewajiban pelaporan.
6. Asuransi kebakaran.
7. Perilaku manusia saat menghadapi kebakaran.
8. Manual tanggap darurat dan skenario latihan penanggulangan kebakaran terpadu.
9. Teknik pemeriksaan dan pengujian sistem proteksi kebakaran.
10. Praktik/kunjungan tempat kerja, diskusi/perumusan, dan evaluasi.

Angka 60 JP adalah durasi kursus pada kurikulum regulasi, bukan janji durasi angkatan Adyuta. Jadwal, pembagian praktik, dan metode penyelenggaraan Adyuta tetap perlu konfirmasi internal.

### Audit kandidat Pusattraining

Berkas `damkar-kelas-b.md` diperiksa penuh. Kandidat menyebut Kelas B sebagai Ketua Regu; ini harus dikoreksi berdasarkan Pasal 9 dan Lampiran III. Kandidat juga mencantumkan topik seperti sistem pengawasan/manajemen K3, perencanaan proteksi, inspeksi, pelaporan, asuransi, perilaku manusia, manual darurat, pemeriksaan/pengujian, praktik, dan evaluasi. Sebagian besar dapat dipetakan ke kurikulum Paket B, tetapi daftar master harus mengikuti Lampiran II, bukan klaim kurikulum penyedia.

Tidak diadopsi: metode offline, batch 8–14 Desember 2026, Hotel Ibis Jakarta Cawang, biaya, kontak Tiara, kuota, fasilitas, dan fakta operasional penyelenggara. Klaim pendidikan minimal SMA dipertahankan hanya sebagai bagian dari syarat formal Pasal 9; bukan otomatis daftar dokumen pendaftaran kelas.

### Keputusan konten master Adyuta

- Pertahankan nama whitelist “Petugas Damkar Kelas B”; jelaskan padanan Paket B/Tingkat Ahli Pratama dan Koordinator Unit Penanggulangan Kebakaran.
- Tegaskan bahwa “Ketua Regu” tidak sama dengan Koordinator Unit/Tingkat B.
- Buat 12 section dengan ID eksplisit dan component visual eksplisit.
- Pisahkan Tujuan Program dan Tujuan Pembelajaran.
- Ringkas kurikulum Lampiran II menjadi 7–8 kelompok bahasan tanpa menghilangkan substansi.
- Cantumkan 60 JP sebagai acuan regulasi, bukan durasi kelas Adyuta.
- Jelaskan syarat formal Pasal 9 dan bedakan dari administrasi pendaftaran.
- Jadwal, metode, lokasi, biaya, instruktur, dan batch Adyuta tetap tidak diisi tanpa konfirmasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas.


## Audit regulasi dan kandidat kesebelas: Petugas Damkar Kelas C

**Tanggal riset:** 11 Desember 2026  
**Program whitelist Adyuta:** Petugas Damkar Kelas C  
**Slug:** `petugas-damkar-kelas-c`  
**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/damkar-kelas-c.md`

### Nomenklatur dan peran formal

Kepmenaker KEP.186/MEN/1999 Pasal 5 membedakan Petugas Peran Kebakaran, Regu Penanggulangan Kebakaran, Koordinator Unit, dan Ahli K3 Spesialis Penanggulangan Kebakaran. Pasal 8 mengatur tugas serta persyaratan anggota Regu Penanggulangan Kebakaran. Pemetaan tingkat pada seri pembinaan menempatkan Kelas C sebagai Regu Penanggulangan Kebakaran dan Paket C sebagai kursus teknis Tingkat Dasar II. Istilah “Petugas Madya” yang dipakai kandidat adalah label penyedia; untuk akurasi regulasi, master menjelaskan padanan formal sebagai anggota Regu Penanggulangan Kebakaran.

### Regulasi utama dan status

JDIH Kemnaker mencatat Kepmenaker KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja berstatus **berlaku**:
- JDIH Kemnaker — metadata dan status: https://jdih.kemnaker.go.id/peraturan/detail/3122/keputusan-menteri-tenaga-kerja-nomor-186-tahun-1999
- Naskah resmi PDF: https://jdih.kemnaker.go.id/asset/data_puu/1999kmnaker186.pdf
- UU Nomor 1 Tahun 1970 tentang Keselamatan Kerja: https://peraturan.bpk.go.id/Details/47618/uu-no-1-tahun-1970

### Tugas Regu Penanggulangan Kebakaran (Pasal 8 ayat 1)

Tugas yang disebut regulasi:
- mengidentifikasi dan melaporkan faktor yang dapat menimbulkan bahaya kebakaran;
- memelihara sarana proteksi kebakaran;
- memberikan penyuluhan penanggulangan kebakaran tahap awal;
- membantu menyusun rencana tanggap darurat;
- memadamkan kebakaran;
- mengarahkan evakuasi orang dan barang;
- berkoordinasi dengan instansi terkait;
- memberikan pertolongan pertama pada kecelakaan;
- mengamankan seluruh lokasi tempat kerja; dan
- mengoordinasikan seluruh Petugas Peran Kebakaran.

### Persyaratan formal anggota Regu (Pasal 8 ayat 2)

- sehat jasmani dan rohani;
- usia minimal 25 tahun dan maksimal 45 tahun;
- pendidikan minimal SLTA; dan
- telah mengikuti kursus teknis penanggulangan kebakaran tingkat Dasar I (Paket D) dan tingkat Dasar II (Paket C).

Ini adalah persyaratan formal untuk dapat ditunjuk sebagai anggota Regu Penanggulangan Kebakaran. Jangan mengubahnya menjadi syarat administratif pendaftaran kelas Adyuta tanpa konfirmasi internal.

### Kurikulum Paket C (Lampiran II)

Paket C adalah Tingkat Dasar II dengan jumlah **60 jam pelajaran @45 menit**:
1. Peraturan perundang-undangan K3: kebijakan K3, UU 1/1970, sistem manajemen K3, dan norma K3 penanggulangan kebakaran.
2. Teknik pencegahan kebakaran: teori api/anatomi kebakaran, penyimpanan dan penanganan bahan mudah terbakar/meledak, serta pengendalian proses kerja, peralatan, instalasi, energi/panas.
3. Sistem instalasi deteksi, alarm, dan pemadam: deteksi/alarm, APAR, hidran, sprinkler, sistem pemadam kimia, dan fire safety equipment.
4. Sarana evakuasi: jalan lintas, koridor, tangga, helipad, dan tempat berkumpul.
5. Pemeliharaan, pemeriksaan, dan pengujian instalasi alarm, APAR, hidran, sprinkler, serta peralatan proteksi lain.
6. Fire Emergency Response Plan: organisasi sistem tanggap darurat, prosedur darurat kebakaran, dan pertolongan penderita gawat darurat.
7. Praktik pemadaman menggunakan APAR, hidran, dan penyelamatan.
8. Evaluasi.

Lampiran II menetapkan praktik pemadaman 16 JP dan evaluasi 4 JP; total seluruh Paket C 60 JP. Angka ini adalah acuan kurikulum regulasi, bukan janji durasi angkatan Adyuta.

### Sertifikat dan penyelenggara

Pasal 13 menyebut tenaga kerja yang telah mengikuti kursus teknis sesuai Pasal 12 berhak mendapat sertifikat yang ditandatangani Menteri atau pejabat yang ditunjuk. Pasal 14 menyebut kursus diselenggarakan oleh Perusahaan Jasa Pembinaan K3 yang telah ditunjuk. Master tidak menjanjikan sertifikat otomatis dari keikutsertaan pada program Adyuta; penyelenggaraan dan penerbitan sertifikat perlu mengikuti penunjukan serta ketentuan yang berlaku.

### Audit kandidat Pusattraining

Berkas `damkar-kelas-c.md` diperiksa penuh. Materi kandidat seperti regulasi K3, pencegahan kebakaran, deteksi/alarm, APAR/hidran/sprinkler, evakuasi, inspeksi/pengujian, Fire Emergency Response Plan, praktik, dan evaluasi dipakai sebagai petunjuk topik, lalu diverifikasi dan dipetakan ke Lampiran II Paket C. Label “Petugas Madya” tidak dijadikan nomenklatur formal utama.

Tidak diadopsi: metode offline, batch 2–8 Desember 2026, Hotel Ibis Jakarta Cawang, biaya, kontak Tiara, kuota, fasilitas, dan fakta operasional penyedia. Klaim pendidikan SMA/SLTA dan persyaratan lain hanya dipakai sejauh cocok dengan Pasal 8; usia 25–45 dan kursus Dasar I serta Dasar II ditambahkan sesuai teks regulasi.

### Keputusan konten master Adyuta

- Pertahankan nama whitelist “Petugas Damkar Kelas C”; jelaskan padanan formalnya sebagai anggota Regu Penanggulangan Kebakaran dan Paket C/Tingkat Dasar II.
- Buat 12 section dengan ID eksplisit dan component visual eksplisit.
- Pisahkan Tujuan Program dan Tujuan Pembelajaran.
- Ringkas kurikulum Lampiran II menjadi 7–8 kelompok materi.
- Cantumkan 60 JP sebagai acuan kurikulum regulasi, bukan durasi kelas Adyuta.
- Tampilkan persyaratan formal Pasal 8 lengkap, termasuk usia 25–45 tahun dan kursus Paket D serta C.
- Bedakan hak sertifikat menurut regulasi dengan janji sertifikasi penyelenggara; perhatikan Pasal 14 tentang PJK3 yang ditunjuk.
- Jadwal, metode, lokasi, biaya, instruktur, dan batch Adyuta tetap tidak diisi tanpa konfirmasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas.


---

## Petugas Damkar Kelas D — sumber dan pemetaan (2026-12-11)

### Sumber utama

- Kepmenaker KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja, JDIH Kemnaker: https://jdih.kemnaker.go.id/peraturan/detail/3122/keputusan-menteri-tenaga-kerja-nomor-186-tahun-1999
- Naskah resmi: https://jdih.kemnaker.go.id/asset/data_puu/1999kmnaker186.pdf
- Status pada halaman JDIH saat riset: **Berlaku**.

### Pemetaan peran dan syarat formal

Nama katalog Adyuta “Petugas Damkar Kelas D” dipetakan pada **Petugas Peran Kebakaran** menurut Pasal 5 huruf a dan Pasal 7. Lampiran III menyebut tingkat D sebagai Pemimpin Petugas Peran Kebakaran; istilah operasional tersebut tidak boleh menggantikan nomenklatur formal Pasal 7.

Tugas Pasal 7 ayat (1):
- mengidentifikasi dan melaporkan faktor yang dapat menimbulkan bahaya kebakaran;
- memadamkan kebakaran pada tahap awal;
- mengarahkan evakuasi orang dan barang;
- berkoordinasi dengan instansi terkait; dan
- mengamankan lokasi kebakaran.

Syarat untuk dapat ditunjuk menurut Pasal 7 ayat (2):
- sehat jasmani dan rohani;
- pendidikan minimal SLTP; dan
- telah mengikuti kursus teknis penanggulangan kebakaran tingkat Dasar I.

Jangan menyalin syarat SLTA dari program Kelas C atau persyaratan administrasi penyedia lain sebagai persyaratan formal Kelas D. Pasal 7 tidak mencantumkan batas usia.

### Kurikulum Paket D (Lampiran II)

Paket D adalah **Tingkat Dasar I**, total **25 jam pelajaran @45 menit**:
1. Norma K3 penanggulangan kebakaran: dasar K3 dan peraturan terkait (4 JP).
2. Manajemen penanggulangan kebakaran: dasar manajemen pengamanan kebakaran (2 JP).
3. Teori api dan anatomi kebakaran: teori api, prinsip pencegahan, dan teknik pemadaman (4 JP).
4. Pengenalan sistem proteksi kebakaran: proteksi pasif/kompartemenisasi dan proteksi aktif seperti APAR serta hidran (4 JP).
5. Prosedur darurat bahaya kebakaran: dasar prosedur menghadapi kebakaran / Fire Emergency Plan (2 JP).
6. Praktik pemadaman dengan APAR/hidran (6 JP).
7. Evaluasi (3 JP).

Angka 25 JP adalah kurikulum regulasi, bukan konfirmasi durasi angkatan Adyuta.

### Sertifikat dan penyelenggara

Pasal 13 menyebut peserta yang telah mengikuti kursus teknis sesuai Pasal 12 berhak mendapat sertifikat yang ditandatangani Menteri atau pejabat yang ditunjuk. Pasal 14 mengatur bahwa kursus diselenggarakan oleh Perusahaan Jasa Pembinaan K3 yang telah ditunjuk. Jangan menjanjikan sertifikat otomatis dari Adyuta tanpa verifikasi status penunjukan penyelenggara dan proses angkatan.

### Audit kandidat Pusattraining

Kandidat `betracom/pusattraining/src/content/trainings/damkar-kelas-d.md` diperiksa penuh sebagai peta topik. Materi dasar K3, manajemen kebakaran, teori api, proteksi pasif/aktif, prosedur darurat, dan praktik APAR/hidran disaring serta dicocokkan dengan Lampiran II.

Tidak diadopsi: label operasional penyedia sebagai fakta hukum, metode blended, jadwal/batch 2026, biaya, kontak, alamat, fasilitas, instruktur, dan dokumen administrasi. Klaim pendidikan SMA/SLTA pada materi kandidat tidak dipakai karena Pasal 7 ayat (2) menetapkan minimum SLTP.

### Keputusan konten master Adyuta

- Pertahankan nama whitelist “Petugas Damkar Kelas D”; jelaskan padanan formal Petugas Peran Kebakaran dan Paket D/Tingkat Dasar I.
- Buat 12 section dengan ID dan component eksplisit.
- Pisahkan Tujuan Program dan Tujuan Pembelajaran.
- Ringkas materi menjadi tujuh kelompok sesuai Lampiran II.
- Cantumkan 25 JP sebagai acuan kurikulum regulasi, bukan durasi kelas Adyuta.
- Tampilkan syarat formal Pasal 7 secara tepat: sehat jasmani/rohani, minimal SLTP, dan kursus Dasar I.
- Bedakan hak sertifikat menurut Pasal 13 dengan status penunjukan PJK3 menurut Pasal 14.
- Jadwal, metode, lokasi, biaya, instruktur, batch, dan administrasi Adyuta tetap perlu konfirmasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master ringkas.


---

## Petugas K3 Penyelamat Ruang Terbatas (Rescuer) — sumber dan pemetaan (2026-12-11)

### Sumber hukum dan standar utama

- Permenaker Nomor 11 Tahun 2023 tentang Keselamatan dan Kesehatan Kerja di Ruang Terbatas. JDIH Kemnaker: https://jdih.kemnaker.go.id/peraturan/detail/2412/peraturan-menteri-ketenagakerjaan-nomor-11-tahun-2023 — status JDIH: **Berlaku**.
- Kepmenaker Nomor 233 Tahun 2023 tentang Penetapan Jenjang Kualifikasi Nasional Indonesia Bidang K3. JDIH Kemnaker: https://jdih.kemnaker.go.id/peraturan/detail/2408/keputusan-menteri-ketenagakerjaan-nomor-233-tahun-2023 — status JDIH: **Berlaku**.
- Kepmenakertrans KEP.326/MEN/XII/2011 tentang SKKNI K3 Subbidang Bekerja di Ruang Terbatas. JDIH Kemnaker: https://jdih.kemnaker.go.id/peraturan/detail/872/keputusan-menakertrans-nomor-kep-326-men-xii-2011 — status JDIH: **Berlaku**.
- Naskah KEP.326/MEN/XII/2011: https://jdih.kemnaker.go.id/asset/data_puu/SKKNI%202011-326.pdf
- Naskah Kepmenaker 233/2023: https://jdih.kemnaker.go.id/asset/data_puu/KKNI_2023-233.pdf

### Pemetaan peran dan kualifikasi

Permenaker 11/2023 Pasal 1 angka 7 mendefinisikan Petugas K3 Penyelamat Ruang Terbatas sebagai pekerja/buruh yang ditunjuk pengurus untuk melakukan penyelamatan di ruang terbatas. Pasal 19 memasukkannya sebagai salah satu personel K3 ruang terbatas.

Kepmenaker 233/2023 Lampiran subbidang Bekerja di Ruang Terbatas, Jenjang Kualifikasi 6, secara eksplisit memetakan kemungkinan jabatan **Petugas Penyelamat Ruang Terbatas / rescuer ruang terbatas**. Aturan pengemasan jenjang ini menyebut 22 unit kompetensi. Cakupan peran meliputi tindakan tanggap darurat, P3K, penetapan sistem tanggap darurat, fasilitas penyelamatan, pengelolaan sistem kerja selamat, pengukuran atmosfer berbahaya, dan penggunaan SCBA.

KEP.326/MEN/XII/2011 adalah SKKNI untuk subbidang bekerja di ruang terbatas; antara lain memuat unit kompetensi memastikan penyediaan fasilitas penyelamatan. Gunakan Kepmenaker 233/2023 untuk pemetaan eksplisit jabatan rescuer pada KKNI level 6 dan Permenaker 11/2023 untuk tugas, kewenangan, kompetensi, serta lisensinya.

### Tugas dan kewenangan — Permenaker 11/2023 Pasal 28

Tugas Petugas K3 Penyelamat:
- melaksanakan ketentuan peraturan/standar K3 ruang terbatas;
- mengidentifikasi potensi bahaya ruang terbatas;
- melaporkan kondisi pekerjaan yang tidak aman kepada atasan langsung;
- bertanggung jawab atas kegiatan penyelamatan dan hasil pekerjaannya; dan
- membantu Pengawas Ketenagakerjaan dalam pemeriksaan ruang terbatas.

Kewenangan:
- melakukan penyelamatan pekerja/buruh yang bekerja di ruang terbatas; dan
- memberikan rekomendasi atas tindakan penyelamatan yang dilakukan.

### Sistem tanggap darurat

Pasal 17 Permenaker 11/2023 mengharuskan rencana tanggap darurat tertulis yang sekurang-kurangnya memuat identifikasi keadaan darurat, prosedur, daftar petugas P3K dan Petugas K3 Penyelamat, peralatan darurat, fasilitas P3K dan evakuasi, nomor kontak pihak terkait, serta denah dan jalur evakuasi korban ke fasilitas kesehatan. Rencana harus dijelaskan kepada pekerja, dilampirkan dalam Izin Masuk, dan dievaluasi sesuai kondisi.

### Kompetensi dan Lisensi K3

- Pasal 20: personel K3 harus memiliki kompetensi yang dibuktikan sertifikat kompetensi sesuai ketentuan dan SKKNI yang ditetapkan Menteri.
- Pasal 21: jika SKKNI bagi personel tertentu belum ditetapkan, surat keterangan telah mengikuti pembinaan K3 yang diterbitkan Direktur Jenderal dapat digunakan sesuai ketentuan pasal tersebut.
- Pasal 22: personel K3 wajib memiliki Lisensi K3. Persyaratan permohonan lisensi mencakup usia minimal 18 tahun, surat keterangan sehat untuk bekerja di ruang terbatas dari dokter, sertifikat kompetensi sesuai jenis/kualifikasi, dan pas foto 2x3 berlatar merah. Permohonan diajukan daring oleh pengusaha/pengurus/pejabat yang ditunjuk; lisensi berlaku lima tahun dan dapat diperpanjang.

Persyaratan lisensi tersebut **bukan otomatis persyaratan pendaftaran kelas**. Jangan menjanjikan bahwa mengikuti kelas Adyuta otomatis menghasilkan sertifikat kompetensi atau Lisensi K3. Status skema sertifikasi, lembaga sertifikasi, pembinaan, dan proses lisensi harus diverifikasi terpisah.

### Audit kandidat Pusattraining

Kandidat yang diperiksa penuh: `betracom/pusattraining/src/content/trainings/training-petugas-penyelamat-ruang-terbatas.md`.

Dipakai sebagai peta topik: regulasi dan dasar K3 ruang terbatas, izin kerja, rencana tanggap darurat, komunikasi, P3K, APD/SCBA, fasilitas penyelamatan, teknik evakuasi, dan evaluasi.

Tidak diadopsi sebagai fakta Adyuta: klaim durasi tiga hari, metode blended (dua hari daring/satu hari luring), pendidikan minimal SMU, pengalaman kerja dua tahun, dokumen administrasi penyedia, lokasi, biaya, jadwal, fasilitas, dan instruktur. Riset regulasi tidak menemukan ketentuan durasi/JP khusus kelas Adyuta. Pasal 22 mengatur persyaratan permohonan Lisensi K3, bukan persyaratan pendaftaran kursus.

Keputusan lama KEP.113/DJPPK/IX/2006 ditemukan sebagai pedoman teknis historis. Terminologi dan persyaratan lama tidak dipindahkan ke master sebagai ketentuan hukum terkini tanpa verifikasi terhadap Permenaker 11/2023 dan KKNI 233/2023.

### Keputusan konten master Adyuta

- Pertahankan nama whitelist “Petugas K3 Penyelamat Ruang Terbatas (Rescuer)”.
- Gunakan nomenklatur formal Permenaker 11/2023 dan pemetaan KKNI level 6.
- Bedakan rescuer dari entrant/attendant dan Teknisi K3 Ruang Terbatas.
- Susun 12 section dengan ID dan component eksplisit; pisahkan Tujuan Program dan Tujuan Pembelajaran.
- Materi berfokus pada bahaya, rencana tanggap darurat, komunikasi, fasilitas penyelamatan, APD/SCBA, P3K, evakuasi, dan evaluasi latihan.
- Jangan cantumkan durasi, metode, pendidikan/pengalaman minimal, biaya, jadwal, lokasi, atau klaim sertifikasi Adyuta sebelum ada verifikasi internal.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master konten.


---

## Supervisi Perancah — sumber dan pemetaan (2026-12-11)

### Sumber hukum dan standar

- Keputusan Direktur Jenderal Pembinaan Pengawasan Ketenagakerjaan Nomor KEP.74/PPK/XII/2013 tentang Lisensi K3 Bidang Supervisi Perancah. TemanK3 Kemnaker mencatat status **Berlaku**: https://temank3.kemnaker.go.id/page/perundangan_detail/45/0da51aa96944437f6907cf91a653e32e
- Salinan naskah KEP.74/PPK/XII/2013 yang memuat diktum dan lampiran: https://katigaku.top/wp-content/uploads/2018/12/5.-KEP-DIRJEN-PPK-No.-74-2013-SPV-PERANCAH.pdf
- Kepmenaker Nomor 46 Tahun 2022 tentang SKKNI Kategori Konstruksi Golongan Pokok Konstruksi Khusus Bidang Operasi Scaffolding. JDIH Kemnaker mencatat status **Berlaku** dan menyebut Kepmenaker 214/2017 dicabut: https://jdih.kemnaker.go.id/peraturan/detail/2235/keputusan-menaker-nomor-46-tahun-2022
- Naskah resmi SKKNI 46/2022: https://jdih.kemnaker.go.id/asset/data_puu/SKKNI%202022-046.pdf.pdf
- Permenaker Nomor 9 Tahun 2016 tentang K3 dalam Pekerjaan pada Ketinggian. JDIH Kemnaker mencatat status **Berlaku**: https://jdih.kemnaker.go.id/peraturan/detail/1210/peraturan-menteri-ketenagakerjaan-nomor-9-tahun-2016
- PER.01/MEN/1980 tentang K3 pada Konstruksi Bangunan. JDIH Kemnaker mencatat status **Berlaku**: https://jdih.kemnaker.go.id/peraturan/detail/3121/peraturan-menteri-ketenagakerjaan-nomor-1-tahun-1980
- Undang-Undang Nomor 1 Tahun 1970 tentang Keselamatan Kerja. JDIH Kemnaker mencatat status **Berlaku**: https://jdih.kemnaker.go.id/peraturan/detail/49/undang-undang-nomor-1-tahun-1970

### Ruang lingkup Supervisi Perancah — KEP.74/PPK/XII/2013

Diktum keputusan mengidentifikasi personel pengawas pekerjaan konstruksi perancah sebagai personel yang diserahi tugas/kewenangan pada pekerjaan supervisi. Lingkup Lisensi K3 Bidang Supervisi Perancah mencakup perencanaan, desain, pengawasan pekerjaan, dan inspeksi perancah sesuai ketentuan K3. Keputusan menyatakan lisensi berlaku **tiga tahun** dan dapat diperpanjang; pembinaan dapat dilaksanakan oleh PJK3 sebagaimana diatur dalam diktum keputusan.

Lampiran mencantumkan persyaratan peserta pembinaan:
- berbadan sehat;
- pendidikan minimal SLTA dengan pengalaman sekurang-kurangnya dua tahun di bidang perancah; dan
- telah mengikuti pembinaan Teknisi Perancah.

Lampiran menetapkan pembinaan sekurang-kurangnya **50 jam**, dengan rincian:
- Kelompok dasar: kebijakan/pengetahuan dasar K3 (2 jam) dan pembinaan/pengawasan norma K3 perancah (2 jam).
- Kelompok inti: jenis/perlengkapan perancah (6), rancang bangun (4), pemasangan/pembongkaran (4), inspeksi (3), dan sistem proteksi bahaya (3).
- Kelompok penunjang: identifikasi bahaya/penilaian/pengendalian risiko (2), bekerja di ketinggian (2), P3K dan rencana tanggap darurat (2).
- Evaluasi: ujian teori (2), laporan pekerjaan supervisi (3), dan praktik lapangan (15).

Angka 50 jam adalah acuan pembinaan pada lampiran KEP.74/2013, **bukan konfirmasi durasi atau jadwal kelas Adyuta**. Persyaratan peserta di atas adalah persyaratan pembinaan menurut keputusan, bukan daftar dokumen administrasi kelas yang telah dikonfirmasi Adyuta.

### Pemetaan ke SKKNI Operasi Scaffolding 2022

Kepmenaker 46/2022 menetapkan SKKNI bidang Operasi Scaffolding dan mencabut Kepmenaker 214/2017. Diktum KEDUA menyatakan SKKNI menjadi acuan penyusunan jenjang kualifikasi nasional, penyelenggaraan pendidikan/pelatihan, dan sertifikasi kompetensi; Diktum KETIGA mengatur pemberlakuan serta penyusunan jenjang oleh Menteri ESDM dan/atau kementerian/lembaga teknis terkait sesuai tugasnya.

Unit yang paling relevan untuk konten Supervisi Perancah:
- **F.43SCF00.016.3 — Mengawasi Proses Operasi Scaffolding:** memastikan pemasangan/pembongkaran dilakukan personel dengan izin kerja dan kompetensi sesuai, mengikuti prosedur, serta hasil pemasangan diperiksa sebelum pemeriksaan Inspektor.
- **F.43SCF00.017.2 — Memeriksa Hasil Pemasangan Scaffolding di Tempat Kerja:** menyiapkan format pemeriksaan; memeriksa posisi/stabilitas, rangka, ikatan/sambungan, lantai kerja, tangga, dan perlengkapan pengaman; memverifikasi hasil melalui scafftag; melakukan pemeriksaan periodik; dan mendokumentasikan laporan.
- Unit pendukung mencakup membaca gambar kerja, K3 scaffolding, komunikasi kerja, serta K3 bekerja di ketinggian pada scaffolding.

Pemetaan SKKNI ini dipakai sebagai acuan topik dan kompetensi. Jangan menyatakan seluruh unit tersebut otomatis merupakan paket sertifikasi kelas Adyuta atau mengklaim jenjang jabatan yang tidak terkonfirmasi untuk program ini.

### Kewajiban K3 pekerjaan pada ketinggian dan konstruksi

- Permenaker 9/2016 Pasal 15 mewajibkan pengusaha/pengurus memastikan pekerjaan pada ketinggian yang menggunakan perancah dan/atau tangga memenuhi persyaratan K3.
- PER.01/MEN/1980 memuat ketentuan perancah, antara lain penyediaan perancah yang sesuai dan aman, lantai papan yang kuat/rapat, pagar pengaman pada kondisi yang diatur, dan persyaratan khusus beberapa jenis perancah.
- UU 1/1970 menjadi landasan umum keselamatan kerja.

### Audit kandidat Pusattraining

Kandidat yang diperiksa penuh: `betracom/pusattraining/src/content/trainings/supervisi-k3-perancah.md`.

Dipakai sebagai peta topik: pengawasan perencanaan dan rancangan, komponen perancah, penilaian beban, pemasangan/pembongkaran, inspeksi, sistem proteksi bahaya, kerja di ketinggian, P3K/tanggap darurat, dan pelaporan. Topik dipetakan ulang ke KEP.74/2013 dan SKKNI 46/2022.

Tidak diadopsi sebagai fakta Adyuta: klaim durasi lima hari, metode blended, jadwal/batch, biaya, lokasi, platform, instruktur, fasilitas, serta detail administrasi penyelenggara. Informasi tersebut merupakan informasi penyedia sumber dan bukan bukti pelaksanaan angkatan Adyuta.

### Keputusan konten master Adyuta

- Pertahankan nama whitelist **Supervisi Perancah** dan slug `supervisi-perancah`.
- Bedakan fungsi supervisi dari Teknisi Perancah; peserta pembinaan supervisi menurut KEP.74/2013 telah mengikuti pembinaan teknisi perancah.
- Cantumkan persyaratan pembinaan yang tercantum dalam lampiran KEP.74/2013 secara jelas, tanpa mengarang daftar dokumen administrasi.
- Sajikan 50 jam sebagai acuan minimal pembinaan pada KEP.74/2013, bukan durasi kelas Adyuta.
- Materi menggabungkan kurikulum KEP.74/2013 dengan unit pengawasan/pemeriksaan SKKNI 46/2022.
- Jelaskan masa berlaku Lisensi K3 tiga tahun sesuai KEP.74/2013, tanpa menjanjikan penerbitan lisensi otomatis.
- Jadwal, biaya, metode, lokasi, instruktur, dan angkatan Adyuta tetap empty state sampai dikonfirmasi.

**Status:** riset regulasi dan audit kandidat selesai untuk penyusunan master.


## Audit program ke-15 — Teknisi K3 Deteksi Gas Ruang Terbatas (2026-12-11)

**Kandidat Pusattraining:** belum ditemukan padanan langsung. Materi CSE umum tidak boleh dianggap setara dengan kompetensi Teknisi Deteksi Gas. Materi disusun dari regulasi dan standar kompetensi resmi; sumber penyedia lain hanya boleh menjadi pembanding topik, bukan dasar klaim operasional.

### Rujukan dan pemetaan kompetensi

- **Permenaker 11/2023** adalah acuan utama. Pasal 1 angka 6 mendefinisikan Teknisi Deteksi Gas sebagai pekerja/buruh yang ditunjuk Pengurus untuk melakukan pengukuran dan pemantauan gas atmosfer berbahaya di ruang terbatas.
- **Pasal 12** mewajibkan pengujian sebelum pekerjaan dan selama pekerjaan; alat uji harus terkalibrasi sesuai standar teknis dan metode pengujian harus mengikuti standar teknis.
- **Pasal 19–21** mengatur personel dan pembuktian kompetensi. Pasal 20 mensyaratkan sertifikat kompetensi sesuai ketentuan; Pasal 21 mengatur mekanisme surat keterangan pembinaan apabila SKKNI untuk personel tertentu belum ditetapkan. Jangan mengubahnya menjadi persyaratan administrasi kelas tanpa konfirmasi.
- **Pasal 27** menetapkan tugas identifikasi bahaya, pelaporan kondisi tidak aman, pertanggungjawaban pekerjaan, serta kewenangan pengukuran atmosfer berbahaya dan pemberian rekomendasi.
- **Lampiran Permenaker 11/2023** memuat Formulir Bebas Gas Berbahaya. Formulir diterbitkan berdasarkan pengujian oleh Teknisi Deteksi Gas yang memiliki Lisensi K3, memuat identitas ruang/alat/kalibrasi dan hasil O2, BRDM, H2S, serta CO, dan masa berlakunya tidak lebih dari delapan jam sejak diterbitkan.
- **Kepmenaker 130/2018** menetapkan SKKNI Authorized Gas Tester untuk sektor jasa penunjang migas. Gunakan sebagai referensi kompetensi sektoral, bukan menyatakan seluruh Teknisi Deteksi Gas lintas industri otomatis berada pada skema AGT.
- **Kepmenaker 118/2024** memuat unit B.06KKK00.009.3 “Mengoperasikan Alat Uji Gas di Industri Migas”: menentukan alat, mengoperasikan, mencatat, melaporkan, dan mendokumentasikan hasil. Acuan ini spesifik industri migas.
- **SKKNI KEP.326/MEN/XII/2011** menyediakan referensi kompetensi ruang terbatas, termasuk pengawasan pengetesan gas atmosfer dan pemeriksaan penggunaan gas detector.

### Batas teknis penyusunan materi

- Bahas oksigen, gas/uap mudah terbakar, dan kontaminan beracun berdasarkan identifikasi bahaya serta proses di lokasi; jangan menganggap empat sensor standar selalu cukup.
- Ajarkan pemeriksaan fisik, baterai, sensor, selang/probe, status kalibrasi, dan pemeriksaan respons/bump test sesuai petunjuk produsen. Bump test bukan pengganti kalibrasi.
- Ajarkan pengambilan sampel dari luar ruang dan beberapa kedalaman/lokasi yang relevan; pertimbangkan waktu respons selang dan stratifikasi atmosfer.
- Urutan pengujian oksigen, gas mudah terbakar, lalu gas beracun dapat diajarkan sebagai praktik rujukan OSHA 1910.146, dengan penjelasan bahwa ketentuan Indonesia dan prosedur teknis yang berlaku tetap menjadi dasar.
- Jangan menampilkan satu angka batas aman universal untuk semua gas. Kriteria harus ditetapkan berdasarkan regulasi, NAB, standar teknis, jenis gas, sektor, dan prosedur perusahaan.
- Formulir bebas gas berbahaya tidak boleh digambarkan berlaku seharian; lampiran Permenaker menetapkan masa berlaku paling lama delapan jam.
- Keikutsertaan kelas tidak otomatis menjamin sertifikat kompetensi, surat keterangan pembinaan, Lisensi K3, atau penunjukan personel.

### Keputusan konten Adyuta

- Pertahankan nama whitelist **Teknisi K3 Deteksi Gas Ruang Terbatas** dan slug `teknisi-k3-deteksi-gas-ruang-terbatas`.
- Master disusun dengan 12 section dan 12 component eksplisit; tujuan program dan tujuan pembelajaran dipisah; materi teknis berbasis Pasal 12/27, lampiran formulir, dan standar kompetensi terkait.
- Jadwal, biaya, durasi, metode, lokasi, instruktur, dokumen administrasi, dan detail batch Adyuta tetap menunggu konfirmasi internal.
- Featured image masih memakai fallback generik; perlu aset visual deteksi gas ruang terbatas dan QA visual tersendiri.

**Status riset:** selesai untuk penyusunan master; status verifikasi build dan rendered HTML masih menunggu CI.


## Audit isi kandidat: Teknisi K3 Listrik (2026-12-11)

**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/teknisi-k3-listrik.md`, diperiksa penuh. Kandidat memuat 18 topik promosi/kurikulum dan data angkatan dari penyedia; hanya topik teknis yang relevan yang dipakai sebagai peta bahasan. Harga, tanggal, metode, lokasi, persyaratan administrasi, instruktur, dan CTA sumber tidak dipindahkan.

### Temuan regulasi dan kompetensi

- **Permenaker 12/2015 tentang K3 Listrik di Tempat Kerja** berstatus berlaku pada JDIH Kemnaker. Pasal 1 angka 17 mendefinisikan Teknisi K3 Listrik sebagai tenaga teknis yang memiliki keterampilan K3 listrik dan lisensi Menteri/pejabat yang ditunjuk. Pasal 6 ayat (3) secara khusus menyebut Teknisi K3 Listrik pada perusahaan atau PJK3 untuk pekerjaan pemasangan dan pemeliharaan.
- **Permenaker 33/2015** mengubah Pasal 10 Permenaker 12/2015 mengenai pemeriksaan dan pengujian. Jangan memperluas kewenangan teknisi pada Pasal 6 ayat (3) menjadi kewenangan pemeriksaan/pengujian formal.
- **Kepmenaker 131/2018** menetapkan SKKNI K3 Ketenagalistrikan dan berstatus berlaku di JDIH Kemnaker. Bagian pengertian membedakan: Ahli K3 Listrik mencakup perencanaan, pemasangan, pemeliharaan, pemeriksaan, dan pengujian; Teknisi K3 Listrik mencakup pemasangan dan pemeliharaan; Operator K3 Listrik mencakup pemasangan dan pemeliharaan instalasi pemanfaatan tenaga listrik. Dokumen ini memiliki 24 unit kompetensi lintas fungsi; jangan menganggap seluruh unit otomatis merupakan kewenangan atau paket wajib seorang teknisi.
- SKKNI 131/2018 memetakan kompetensi terkait pengelolaan risiko listrik, APD, pemasangan/pemeliharaan di pembangkitan, transmisi, distribusi dan IPTL, P3K pekerjaan listrik, penyalur petir, pembumian, ruang khusus, serta laporan K3/insiden.
- **KEP.48/PPK&K3/VIII/2015** adalah pedoman pembinaan Teknisi K3 Listrik yang dirujuk dalam SKKNI 131/2018. Salinan dokumen yang ditemukan di luar JDIH menunjukkan tujuan peningkatan pengetahuan dan keterampilan pemasangan/pemeliharaan, identifikasi bahaya, penyalur petir, ruang khusus, dan P3K. Karena salinan yang dibaca bukan host resmi JDIH, detail status administratif dan persyaratan penerapannya perlu dikonfirmasi kepada Kemnaker; jangan mengklaim persyaratan dua tahun pengalaman sebagai ketentuan hukum universal.
- **Permen ESDM 10/2021 tentang Keselamatan Ketenagalistrikan** mengatur keselamatan instalasi dan pemanfaat tenaga listrik. Pasal 5–6 mencakup kegiatan perencanaan, pembangunan/pemasangan, pemeriksaan/pengujian, pengoperasian, dan pemeliharaan; standar sektor ketenagalistrikan melengkapi aturan K3 di tempat kerja.
- **Permenaker 11/2026 tentang Tata Cara Pengawasan Ketenagakerjaan** pada Pasal 53 mencabut ketentuan tertentu tentang Pengawas Ketenagakerjaan spesialis bidang K3, termasuk rujukan Pasal 1 angka 13 dan Pasal 10 ayat (1) Permenaker 12/2015 serta Pasal 10 ayat (1) Permenaker 33/2015. Ini bukan pencabutan keseluruhan Permenaker 12/2015; JDIH masih mencantumkan Permenaker 12/2015 berstatus berlaku. Konten menghindari penyebutan kewenangan pengawas spesialis yang telah dicabut.
- P3K kecelakaan listrik harus mengutamakan keselamatan penolong: jangan menyentuh korban sebelum sumber listrik diputus/dipastikan aman, lakukan aktivasi bantuan darurat, dan lakukan pertolongan sesuai kompetensi/pelatihan.

### Keputusan konten Adyuta

- Pertahankan nama whitelist **Teknisi K3 Listrik** dan slug `teknisi-k3-listrik`.
- Master memiliki 12 block dengan 12 component eksplisit dan 12 ID section unik; tujuan program dan tujuan pembelajaran dipisah; 14 pokok materi disusun dengan batas lingkup teknisi.
- Materi memuat prosedur isolasi energi/LOTO dan verifikasi bebas tegangan sebagai elemen praktik keselamatan, bukan petunjuk teknis untuk bekerja pada instalasi bertegangan.
- Tidak menetapkan pengalaman dua tahun sebagai syarat universal, tidak menjanjikan Lisensi K3 otomatis, dan tidak mengatribusikan seluruh unit SKKNI kepada kewenangan teknisi.
- Jadwal, biaya, durasi, metode, lokasi, instruktur, dokumen administrasi, dan batch Adyuta tetap menunggu konfirmasi internal.
- Featured image masih fallback generik; perlu aset visual pekerjaan teknisi listrik yang relevan dan QA visual.

**Status riset dan verifikasi:** selesai. Workflow run `48764303200` (run #281) pada commit master yang telah diperbaiki berstatus `success`, termasuk check/build dan rendered HTML tests.


---

## Audit isi kandidat: Teknisi K3 Ruang Terbatas (CSE) (2026-12-11)

**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/training-k3-bahaya-confined-space.md`, diperiksa penuh. Berkas berjudul “Teknisi K3 Ruang Terbatas” dan memuat pokok bahasan regulasi, identifikasi bahaya, penilaian risiko, izin masuk, pengujian atmosfer, isolasi energi, ventilasi, APD, komunikasi, dan prosedur kerja aman. Data promosi, gambar eksternal, jadwal/batch, durasi, metode blended, biaya, lokasi, instruktur, kontak, dan administrasi penyedia tidak dipindahkan menjadi fakta Adyuta.

### Temuan regulasi dan batas kewenangan

- **Permenaker 11/2023 tentang K3 di Ruang Terbatas** berstatus berlaku pada JDIH Kemnaker dan JDIH BPK, dengan catatan pencabutan sebagian oleh Permenaker 11/2026 pada ketentuan tertentu terkait pengawasan. Pasal 1 angka 5 mendefinisikan Teknisi K3 Ruang Terbatas sebagai pekerja/buruh yang ditunjuk Pengurus untuk melaksanakan pekerjaan di ruang terbatas.
- **Pasal 19–20** mengatur tiga personel K3: Teknisi K3 Ruang Terbatas, Teknisi Deteksi Gas Ruang Terbatas, dan Petugas K3 Penyelamat Ruang Terbatas. Kompetensi personel harus dibuktikan dengan sertifikat kompetensi sesuai ketentuan dan SKKNI yang ditetapkan Menteri.
- **Pasal 22** mensyaratkan Lisensi K3 bagi personel pada Pasal 19. Permohonan diajukan oleh Pengusaha/Pengurus atau pejabat yang ditunjuk, dengan dokumen termasuk usia minimal 18 tahun, surat keterangan sehat untuk bekerja di ruang terbatas, sertifikat kompetensi sesuai jenis/kualifikasi, dan pas foto 2x3 berlatar merah. Persyaratan ini adalah persyaratan permohonan lisensi, bukan otomatis persyaratan pendaftaran kelas. Lisensi diterbitkan oleh Direktur Jenderal setelah verifikasi dan berlaku lima tahun.
- **Pasal 26** menetapkan tugas teknisi: melaksanakan ketentuan K3/standar, mengidentifikasi potensi bahaya, melaporkan kondisi tidak aman, bertanggung jawab atas pekerjaan, dan membantu pemeriksaan oleh Pengawas Ketenagakerjaan. Kewenangannya meliputi pemasangan, perakitan, pemeliharaan, perawatan, perbaikan, dan/atau pemeriksaan rangkaian/instalasi/perlengkapan/peralatan/komponen di ruang terbatas, serta tindakan korektif atau rekomendasi penghentian pekerjaan bila ditemukan potensi bahaya keadaan darurat.
- **Batas personel harus tegas:** Pasal 27 memberi kewenangan pengukuran Gas Atmosfer Berbahaya dan rekomendasi hasil pengukuran kepada Teknisi Deteksi Gas Ruang Terbatas. Pasal 28 memberi kewenangan penyelamatan kepada Petugas K3 Penyelamat Ruang Terbatas. Pasal 7–8 mengatur Izin Masuk diberikan Penanggung Jawab Area setelah pemeriksaan kesesuaian syarat K3 oleh Ahli K3. Teknisi CSE tidak boleh dipresentasikan sebagai otomatis berwenang menerbitkan izin, melakukan pengujian gas, atau menjadi rescuer.
- **KEP.326/MEN/XII/2011** menetapkan SKKNI Bekerja di Ruang Terbatas dan berstatus berlaku pada JDIH Kemnaker. SKKNI membedakan Teknisi Ruang Terbatas (TRT), Ahli Muda, Ahli Madya, dan Ahli Utama. Kualifikasi teknisi berfokus pada penerapan K3 saat pekerjaan di ruang terbatas. Paket unit TRT meliputi regulasi, kontribusi JSA, APD, LOTO, ventilasi, penilaian perubahan kondisi, komunikasi, kontribusi izin kerja, pekerjaan sesuai prosedur, APAR, P3K, dan tanggap darurat.
- SKKNI 326/2011 mencantumkan pengalaman kerja sebagai operator teknik minimal tiga tahun serta persyaratan kesehatan yang ditentukan sebagai syarat keahlian Teknisi Ruang Terbatas. Jangan mengubahnya menjadi persyaratan administrasi universal setiap kelas; penerapan untuk skema sertifikasi/penerimaan peserta harus dikonfirmasi dengan LSP dan instansi terkait.
- Permenaker 11/2023 Pasal 12 mengatur pengujian atmosfer sebelum dan selama pekerjaan menggunakan alat terkalibrasi dan metode sesuai standar teknis. Konten CSE membahas pemahaman dan koordinasi pengujian, bukan memberikan kewenangan pengukuran yang secara khusus diatur untuk Teknisi Deteksi Gas.

### Keputusan konten Adyuta

- Pertahankan nama whitelist **Teknisi K3 Ruang Terbatas (CSE)** dan slug `teknisi-k3-ruang-terbatas-cse`.
- Master dibuat dengan 12 block, 12 component eksplisit, dan 12 ID section unik; Tujuan Program dan Tujuan Pembelajaran dipisah.
- Materi menekankan identifikasi bahaya, JSA, izin masuk sebagai proses yang harus dipahami/didukung teknisi, LOTO, ventilasi, koordinasi pengujian atmosfer, komunikasi, APD, pelaksanaan pekerjaan teknis, perubahan kondisi, tindakan korektif, dan pelaporan.
- Materi membedakan kewenangan teknisi dari Teknisi Deteksi Gas, Petugas K3 Penyelamat, Ahli K3, dan Penanggung Jawab Area. Tidak menjanjikan sertifikat kompetensi atau Lisensi K3 otomatis.
- Tidak mengadopsi klaim sumber mengenai durasi, metode blended, jadwal, batch, biaya, lokasi, instruktur, maupun administrasi. Detail operasional kelas Adyuta tetap menunggu konfirmasi internal.
- Featured image masih memakai fallback generik; perlu aset visual teknisi CSE yang relevan dan QA visual.


**Verifikasi implementasi:** master dibuat pada commit `ab31209`, deskripsi diperbaiki pada `048d162`, dan fixture dirampungkan pada `5eccb26`. Workflow run `48766659494` (run #294) sukses untuk unit tests, check/build, rendered HTML tests, dan smoke test. Cakupan fixture 17 master dengan 203 ID section.


---

## Audit isi kandidat: Teknisi Perancah (2026-12-11)

**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/teknisi-k3-perancah.md`, diperiksa penuh. Kandidat memuat bahasan dasar perancah, jenis dan komponen, standar teknis, pemeriksaan, penilaian beban, pemasangan/pembongkaran, bahaya pekerjaan di ketinggian, dan praktik lapangan. Kandidat juga memuat durasi empat hari, metode blended, lokasi, biaya/jadwal, persyaratan pendidikan dan administrasi, serta klaim sertifikat/lisensi dari penyedia. Semua fakta operasional tersebut tidak dipindahkan ke Adyuta karena bukan bukti penyelenggaraan angkatan Adyuta.

### Temuan regulasi dan kompetensi

- **Kepmenaker Nomor 46 Tahun 2022** menetapkan SKKNI Kategori Konstruksi, Golongan Pokok Konstruksi Khusus Bidang Operasi Scaffolding dan berstatus berlaku pada JDIH Kemnaker. Keputusan ini mencabut Kepmenaker 214 Tahun 2017. SKKNI menjadi acuan penyusunan jenjang kualifikasi, pendidikan/pelatihan, dan sertifikasi kompetensi.
- SKKNI memuat unit F.43SCF00.008.3 (K3 scaffolding), F.43SCF00.009.3 (komunikasi di tempat kerja), F.43SCF00.010.3 (K3 bekerja di ketinggian pada scaffolding), F.43SCF00.012.3 (persiapan lokasi), F.43SCF00.013.3 (memasang simple scaffold), F.43SCF00.014.3 (memasang complex scaffold), dan F.43SCF00.015.2 (membongkar scaffolding).
- Batas kompetensi sistem harus dijelaskan. Pada unit F.43SCF00.013.3, simple scaffold adalah sistem sederhana berisiko dan berkekompleksan rendah pada landasan normal/rata; kewenangan operasi diberikan kepada scaffolder tingkat dasar/level 2 dan tingkat lanjut/level 1. Pada unit F.43SCF00.014.3, complex scaffold adalah sistem lanjutan yang tidak memenuhi kriteria simple scaffold dan kewenangan operasinya hanya untuk scaffolder tingkat lanjut/level 1.
- SKKNI memisahkan unit pemasangan/pembongkaran dari F.43SCF00.016.3 (mengawasi proses operasi scaffolding) dan F.43SCF00.017.2 (memeriksa hasil pemasangan scaffolding). Unit pemeriksaan hasil pemasangan mencakup verifikasi/penetapan kelayakan, scafftag, dan pemeriksaan periodik. Karena itu, master Teknisi Perancah tidak mengatribusikan kewenangan supervisi, inspeksi formal, persetujuan kelayakan, atau pemasangan scafftag secara otomatis kepada teknisi.
- **PER.01/MEN/1980** tentang K3 pada Konstruksi Bangunan berstatus berlaku pada JDIH Kemnaker. Pasal 1 mendefinisikan perancah sebagai platform/peralatan sementara untuk menopang tenaga kerja, bahan, dan alat pada pekerjaan konstruksi termasuk pemeliharaan dan pembongkaran. Pasal 12–13 mengatur penyediaan perancah yang sesuai dan aman serta lantai papan yang kuat/rapat; pagar pengaman diwajibkan pada kondisi yang diatur.
- **Permenaker 9/2016** tentang K3 dalam Pekerjaan pada Ketinggian berstatus berlaku. Aturan ini dipakai sebagai acuan pengendalian risiko kerja pada ketinggian, bukan sebagai pengganti SKKNI Operasi Scaffolding.
- **Keputusan Dirjen PHI dan Wasnaker Nomor 20/DJPPK/VI/2004** tentang Sertifikasi Kompetensi K3 Bidang Konstruksi Bangunan tercatat berstatus berlaku pada TemanK3 Kemnaker. Naskah lengkap/diktum yang dapat memastikan rincian persyaratan dan keluaran khusus Teknisi Perancah tidak berhasil diverifikasi; master tidak mengarang persyaratan pendidikan, pengalaman, masa berlaku, atau lisensi berdasarkan keputusan tersebut.
- **KEP.74/PPK/XII/2013** berjudul Lisensi K3 Bidang Supervisi Perancah dan berstatus berlaku pada TemanK3 Kemnaker. Keputusan ini adalah acuan jenjang supervisi, bukan dasar menyamakan teknisi dan supervisor. Lampirannya mensyaratkan peserta pembinaan supervisi telah mengikuti pembinaan Teknisi Perancah. Persyaratan pembinaan supervisi tidak boleh dipindahkan menjadi persyaratan masuk kelas Teknisi Perancah.

### Keputusan konten Adyuta

- Pertahankan nama whitelist **Teknisi Perancah** dan slug `teknisi-perancah`.
- Master dibuat dengan 12 block, 12 component eksplisit, 12 ID section unik, tujuan program dan tujuan pembelajaran terpisah, serta tujuh kelompok materi pokok yang diperinci menjadi 12 bahasan.
- Materi menekankan pembacaan gambar/instruksi, persiapan lokasi dan landasan, material/komponen, K3 dan kerja di ketinggian, pemasangan simple/complex scaffold sesuai tingkat kompetensi, pemeliharaan dasar, pembongkaran, komunikasi, dan pelaporan.
- Batas peran dibuat eksplisit: teknisi melaksanakan pekerjaan teknis sesuai kompetensi; supervisi operasi dan pemeriksaan hasil pemasangan/penetapan kelayakan merupakan unit kompetensi yang berbeda.
- Tidak menetapkan pendidikan minimal, pengalaman kerja, durasi empat hari, metode blended, biaya, lokasi, instruktur, administrasi, sertifikat, atau Lisensi K3 sebagai fakta Adyuta. Detail kelas dan skema pembinaan/sertifikasi harus dikonfirmasi.
- Featured image masih memakai fallback generik; perlu aset visual teknisi perancah yang kontekstual dan visual QA.

**Status riset dan verifikasi:** selesai. Workflow run `48767588141` (run #303) pada commit fixture `9d8c0ed` sukses; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Fixture mencakup 18 master dengan **215 ID section**.


---

## Audit regulasi dan penyusunan master: TKBT I (2026-12-11)

**Kandidat sumber:** audit mapping sebelumnya tidak menemukan berkas TKBT I yang sesuai. Berkas TKBT II (training-tkbt-2.md) dan TKPK I (training-tkpk-1.md) diperiksa sebagai pembanding nomenklatur, tetapi tidak dijadikan template isi. Materi TKBT I disusun dari ketentuan resmi.

### Temuan regulasi dan batas kualifikasi

- **Permenaker Nomor 9 Tahun 2016** tentang K3 dalam Pekerjaan pada Ketinggian berstatus berlaku pada JDIH Kemnaker.
- Pasal 35–36 menempatkan TKBT I sebagai salah satu kualifikasi tenaga kerja bangunan tinggi. TKBT I bekerja pada lantai kerja tetap dan/atau sementara; tugasnya menggunakan perlindungan jatuh berupa jala, bantalan, atau tali pembatas gerak (*work restraint*), serta bergerak menuju/meninggalkan lantai kerja menggunakan tangga.
- TKBT II pada Pasal 37 memiliki lingkup tambahan pergerakan horizontal/vertikal pada struktur bangunan dan pekerjaan pada posisi/tempat kerja miring. Lingkup tersebut tidak boleh dipindahkan ke TKBT I.
- TKBT (tenaga kerja bangunan tinggi) berbeda dari TKPK/tenaga kerja pada ketinggian yang memiliki ruang lingkup tambahan akses tali (*rope access*) sesuai jenjang. Master TKBT I tidak menjanjikan kompetensi akses tali, penyelamatan teknis, perancangan angkur, atau kewenangan TKBT II.
- Lampiran Permenaker 9/2016 menetapkan persyaratan kualifikasi TKBT I: mampu membaca, menulis, dan matematika sederhana; sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja di ketinggian; serta lulus evaluasi pembinaan TKBT I. Persyaratan ini tidak sama dengan persyaratan administrasi pendaftaran kelas.
- Kurikulum Lampiran E menetapkan total **10 JP**: peraturan K3 pekerjaan pada ketinggian (2 JP); karakteristik lantai kerja tetap/sementara (2 JP); alat pencegah dan penahan jatuh kolektif serta alat pembatas gerak (2 JP); prinsip faktor jatuh (1 JP); teori/praktik penggunaan tangga (1 JP); evaluasi teori (1 JP); dan evaluasi praktik (1 JP).
- Lampiran juga menetapkan materi dasar disampaikan oleh tenaga pembina dari Kemnaker/dinas ketenagakerjaan, materi inti dan penunjang oleh instruktur yang terdaftar, serta 1 JP setara 45 menit. Ketentuan penyelenggaraan dan penerbitan sertifikat pembinaan/Lisensi K3 mengikuti prosedur yang berlaku; keikutsertaan kelas tidak menjamin lisensi otomatis.
- **Kepmenaker Nomor 393 Tahun 2020** tentang SKKNI K3 dalam Pekerjaan Ketinggian berstatus berlaku dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011. Digunakan sebagai acuan kompetensi pendukung, sedangkan ruang lingkup dan kurikulum TKBT I tetap merujuk Permenaker 9/2016.

### Keputusan konten Adyuta

- Nama whitelist **TKBT I**, slug tkbt-i, ID internal 19.
- Master dibuat dengan 12 block, 12 component eksplisit, dan 12 ID section unik; tujuan program dan tujuan pembelajaran dipisahkan.
- Materi mengikuti tujuh baris kurikulum resmi TKBT I dan menyatakan total kurikulum rujukan 10 JP, bukan durasi kalender atau jadwal angkatan Adyuta.
- Sasaran peserta dijelaskan secara umum berdasarkan konteks tugas; persyaratan kualifikasi dicantumkan sesuai Lampiran tanpa menambahkan syarat pendidikan minimum yang tidak disebut untuk TKBT I.
- Jadwal, biaya, durasi kalender, metode, lokasi, instruktur, administrasi angkatan, dan keluaran sertifikasi Adyuta tidak dikarang. Jadwal menggunakan empty state.
- Featured image masih memakai fallback generik; perlu aset visual pekerja TKBT I yang kontekstual dan QA visual.

**Status:** selesai. Fixture rendered HTML diverifikasi pada commit `b185823`; workflow run `48768810563` (run #313) sukses untuk unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server. Cakupan menjadi 19 master dengan 227 ID section.


---

## Audit regulasi dan penyusunan master: TKBT II (2026-12-11)

**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/training-tkbt-2.md` diperiksa penuh. Kandidat digunakan sebagai peta topik dan pembanding struktur, bukan sumber fakta operasional Adyuta. Klaim durasi tiga hari, blended/full offline, jam pelaksanaan, biaya, jadwal, lokasi, persyaratan administrasi, serta keluaran penyedia tidak dipindahkan. Materi sumber yang menguraikan pergerakan struktur, posisi miring, katrol, dan pertolongan darurat diperiksa kembali terhadap kurikulum resmi.

### Temuan regulasi dan batas kualifikasi

- **Permenaker Nomor 9 Tahun 2016** tentang K3 dalam Pekerjaan pada Ketinggian berstatus berlaku pada JDIH Kemnaker.
- Pasal 35–37 menetapkan TKBT II sebagai kualifikasi tenaga kerja bangunan tinggi. Pasal 37 menyebut pekerjaan pada lantai kerja tetap dan/atau sementara, pergerakan menuju/meninggalkan atau bekerja secara horizontal/vertikal pada struktur bangunan, serta pekerjaan pada posisi/tempat kerja miring.
- Tugas dan kewenangan TKBT II menurut Pasal 37 ayat (2) meliputi: bekerja pada lantai kerja tetap/sementara dengan perlindungan jatuh berupa jala, bantalan, atau tali pembatas gerak (*work restraint*); akses menggunakan tangga; pergerakan horizontal/vertikal pada struktur bangunan; bekerja pada posisi/tempat kerja miring; menaikkan/menurunkan barang dengan sistem katrol; dan upaya pertolongan dalam keadaan darurat.
- Lampiran bagian B menetapkan kualifikasi TKBT II: pendidikan minimum SD/sederajat, sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja di ketinggian, serta lulus evaluasi pembinaan TKBT II. Tidak ditambahkan persyaratan pengalaman atau lisensi TKBT I sebelumnya karena Lampiran tidak menyebutkannya sebagai prasyarat kualifikasi TKBT II.
- Lampiran bagian E menetapkan kurikulum **20 JP**: peraturan K3 pekerjaan pada ketinggian (2 JP); karakteristik lantai kerja tetap/sementara (1 JP); alat pencegah dan penahan jatuh kolektif serta alat pembatas gerak (1 JP); prinsip faktor jatuh (1 JP); prosedur kerja aman (2 JP); teori/praktik pergerakan horizontal atau vertikal menggunakan struktur bangunan (4 JP); teori/praktik bekerja aman pada struktur dan posisi/struktur miring (1 JP); teori/praktik menaikkan dan menurunkan barang dengan sistem katrol (1 JP); teori/praktik upaya penyelamatan dalam keadaan darurat (2 JP); evaluasi teori (2 JP); dan evaluasi praktik (3 JP). Satu JP setara 45 menit. Total ini adalah beban kurikulum rujukan, bukan durasi kalender kelas Adyuta.
- Lampiran bagian B membedakan kelompok tenaga kerja bangunan tinggi yang menggunakan metode pencegahan jatuh (*fall protection*) dari kelompok tenaga kerja pada ketinggian yang memiliki kualifikasi pencegahan jatuh dan akses tali (*rope access*). Karena itu, TKBT II tidak boleh dipasarkan sebagai TKPK atau sebagai kualifikasi akses tali.
- Upaya pertolongan dalam keadaan darurat memang tercantum pada Pasal 37 dan kurikulum TKBT II, tetapi tidak boleh diperluas menjadi klaim sertifikasi penyelamatan teknis berbasis akses tali, kewenangan pembuatan/pemeriksaan angkur, atau kompetensi TKPK tingkat tertentu.
- **Kepmenaker Nomor 393 Tahun 2020** tentang SKKNI K3 dalam Pekerjaan Ketinggian berstatus berlaku dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011. Digunakan sebagai acuan kompetensi pendukung; ruang lingkup tugas dan kurikulum TKBT II tetap merujuk Permenaker 9/2016.

### Keputusan konten Adyuta

- Nama whitelist **TKBT II**, slug `tkbt-ii`, ID internal 20.
- Master dibuat dengan 12 block, 12 component eksplisit, dan 12 ID section unik; tujuan program dan tujuan pembelajaran dipisahkan.
- Materi mengikuti seluruh 11 alokasi kurikulum TKBT II dengan jumlah 20 JP, termasuk prosedur kerja aman, pergerakan struktur, posisi miring, katrol, pertolongan darurat, serta evaluasi teori/praktik.
- Persyaratan kualifikasi ditulis sesuai Lampiran; tidak ditambahkan pengalaman kerja, lisensi TKBT I, atau dokumen administrasi yang tidak dinyatakan sebagai syarat kualifikasi TKBT II.
- Perbedaan TKBT I, TKBT II, dan TKPK dijelaskan. Klaim akses tali, rekayasa/pemeriksaan angkur, dan penyelamatan teknis tersendiri tidak dimasukkan.
- Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi angkatan, dan penerbitan sertifikat/Lisensi K3 Adyuta tidak dikarang. Jadwal menggunakan empty state.
- Featured image masih memakai fallback generik; perlu aset visual TKBT II yang kontekstual dan visual QA.

**Status riset dan verifikasi:** selesai. Workflow run `48769802085` (run #318) pada commit fixture `62d08ede` berakhir dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 20 master dengan **239 ID section**.


---

## Audit regulasi dan penyusunan master: TKPK I (2026-12-11)

**Kandidat Pusattraining:** `betracom/pusattraining/src/content/trainings/training-tkpk-1.md` diperiksa penuh. Kandidat ini berguna sebagai referensi hierarki topik, tetapi beberapa materi yang ditampilkan—karakteristik lantai kerja tetap/sementara, pergerakan struktur horizontal/vertikal, posisi miring, dan katrol—lebih dekat dengan lingkup TKBT II dan tidak menjadi kurikulum resmi TKPK I pada Lampiran F. Materi tersebut tidak disalin sebagai kompetensi inti TKPK I. Durasi lima hari, blended, lokasi BATC Bogor, usia minimum 18 tahun, dokumen administrasi, dan klaim program penyedia juga tidak dipindahkan menjadi fakta Adyuta.

### Temuan regulasi dan batas kualifikasi

- **Permenaker Nomor 9 Tahun 2016** tentang K3 dalam Pekerjaan pada Ketinggian berstatus berlaku pada JDIH Kemnaker. Lampiran bagian B membedakan TKBT (metode pencegahan jatuh/fall protection) dan TKPK (metode pencegahan jatuh serta akses tali/rope access).
- Pasal 38 menetapkan tugas dan kewenangan TKPK tingkat I: **membuat angkur di bawah pengawasan TKPK tingkat II dan/atau tingkat III; serta melakukan upaya pertolongan diri sendiri.** TKPK I tidak diberi kewenangan membuat angkur secara mandiri, mengawasi TKPK tingkat I lain, atau melakukan pertolongan darurat untuk tim kerja; kewenangan lebih luas tersebut terdapat pada jenjang di atasnya.
- Lampiran bagian B menetapkan persyaratan kualifikasi TKPK I: pendidikan minimum SD/sederajat; sehat jasmani dan rohani tanpa kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja pada ketinggian; serta lulus evaluasi pembinaan K3 TKPK I. Ketentuan tersebut tidak menyebut usia minimum 18 tahun sebagai persyaratan kualifikasi TKPK I, sehingga usia tidak ditambahkan sebagai persyaratan regulatif. Administrasi pendaftaran kelas akan mengikuti konfirmasi Adyuta.
- Lampiran bagian F menetapkan kurikulum TKPK I **30 JP**: peraturan K3 ketinggian (2 JP); identifikasi bahaya akses tali (1 JP); suspension intolerance dan penanganannya (1 JP); faktor jatuh dalam akses tali (1 JP); pemilihan/pemeriksaan/pemakaian peralatan akses tali (1 JP); simpul dan angkur dasar (2 JP); manuver pergerakan pada tali (10 JP); pemanjatan struktur (3 JP); teknik penyelamatan diri sendiri dan korban menuju arah turun dengan alat turun (2 JP); evaluasi teori (2 JP); dan evaluasi praktik (5 JP). Satu JP setara 45 menit. Total ini merupakan beban kurikulum rujukan, bukan durasi kalender kelas Adyuta.
- Terdapat perbedaan yang harus dijelaskan secara hati-hati antara kurikulum penunjang (yang menyebut teknik pertolongan diri sendiri dan korban menuju arah turun) dan tugas/kewenangan TKPK I pada Pasal 38 (pertolongan diri sendiri). Materi kurikulum tidak boleh dipakai untuk mengklaim kewenangan operasional penyelamatan tim pada TKPK I.
- **Kepmenaker Nomor 393 Tahun 2020** tentang SKKNI K3 dalam Pekerjaan Ketinggian berstatus berlaku dan mencabut Kepmenakertrans KEP.325/MEN/XII/2011. Digunakan sebagai acuan kompetensi pendukung; ruang lingkup kewenangan dan kurikulum TKPK I tetap merujuk Permenaker 9/2016.

### Keputusan konten Adyuta

- Nama whitelist **TKPK I**, slug `tkpk-i`, ID internal 21.
- Master dibuat dengan 12 block, 12 component eksplisit, dan 12 ID section unik; tujuan program dan tujuan pembelajaran dipisahkan.
- Materi mengikuti seluruh 11 alokasi kurikulum resmi dengan jumlah 30 JP. Praktik manuver pada tali (10 JP) diberi penekanan sebagai porsi praktik terbesar.
- Batas kewenangan tingkat I dijelaskan pada pengantar, materi, persyaratan, dan FAQ: pembuatan angkur harus di bawah pengawasan TKPK II/III dan pertolongan operasional dibatasi pada diri sendiri.
- Perbedaan TKPK dan TKBT dijelaskan tanpa mencampur kurikulum TKBT II ke dalam TKPK I.
- Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi angkatan, usia minimum, dan jaminan penerbitan Lisensi K3 Adyuta tidak dikarang. Jadwal menggunakan empty state.
- Featured image masih memakai fallback generik; perlu aset visual TKPK I yang kontekstual dan visual QA.

**Status riset dan verifikasi:** selesai. Workflow run `48770504713` (run #326) pada commit fixture `b92f4aa` berakhir dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 21 master dengan **251 ID section**.


---

## TKPK II — Tenaga Kerja Pada Ketinggian Tingkat II (2026-12-11)

**Acuan utama:** Permenaker Nomor 9 Tahun 2016 tentang K3 dalam Pekerjaan pada Ketinggian (JDIH Kemnaker: berlaku), khususnya Pasal 38 huruf b, Lampiran B, dan Lampiran F. Kepmenaker Nomor 393 Tahun 2020 tentang SKKNI K3 dalam Pekerjaan Ketinggian (JDIH Kemnaker: berlaku) digunakan sebagai acuan kompetensi pendukung; keputusan ini mencabut Kepmenakertrans KEP.325/MEN/XII/2011.

### Temuan kewenangan dan persyaratan

- Pasal 38 huruf b menetapkan empat kewenangan TKPK II: membuat angkur secara mandiri; mengawasi TKPK I dalam pembuatan angkur; mengawasi TKPK I; dan melakukan upaya pertolongan dalam keadaan darurat pada ketinggian untuk tim kerja.
- Pasal 38 huruf c menempatkan penyusunan perencanaan sistem keselamatan bekerja pada ketinggian dan pemeriksaan angkur untuk keperluan internal pada jenjang TKPK III. Konten TKPK II tidak boleh mengklaim kedua kewenangan tersebut.
- Lampiran B menetapkan persyaratan kualifikasi TKPK II: minimum pendidikan SLTP/sederajat; sehat jasmani dan rohani serta tidak memiliki kekurangan fungsi tubuh yang dapat menyebabkan bahaya saat bekerja pada ketinggian; memiliki sertifikat pelatihan K3 TKPK I dan lisensi kerja yang masih berlaku; memiliki pengalaman 500 jam kerja pada ketinggian tingkat I yang dibuktikan dalam buku kerja; dan lulus evaluasi pembinaan TKPK II.
- Kurikulum Lampiran F menetapkan 35 JP: dasar-dasar K3 dan peraturan terkait bekerja di ketinggian (3 JP); teknik penyelamatan korban pada tali (12 JP); sistem jalur penambat (anchor line) tingkat lanjut (10 JP); teknik pemanjatan struktur tingkat lanjut (2 JP); penentuan exclusion zone dan perlindungan pihak ketiga (1 JP); evaluasi teori (2 JP); evaluasi praktik (5 JP).
- Beban 35 JP adalah kurikulum regulasi, bukan durasi kalender penyelenggaraan Adyuta.

### Audit kandidat Pusattraining

Kandidat betracom/pusattraining/src/content/trainings/training-tkpk-2.md diperiksa penuh. Kandidat menempatkan TKPK II sebagai jenjang lanjutan dan mencantumkan prasyarat sertifikat/lisensi TKPK I. Namun, daftar materi yang dicantumkan bercampur dengan topik TKBT II, antara lain karakteristik lantai kerja tetap/sementara, perlindungan jatuh kolektif, faktor jatuh, pergerakan horizontal/vertikal pada struktur, posisi miring, dan sistem katrol. Topik tersebut tidak digunakan sebagai daftar kurikulum TKPK II Adyuta karena tidak sesuai dengan Lampiran F untuk TKPK II. Durasi lima hari, blended, lokasi BATC Bogor, fasilitas, jadwal, biaya, administrasi, dan kontak penyedia juga tidak diwariskan.

### Keputusan konten Adyuta

- Master src/content/trainings/tkpk-ii.md menggunakan ID internal 22 dan slug tkpk-ii.
- Struktur terdiri atas 12 block/section dengan ID eksplisit dan unik: pengantar, ringkasan, deskripsi, tujuan program, tujuan pembelajaran, sasaran peserta, materi, persyaratan, dasar hukum, FAQ, jadwal, dan CTA.
- Konten menegaskan bahwa TKPK II bukan kelas pemula dan menyebut prasyarat 500 jam kerja tingkat I yang tercatat di buku kerja.
- Batas kewenangan TKPK II dan TKPK III dijelaskan eksplisit. Tidak mengklaim TKPK II berwenang menyusun rencana sistem keselamatan atau melakukan pemeriksaan angkur internal.
- Jadwal dan informasi operasional kelas Adyuta yang belum dikonfirmasi tidak ditampilkan sebagai fakta. Featured image masih fallback generik dan memerlukan aset TKPK II yang relevan serta QA visual.


## Audit kandidat tambahan 23/28: Juru Ikat (Rigger)

**Tanggal riset:** 11 Desember 2026  
**Master Academy:** `src/content/trainings/juru-ikat-rigger.md`  
**Slug:** `juru-ikat-rigger`  
**ID internal:** 23  
**Status sumber:** tidak ditemukan padanan Pusattraining yang dapat dipastikan setara dalam audit berkas yang tersedia; master disusun dari regulasi resmi dan kurikulum pembinaan pada lampirannya.

### Dasar regulasi dan ruang lingkup

- **Permenaker Nomor 8 Tahun 2020 tentang K3 Pesawat Angkat dan Pesawat Angkut** menjadi acuan utama. JDIH Kemnaker menampilkan peraturan ini sebagai berlaku; JDIH BPK mencatat pencabutan sebagian oleh Permenaker 11/2026. Pencabutan sebagian tersebut menyasar Pasal 1 angka 5, Pasal 141 ayat (4), dan Pasal 173 ayat (3), bukan Pasal 157 atau Pasal 166 yang menjadi dasar persyaratan dan tugas Juru Ikat.
- **Pasal 157** menetapkan persyaratan penunjukan Juru Ikat: pendidikan minimal SMA/sederajat; pengalaman minimal satu tahun di bidangnya; sehat untuk bekerja menurut keterangan dokter; usia minimal 19 tahun; memiliki sertifikat kompetensi bidangnya; dan memiliki Lisensi K3. Persyaratan ini tidak otomatis menjadi syarat administrasi pendaftaran kelas.
- **Pasal 166** menetapkan tugas Juru Ikat: identifikasi bahaya pengikatan benda kerja dan alat bantu; penerapan teknik/syarat K3 pengikatan; pemilihan alat bantu dan kelengkapannya berdasarkan kapasitas beban kerja aman; pengecekan kondisi pengikatan dan alat bantu; serta perawatan alat bantu. Kewenangannya meliputi pengikatan berdasarkan prosedur dan hasil perhitungan, pemeriksaan alat bantu sebelum digunakan, serta pemberian aba-aba pengoperasian pesawat angkat dan pesawat angkut.
- **Pasal 169 ayat (2)** mengatur kewajiban mematuhi ketentuan K3, melaksanakan prosedur pengikatan aman, mengisi buku kerja, dan membuat laporan harian. **Pasal 171** melarang pengusaha/pengurus mempekerjakan Juru Ikat yang tidak memiliki Lisensi K3.
- **Lampiran Pedoman Pembinaan K3** memuat 11 pokok materi: kebijakan K3; peraturan K3 bidang pesawat angkat/angkut; dasar K3 dan APD; pengetahuan tali kawat baja; alat bantu angkat/angkut; cara pengikatan; perhitungan berat beban dan keseimbangan; isyarat/aba-aba; sebab kecelakaan dan pencegahannya; manajemen perawatan; evaluasi teori dan praktik. Durasi pembinaan tercantum **30 JP atau disesuaikan dengan kebutuhan**. Master mengelompokkan pokok-pokok tersebut menjadi tujuh kelompok ringkas tanpa mengarang pembagian JP per materi.
- **Permenaker Nomor 11 Tahun 2026** dipakai untuk menjelaskan status pencabutan sebagian, bukan sebagai sumber kompetensi teknis Juru Ikat.

### Keputusan konten Adyuta

- Master menggunakan 12 block dengan 12 component eksplisit dan ID section unik: `pengantar-program`, `ringkasan-program`, `deskripsi-program`, `tujuan-program`, `tujuan-pembelajaran`, `sasaran-peserta`, `materi-pelatihan`, `persyaratan-peserta`, `dasar-hukum`, `faq-pelatihan`, `jadwal-pelatihan`, dan `konsultasi-program`.
- Tujuan program dan tujuan pembelajaran dipisahkan. Materi mengikuti Lampiran; 30 JP disebut sebagai acuan regulatif, bukan durasi kalender angkatan Adyuta.
- Peran Juru Ikat dibedakan dari operator dan pemeriksa/penguji pesawat. Pemeriksaan alat bantu sebelum digunakan tidak dipasarkan sebagai kewenangan pemeriksaan/pengujian pesawat atau penetapan kelayakan.
- Persyaratan formal Pasal 157 dibedakan dari administrasi kelas. Sertifikat kompetensi dan Lisensi K3 tidak dijanjikan otomatis oleh keikutsertaan pelatihan.
- Jadwal, biaya, metode, lokasi, instruktur, dan persyaratan administrasi angkatan Adyuta tidak dikarang; jadwal memakai empty state.
- Featured image masih memakai fallback WebP generik dengan alt yang spesifik. Aset visual rigger yang benar-benar kontekstual dan visual QA masih diperlukan.

### Sumber resmi

- JDIH Kemnaker — Permenaker 8/2020: https://jdih.kemnaker.go.id/peraturan/detail/1668/peraturan-menteri-ketenagakerjaan-nomor-8-tahun-2020
- JDIH Kemnaker — Permenaker 11/2026: https://jdih.kemnaker.go.id/peraturan/detail/3070/peraturan-menteri-ketenagakerjaan-nomor-11-tahun-2026
- JDIH BPK — status Permenaker 8/2020: https://peraturan.bpk.go.id/Details/163270/permenaker-no-8-tahun-2020
- Naskah Lampiran Permenaker 8/2020 (materi pembinaan Juru Ikat): https://jdih.kemnaker.go.id/asset/data_puu/Permen_8_Tahun_2020.pdf#page=113

**Status:** master dan fixture rendered HTML selesai diverifikasi. Workflow run `48773402320` pada commit `2c55f5c` sukses; fixture mencakup 23 halaman training dan 275 ID section. Penggantian featured image fallback dan visual QA masih terbuka.
