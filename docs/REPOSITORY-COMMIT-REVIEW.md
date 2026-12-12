# Repository Commit Review — Adyuta Academy

Dokumen ini menyimpan hasil review commit repository `adyutainfo/adyuta-academy` secara terpisah dari tracker pembangunan utama. Setiap review baru ditambahkan sebagai entri bertanggal; temuan tidak otomatis dianggap selesai hanya karena CI lulus.

## Review 2026-12-11

**Branch:** `main`  
**HEAD saat review:** `581fccc2fb2b669368ee50e07463c49feb868710`  
**Status review:** ada temuan yang perlu ditindaklanjuti. Tidak ada perubahan kode aplikasi yang dilakukan dalam review ini.

### Cakupan commit yang diperiksa

| Commit | Perubahan | Hasil pemeriksaan |
|---|---|---|
| `73a97fa` | Menambah fondasi token dan interaksi CSS | Perubahan dasar masuk akal; belum membuktikan visual QA. |
| `6f6e74e` | Memperbaiki selector disabled | Koreksi selector tepat: pseudo-class `:disabled` kini diterapkan pada elemen kontrol, bukan turunannya. |
| `8b0f14e` | Menghapus token font lama | Konsisten dengan token font yang baru. |
| `000139d` | Mencatat audit design system | Dokumentasi sesuai status parsial; visual QA masih terbuka. |
| `348b453` | Menambahkan sample konten Ahli K3 Umum | Sample tersedia sebagai bahan pembanding; klaim operasional sumber tidak boleh diwariskan. |
| `bb437b7` | Menambahkan master Calon Ahli K3 Umum | Struktur block dan identitas dasar sesuai schema, tetapi konten masih terlalu panjang dibanding benchmark ringkas. |
| `9bc99ac` | Mencatat riset dan audit regulasi Ahli K3 Umum | Pemisahan fakta referensi dan fakta operasional Adyuta sudah dicatat; verifikasi internal operasional tetap terbuka. |
| `fec816a` | Memperbarui tracker migrasi master kedua | Ada ketidaksesuaian jumlah block dengan file aktual; lihat temuan R-05. |
| `a52df3e`, `afe0baf`, `5457dfc` | Menetapkan konten ringkas dan visualisasi modern | Arah produk terdokumentasi pada tiga dokumen. Ini keputusan desain, belum implementasi visual baru. |
| `f523193` | Mem-pin dependency Astro/Vite/Rolldown/native binding | CI lulus, tetapi terdapat mismatch versi compiler binding; lihat R-01. |
| `581fccc` | Menambahkan `AGENTS.md` dan `CLAUDE.md` | Aturan kerja bermanfaat, tetapi ada konflik timestamp dengan schema/data saat ini; lihat R-02 dan R-06. |

### Temuan review

#### R-01 — Mismatch versi native compiler binding
**Prioritas: tinggi**

Pada `package.json`, override memaksa `@astrojs/compiler-binding` ke `0.5.2`. Namun `package-lock.json` menunjukkan `@astrojs/compiler-rs@0.5.3` mendeklarasikan dependency `@astrojs/compiler-binding: 0.5.3`, sementara hasil resolusi yang terkunci menjadi `0.5.2`.

CI Ubuntu pada commit `f523193` berhasil, tetapi keberhasilan satu platform belum membuktikan pasangan versi ini kompatibel untuk seluruh platform/native binary.

**Tindak lanjut:** selaraskan versi `compiler-rs` dan `compiler-binding` agar dependency yang dipasang memenuhi versi yang dideklarasikan. Jika override memang diperlukan, dokumentasikan alasan teknis dan uji instalasi/build pada platform pengembangan yang didukung.

#### R-02 — Aturan timestamp AGENTS tidak sesuai schema dan data aktual
**Prioritas: tinggi**

`AGENTS.md` mewajibkan `pubDate` dan `updatedDate` berupa UTC dengan akhiran `Z` dan presisi detik. Akan tetapi:
- Schema pada `src/content.config.ts` menggunakan `z.string().datetime({ offset: true })`, sehingga menerima offset lokal seperti `+07:00`.
- Master Calon Ahli K3 Listrik dan Calon Ahli K3 Umum memakai `2026-12-11T00:00:00+07:00`.
- Sample memakai `+00:00`, bukan format literal `Z`.

CI saat ini tidak mendeteksi pelanggaran aturan AGENTS karena schema membolehkan offset.

**Tindak lanjut:** tetapkan satu kontrak. Rekomendasi: normalisasi timestamp editorial ke UTC `Z`, lalu perketat schema/validator dan rapikan data yang ada. Alternatifnya, ubah AGENTS agar konsisten menerima ISO datetime dengan offset. Jangan biarkan aturan dokumen dan validator berbeda.

#### R-03 — Master Ahli K3 Umum belum mengikuti standar ringkas
**Prioritas: tinggi — harus diperbaiki sebelum master 2/22 dinyatakan final**

Perbandingan berkas aktual:
- Sample: sekitar **1.125 kata**.
- Master Adyuta: sekitar **1.718 kata** (sekitar 53% lebih panjang).
- Deskripsi program: **64 kata**, sudah sesuai target 50–80 kata.
- Jumlah block master: **11**, bukan 12.
- Tujuan pembelajaran: **6 item**, sedangkan standar maksimal 5.
- Materi: **10 kelompok**, sedangkan standar maksimal 8.
- FAQ: **6 pertanyaan**, sedangkan standar maksimal 5.
- Deskripsi program juga memiliki tiga sub-item yang mengulang isi tujuan/materi.
- Persyaratan dan dasar hukum masih mempunyai uraian lebih panjang daripada prinsip ringkas satu atau dua baris.

**Tindak lanjut:** pertahankan informasi inti dan caveat hukum, tetapi ringkas tujuan menjadi 3–5 item, materi menjadi 5–8 kelompok, FAQ menjadi 3–5 pertanyaan, hilangkan pengulangan sub-item deskripsi, dan sederhanakan uraian persyaratan serta dasar hukum. Jangan menghapus informasi penting mengenai perbedaan pelatihan, sertifikat, dan penunjukan formal.

#### R-04 — Render test belum menguji master Ahli K3 Umum
**Prioritas: tinggi**

`tests/training-rendered-html.test.mjs` membaca hanya:
`dist/pelatihan/calon-ahli-k3-listrik/index.html`

Karena itu, CI pada commit `bb437b7` membuktikan master Ahli K3 Umum lolos schema/check/build, tetapi tidak memeriksa hasil HTML khusus halaman tersebut untuk:
- seluruh ID block yang diharapkan;
- tepat satu H2 per section;
- tidak ada section bersarang;
- class variant yang sesuai frontmatter.

**Tindak lanjut:** perluas rendered HTML test agar memeriksa kedua halaman training yang sudah tersedia, dengan daftar ID dan variant masing-masing.

#### R-05 — Tracker menyebut 12 block, file aktual berisi 11
**Prioritas: sedang**

Entri Prioritas B pada `docs/FRONTEND-REDESIGN-TRACKER.md` menyebut master Ahli K3 Umum memiliki 12 block section. Pemeriksaan langsung `src/content/trainings/calon-ahli-k3-umum.md` menemukan 11 block:
1. pengantar;
2. ringkasan;
3. deskripsi;
4. tujuan;
5. sasaran;
6. materi;
7. persyaratan;
8. dasar hukum;
9. FAQ;
10. jadwal;
11. CTA.

**Tindak lanjut:** koreksi angka pada tracker menjadi 11. Jangan menambah block hanya untuk memenuhi angka; satu block deskripsi saat ini sudah menjadi satu section tersendiri.

#### R-06 — Aturan block pertama belum dipenuhi master saat ini
**Prioritas: sedang**

`AGENTS.md` menyatakan block pertama training harus menjelaskan apa programnya dan dimulai dengan judul record. Pada master Ahli K3 Umum, block pertama adalah notice peringatan dengan `noticeTitle` “Pelatihan, sertifikat, dan penunjukan merupakan proses yang berbeda”, bukan judul/nama program atau definisi singkat program.

**Tindak lanjut:** sesuaikan instruksi atau urutan/isi block pertama agar tidak bertentangan dengan kontrak intro yang sudah digunakan renderer. Jangan mengorbankan fungsi notice hukum; definisi singkat program dapat ditempatkan di pengantar yang benar dan notice tetap dipertahankan secara tepat.

#### R-07 — Standar ringkas dan sample perlu diselaraskan secara eksplisit
**Prioritas: sedang**

Bagian 16 `docs/CONTENT-MODEL.md` menetapkan ringkasan 4–5 poin, sementara sample yang dinyatakan sebagai benchmark memiliki 3 poin ringkasan. Ini tidak harus menjadi blocker konten, tetapi standar perlu menjelaskan bahwa sample adalah benchmark kepadatan/ukuran, sedangkan rentang item adalah pedoman fleksibel—atau sesuaikan rentangnya agar tidak memberi instruksi yang saling bertentangan.

#### R-08 — CI masih memakai npm install, bukan npm ci
**Prioritas: rendah**

Workflow `.github/workflows/ci.yml` menjalankan `npm install`, meskipun `package-lock.json` sudah tersedia. CI commit terbaru lulus, tetapi `npm ci` lebih tepat untuk memastikan instalasi bersih dan reproducible berdasarkan lockfile.

**Tindak lanjut:** pertimbangkan mengganti langkah CI menjadi `npm ci` setelah memastikan lockfile dan dependency overrides konsisten.

#### R-09 — Visualisasi modern baru menjadi keputusan dokumentasi
**Prioritas: catatan status, bukan bug**

Dokumen arah desain kini mengutamakan visual hierarchy, cards, grid, ilustrasi/diagram, visual data yang faktual, dan interaksi yang membantu. Implementasi yang diperiksa masih terutama berupa token CSS dasar dan renderer section sederhana. Belum ada bukti visual QA nyata pada viewport mobile/tablet/desktop atau implementasi visualisasi yang lebih kaya.

**Tindak lanjut:** pertahankan Prioritas C terbuka. Setelah fondasi konten ringkas selesai, lakukan desain dan implementasi visual per halaman/komponen, lalu verifikasi di browser pada viewport nyata. Jangan menyatakan arah visual baru sudah terealisasi hanya karena dokumentasinya sudah diperbarui.

### Status CI yang diperiksa

| Commit | Workflow run | Status |
|---|---:|---|
| `bb437b7` | `48727476794` | success |
| `5457dfc` | `48728097730` | success |
| `f523193` | `48729674280` | success |
| `581fccc` | `48730493473` | success |

Semua run di atas menyelesaikan job `build` dengan conclusion `success`. Workflow menjalankan unit tests, Astro/TypeScript check, production build, rendered HTML test, dan smoke test dev server. Namun rendered HTML test saat ini hanya menguji halaman Calon Ahli K3 Listrik; karena itu keberhasilan CI belum menutup temuan R-04.

### Kesimpulan review

- Tidak ditemukan kegagalan CI pada commit yang diperiksa.
- Fondasi kontrak renderer dan perubahan design token sebelumnya tetap konsisten dengan arah proyek.
- Penambahan `AGENTS.md` membantu menjaga proses, tetapi harus diselaraskan dengan schema aktual.
- Master Calon Ahli K3 Umum belum boleh ditandai final karena masih terlalu panjang dan belum tercakup oleh rendered HTML test.
- Prioritas tindak lanjut: **R-01, R-02, R-03, R-04**, kemudian koreksi dokumentasi R-05 sampai R-07.
- Review ini tidak mengubah kode aplikasi atau menutup checklist tahap pada tracker utama.


## Tindak lanjut review — revisi master Calon Ahli K3 Umum (2026-12-11)

**Commit konten:** `902a5c29cc5a367b730aa07a57d740c796ca6b5e`

Temuan R-03 ditindaklanjuti dengan penyuntingan `src/content/trainings/calon-ahli-k3-umum.md`:
- Copy dipadatkan dan pengulangan pada deskripsi dihapus.
- Tujuan Program dan Tujuan Pembelajaran kini menjadi dua section berbeda; masing-masing berisi empat butir.
- Materi diringkas menjadi tujuh kelompok.
- FAQ diringkas menjadi empat pertanyaan.
- Persyaratan dibuat ringkas dan tetap membedakan kelayakan pembinaan dari persyaratan penunjukan formal.
- Intro kini dimulai dengan nama program, sambil mempertahankan catatan bahwa pelatihan tidak otomatis memberikan penunjukan.
- Jumlah block menjadi 12 karena ada pemisahan tujuan program dan hasil pembelajaran; seluruh block memiliki ID, variant, dan heading sesuai kontrak.

Pedoman Bagian 16 `docs/CONTENT-MODEL.md` juga diperjelas: ringkasan 3–5 fakta, tujuan program 3–5 butir, dan tujuan pembelajaran 3–5 hasil belajar. Tracker serta audit sumber diperbarui agar tidak lagi menyamakan kedua jenis tujuan.

**Verifikasi CI:** workflow run `48731594776` pada commit konten `902a5c2` selesai dengan conclusion `success`. Langkah unit tests, Astro/TypeScript check + build, rendered HTML tests, dan smoke test development server semuanya sukses. Catatan penting: rendered HTML test yang saat ini berjalan hanya membaca halaman Calon Ahli K3 Listrik; kelulusan langkah tersebut belum membuktikan struktur HTML Calon Ahli K3 Umum.

**Status temuan:** R-03 dan R-06 telah ditangani pada level konten dan build. R-05 dikoreksi: jumlah 12 kini benar setelah tujuan program dan tujuan pembelajaran dipisahkan. R-04 tetap terbuka sampai `tests/training-rendered-html.test.mjs` memeriksa halaman Calon Ahli K3 Umum beserta 12 ID, satu H2 per section, tidak ada section bersarang, dan variant yang benar.


## Tindak lanjut R-04 — rendered HTML dua master (2026-12-11)

**Commit test:** `4a9213ff0f1bbae334bac1d1132a8060635e63eb`

File `tests/training-rendered-html.test.mjs` kini memeriksa dua halaman hasil build:
- Calon Ahli K3 Listrik: 11 ID section.
- Calon Ahli K3 Umum: 12 ID section, termasuk section terpisah `tujuan-program` dan `tujuan-pembelajaran`.

Untuk setiap ID yang diharapkan, test memeriksa section muncul tepat satu kali, memiliki tepat satu H2 yang tidak kosong, tidak mengandung section bersarang, dan class hasil render sesuai variant frontmatter. Test tetap dijalankan melalui script `npm run test:render` setelah production build.

**Riwayat CI dan koreksi:** commit awal perluasan test `98bb532` gagal pada langkah rendered HTML test karena escaping regex heading di source test tidak valid. Log run `48731916303` menunjukkan unit tests dan build lulus; kegagalan hanya pada parsing file test sebelum assertion dijalankan. Regex diperbaiki pada commit `4a9213f`. Workflow run `48731928144` untuk commit perbaikan tersebut berakhir `success`; unit tests, check/build, rendered HTML tests untuk kedua halaman, dan smoke test semuanya lulus.

**Status R-04:** ditangani dan terverifikasi. Cakupan rendered HTML test kini mencakup 23 ID section dari dua master (11 Listrik dan 12 Umum), dengan pemeriksaan tepat satu H2 non-kosong, tidak ada section bersarang, serta class variant sesuai data frontmatter.


## Pemeriksaan master ketiga — Operator Boiler Kelas I (2026-12-11)

**Commit konten:** `66f18326803dd11f89a68273bc7afa416160fb94`  
**Commit rendered HTML test:** `de4a3c94b5ca5e13def962bb7bcea9d49200450e`

Riset sumber dan regulasi dicatat pada `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Master `src/content/trainings/operator-boiler-kelas-i.md` disusun dengan mengacu pada Permenaker 4/2025 dan Lampiran II (60 JP untuk pembinaan kelas I). Konten memisahkan tujuan program dan tujuan pembelajaran, membatasi materi menjadi tujuh kelompok, membedakan persyaratan formal operator dari administrasi kelas, serta tidak mengadopsi harga/jadwal/metode/lokasi penyelenggara sumber.

**Verifikasi CI:**
- Run `48732279785` pada commit `66f1832`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.
- Run `48732354763` pada commit `de4a3c9`: success setelah rendered HTML test diperluas agar mencakup halaman Operator Boiler Kelas I.

Rendered HTML test kini memeriksa tiga master (Listrik 11 section, Umum 12 section, Boiler Kelas I 12 section), total 35 ID section. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tidak ada section bersarang, dan class variant sesuai frontmatter.

**Catatan batas verifikasi:** kelulusan build/test tidak mengonfirmasi jadwal, biaya, metode, lokasi, instruktur, persyaratan administrasi kelas, status SKKNI terbaru, atau kesiapan operasional Adyuta. Semua itu tetap memerlukan verifikasi internal sebelum dipublikasikan sebagai fakta.


## Pemeriksaan master keempat — Operator Boiler Kelas II (2026-12-11)

**Commit konten:** `45f22a531f2431dcc6e586a78f4e493f8a9bb721`  
**Commit rendered HTML test:** `c5c21458a4cb3bb075f80555fa4e533b6e69cfa7`

Riset kandidat dan regulasi dicatat pada `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Master `src/content/trainings/operator-boiler-kelas-ii.md` disusun dengan Permenaker 4/2025 sebagai rujukan utama. Lampiran II menetapkan materi pembinaan kelas II sebesar 40 JP. Konten memisahkan tujuan program dan tujuan pembelajaran, meringkas materi menjadi tujuh kelompok, membedakan kualifikasi formal operator dari administrasi kelas, dan tidak mengadopsi harga/jadwal/metode/lokasi penyelenggara sumber.

**Verifikasi CI:**
- Run `48732523832` pada commit `45f22a5`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.
- Run `48732538117` pada commit `c5c2145`: success setelah rendered HTML test diperluas untuk halaman Operator Boiler Kelas II.

Rendered HTML test kini memeriksa empat master: Listrik (11 section), Umum (12), Boiler Kelas I (12), dan Boiler Kelas II (12), total **47 ID section**. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa section bersarang, dan class variant sesuai frontmatter.

**Batas verifikasi:** CI tidak mengonfirmasi jadwal, biaya, metode, lokasi, instruktur, persyaratan administrasi kelas, status SKKNI terbaru, atau kesiapan operasional Adyuta. Seluruhnya tetap perlu verifikasi internal sebelum dipublikasikan.


## Pemeriksaan master kelima — Operator Penggerak Mula I (2026-12-11)

**Commit konten:** `6cb02565be6d5a7bb620ab67eb25ccc91118019a`  
**Commit rendered HTML test:** `7142336cf0edadc5012a8c26d31c09974c44f863`

Riset regulasi dicatat di `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Tidak ditemukan kandidat Pusattraining langsung; konten dibangun dari Permenaker 38/2016 dan pembanding outline penyedia eksternal. Master tidak membatasi cakupan pada genset, menyebut motor bakar dan turbin, membedakan kincir angin yang memiliki ketentuan tersendiri, dan menjelaskan ambang kewenangan kelas I >214,47 HP beserta kebutuhan operator kelas II menurut Tabel E. Tidak dicantumkan durasi pelatihan yang tidak ditetapkan regulasi.

**Verifikasi CI:**
- Run `48732760801` pada commit `6cb0256`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.
- Run `48732777767` pada commit `7142336`: success setelah rendered HTML test diperluas untuk halaman Operator Penggerak Mula I.

Rendered HTML test kini memeriksa lima master: Listrik (11 section), Umum (12), Boiler Kelas I (12), Boiler Kelas II (12), dan Penggerak Mula I (12), total **59 ID section**. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa section bersarang, dan class variant sesuai frontmatter.

**Batas verifikasi:** CI tidak mengonfirmasi jadwal, biaya, metode, durasi angkatan, lokasi, instruktur, persyaratan administrasi kelas, atau kesiapan operasional Adyuta. Status regulasi perlu diperiksa kembali saat konten dipublikasikan.


## Pemeriksaan master keenam — Operator Penggerak Mula II (2026-12-11)

**Commit konten:** `a65448950c3cb9c14cc0cd4ce26465cc464ccad0`  
**Commit rendered HTML test:** `137ecada3e34ad46a62b8bb5e47b8fb1b4c4c3c0`

Riset regulasi dicatat di `docs/APPROVED-TRAINING-SOURCE-MAPPING.md`. Master dibangun dengan Permenaker 38/2016 sebagai rujukan utama. Konten menjelaskan kewenangan kelas II sampai dengan 214,47 HP, persyaratan formal kelas II, kewajiban keselamatan, dan ketentuan peningkatan kelas II ke kelas I (pengalaman dua tahun terus-menerus serta lulus uji). Tidak dicantumkan durasi resmi yang tidak ditetapkan regulasi.

**Verifikasi CI:**
- Run `48732960965` pada commit `a654489`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.
- Run `48732975916` pada commit `137ecad`: success setelah rendered HTML test diperluas untuk halaman Operator Penggerak Mula II.

Rendered HTML test kini memeriksa enam master: Listrik (11 section), Umum (12), Boiler Kelas I (12), Boiler Kelas II (12), Penggerak Mula I (12), dan Penggerak Mula II (12), total **71 ID section**. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa section bersarang, dan class variant sesuai frontmatter.

**Batas verifikasi:** CI tidak mengonfirmasi jadwal, biaya, metode, durasi angkatan, lokasi, instruktur, persyaratan administrasi kelas, atau kesiapan operasional Adyuta. Status regulasi perlu diperiksa kembali saat konten dipublikasikan.


## Pemeriksaan master ketujuh — Operator PTP I (2026-12-11)

**Commit konten awal:** `829485a290be8cdc83295a66441ece6368c62497`  
**Commit koreksi copy:** `c70557ca0529f65760b8921bf0af4ab963a03a94`  
**Commit rendered HTML test:** `89f800975c903194d31e51a0d912e270a463b3f3`

Kandidat Pusattraining `operator-mesin-produksi-perkakas-kelas-1.md` diperiksa. Nomenklatur “Kelas 1 (Otomatis)” pada sumber tidak dianggap sebagai istilah hukum. Master Adyuta memetakan program Operator PTP I pada Operator Mesin Perkakas dan Produksi Kelas I; Pasal 125 Permenaker 38/2016 menetapkan kewenangan kelas I untuk mesin CNC. FAQ diperjelas agar tidak menyamakan semua mesin otomatis dengan CNC. Persyaratan formal dan administrasi kelas dibedakan; harga, metode, durasi, jadwal, dan lokasi sumber tidak diadopsi.

**Verifikasi CI:**
- Run `48733324572` pada commit test `89f8009`: success.
- Run `48733384976` pada commit konten akhir `c70557c`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.

Rendered HTML test kini memeriksa tujuh master: Listrik (11 section), Umum (12), Boiler Kelas I (12), Boiler Kelas II (12), Penggerak Mula I (12), Penggerak Mula II (12), dan PTP I (12), total **83 ID section**. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa section bersarang, dan class variant sesuai frontmatter.

**Batas verifikasi:** CI tidak mengonfirmasi jadwal, biaya, metode, durasi angkatan, lokasi, instruktur, persyaratan administrasi kelas, atau kesiapan operasional Adyuta. Status regulasi perlu diperiksa kembali saat konten dipublikasikan.


## Pemeriksaan master kedelapan — Operator PTP II (2026-12-11)

**Commit konten awal:** `c08a852afc51c46be1077992963eeff8595ba443`  
**Commit koreksi FAQ:** `cfae145dfa53d2313f7a9e3faba45eb049be730a`  
**Commit rendered HTML test:** `52af09d5e212de8599c2f2c30d23cc3ff868a8a9`

Kandidat Pusattraining `operator-mesin-produksi-perkakas-kelas-2.md` diperiksa. Label “Kelas 2 (Manual)” tidak dianggap sebagai istilah hukum. Master Adyuta memetakan Operator PTP II pada Operator Mesin Perkakas dan Produksi Kelas II; Pasal 125 Permenaker 38/2016 menetapkan kewenangan kelas II pada mesin konvensional. Persyaratan formal dibedakan dari administrasi kelas, dan ketentuan peningkatan ke kelas I (pengalaman dua tahun terus-menerus serta lulus uji) dicantumkan. Durasi empat hari dan detail penyelenggara tidak diadopsi.

**Verifikasi CI:**
- Run `48733572212` pada commit konten `cfae145`: success.
- Run `48733587613` pada commit rendered HTML test `52af09d`: success untuk unit tests, check/build, rendered HTML tests, dan smoke test.

Rendered HTML test kini memeriksa delapan master: Listrik (11 section), Umum (12), Boiler Kelas I (12), Boiler Kelas II (12), Penggerak Mula I (12), Penggerak Mula II (12), PTP I (12), dan PTP II (12), total **95 ID section**. Setiap ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa section bersarang, dan class variant sesuai frontmatter.

**Batas verifikasi:** CI tidak mengonfirmasi jadwal, biaya, metode, durasi angkatan, lokasi, instruktur, persyaratan administrasi kelas, atau kesiapan operasional Adyuta. Status regulasi perlu diperiksa kembali saat konten dipublikasikan.


## Pemeriksaan commit terbaru — content-driven training visuals dan featured images (2026-12-11)

**Commit:** `41b539929bedcbbcebcb218a57405399cbb02bca`  
**Judul:** `feat: add content-driven training visuals and featured images`  
**CI:** run `48757502912`, conclusion `success`.

### Cakupan perubahan

Commit ini memperluas fondasi presentasi halaman training:
- Menambahkan registry komponen section dengan pilihan visual eksplisit melalui properti `component` pada frontmatter, termasuk varian Ocla dan Cerry untuk notice, metric grid, editorial list, numbered list, risk grid, audience grid, requirements, legal references, program outcomes, program brief, objective path, FAQ, schedule, dan CTA.
- Menambahkan `ObjectivePathSection` dan sejumlah komponen presentasi khusus.
- Memperbarui `TrainingBlockRenderer` untuk memilih komponen melalui registry, sambil mempertahankan fallback kompatibilitas berdasarkan tipe block lama.
- Menambahkan `featuredImage` pada schema training dan resolver fallback; `PageHero` dapat menampilkan gambar utama dan metadata `schema.org/DefinedTerm` pada halaman training.
- Menambahkan aset fallback `public/images/hero/training-featured-fallback.webp`.
- Menambahkan utilitas `scripts/image-styles.mjs` dan dependency `sharp` untuk menghasilkan turunan WebP dengan preset `card-icon`, `card-thumb`, `hero`, `social`, dan `avatar`.
- Memperbarui delapan master training yang sudah ada untuk menetapkan component visual pada block dan mengisi featured image fallback.
- Memperbarui tes kontrak, struktur renderer, dan rendered HTML agar mencerminkan komponen serta class visual baru.

### Hasil pemeriksaan

- Workflow `Build and check` selesai sukses. Seluruh langkah unit tests, Astro/TypeScript check + build, rendered HTML tests, dan smoke test development server sukses.
- Registry renderer secara eksplisit memetakan komponen-komponen visual; komponen section yang diperiksa tetap menerima `block.id` sebagai ID elemen `<section>` dan masing-masing menghasilkan heading H2.
- Kontrak ID section dan pemisahan satu section per komponen tetap menjadi fondasi yang harus dipertahankan saat membuat master berikutnya.
- Featured image kini didukung pada schema dan hero. Namun delapan master yang disentuh memakai satu aset fallback generik; ini belum dapat dianggap sebagai visual featured image yang unik/relevan untuk masing-masing program. Penggantian dengan gambar faktual dan teks alternatif spesifik tetap menjadi pekerjaan visual QA.
- Utilitas gambar memakai `sharp` dan menyediakan preset output. Commit ini belum dengan sendirinya membuktikan semua aset telah dikonversi atau pipeline gambar telah dipakai pada konten nyata.

### Temuan tindak lanjut

#### R-10 — Pemilihan component masih opsional pada schema dan validator
**Prioritas: sedang — perlu diselaraskan dengan kontrak konten sebelum migrasi lebih jauh**

Pada `src/content.config.ts`, properti `component` masih `.optional()` untuk setiap tipe block. `src/lib/training-block-contract.ts` juga hanya memvalidasi component ketika properti tersebut tersedia. Jika tidak diisi, `TrainingBlockRenderer` masih memilih komponen melalui fallback `switch` berdasarkan `block.type`.

Perilaku fallback menjaga kompatibilitas master lama, tetapi belum menegakkan ketentuan baru bahwa pemilihan komponen section ditentukan secara eksplisit oleh data konten. Untuk master baru, tetapkan `component` secara eksplisit pada setiap block; pertimbangkan validasi wajib atau kebijakan migrasi yang jelas setelah seluruh master lama diperbarui. Jangan menghapus fallback kompatibilitas sebelum semua data lama dimigrasikan dan diuji.

#### R-11 — Featured image semua master masih memakai aset fallback generik
**Prioritas: sedang — pekerjaan visual QA**

Delapan master yang diperbarui menetapkan `featuredImage.src` ke `/images/hero/training-featured-fallback.webp`. Ini memenuhi jalur render dan fallback teknis, tetapi belum memberikan representasi visual yang kontekstual untuk masing-masing program. Siapkan gambar yang relevan, terverifikasi, konsisten, dan memiliki alt text deskriptif sebelum menganggap featured image selesai.

### Status

Commit `41b5399` lulus CI dan memperluas kemampuan renderer serta image pipeline. Tidak ada perubahan kode aplikasi yang dilakukan dalam review ini. Temuan R-10 dan R-11 dicatat untuk tindak lanjut; visual QA pada viewport nyata dan audit aksesibilitas/performa tetap diperlukan.


## Pemeriksaan master kesembilan — Petugas Damkar Kelas A (2026-12-11)

**Commit konten awal:** `d917998a06ed4897461549b4759f7a51424c2731`  
**Commit koreksi frontmatter:** `f769d32aa447bff74347d0a1766704d2faa10256`  
**Commit rendered HTML test:** `1f5907b4f01ab31cfe08aa62178a28ce360a712e`

Kandidat Pusattraining `damkar-kelas-a.md` diperiksa penuh dan digunakan hanya sebagai peta topik. Rujukan utama Kepmenaker KEP.186/MEN/1999 masih berstatus berlaku menurut JDIH Kemnaker. Master membedakan nama katalog “Petugas Damkar Kelas A”, Paket A/Tingkat Ahli Madya pada Lampiran II, dan peran formal Ahli K3 Spesialis Penanggulangan Kebakaran pada Pasal 10 serta Lampiran III. Persyaratan formal ditulis sesuai Pasal 10: sehat jasmani/rohani, D3 teknik, masa kerja lima tahun pada perusahaan yang bersangkutan, riwayat pembinaan Dasar I, Dasar II, Ahli K3 Pratama, dan Ahli Madya, serta surat penunjukan. Kurikulum 60 JP disebut sebagai acuan regulasi, bukan durasi kelas Adyuta.

Master memiliki 12 block dengan ID eksplisit, component visual eksplisit, tujuan program/pembelajaran terpisah, tujuh kelompok materi, dan lima FAQ. Jadwal, biaya, metode, lokasi, dan fakta operasional Adyuta tidak diambil dari kandidat sumber.

**Verifikasi CI:**
- Run awal `48757958045` gagal pada `Check and build` karena frontmatter master belum memiliki delimiter penutup. Unit tests pada run tersebut sukses.
- Kesalahan delimiter diperbaiki pada commit `f769d32`.
- Run `48758071821` pada commit `f769d32` sukses untuk seluruh langkah: unit tests, Astro/TypeScript check + build, rendered HTML tests, dan smoke test development server.

Rendered HTML test kini memeriksa sembilan master dengan total **107 ID section**. Untuk halaman Damkar Kelas A, seluruh 12 ID diuji muncul tepat sekali, satu H2 non-kosong, tanpa nested section, dan class komponen sesuai fixture.

**Batas verifikasi:** CI tidak mengonfirmasi kesiapan angkatan, biaya, metode, lokasi, instruktur, persyaratan administrasi kelas, ataupun status penunjukan peserta. Featured image masih menggunakan aset fallback generik dan perlu visual QA/penggantian aset relevan sebelum halaman dipublikasikan sebagai halaman visual final.


## Pemeriksaan commit terbaru — validasi definisi training (2026-12-11)

**Commit:** `33b081d3303c3938474064747e841c63be25f85e`  
**Judul:** `fix: enforce training definition wording`  
**CI:** run `48759082044`, conclusion `success`.

### Perubahan
- Menambahkan `isValidTrainingDefinition(title, description)` pada `src/lib/training-block-contract.ts`.
- Deskripsi master kini harus berupa string nonkosong dan diawali tepat dengan `[title] adalah `.
- Validator training mengeluarkan issue bila pola definisi tersebut tidak dipenuhi.
- Menambahkan unit test untuk definisi valid, frasa pembuka yang tidak sesuai, dan pelaporan issue pada master invalid.
- Mengubah pembuka deskripsi Petugas Damkar Kelas A dari “merupakan” menjadi “adalah”.

### Hasil dan implikasi
CI sukses. Validasi ini kini menjadi kontrak wajib untuk semua master training yang diproses validator. Master baru harus memulai deskripsi frontmatter dengan judul persis, diikuti kata “adalah”; periksa juga batas panjang definisi yang diberlakukan oleh skrip/check lain. Perubahan tidak mengubah kontrak section ID, H2, atau pemilihan komponen visual.


## Pemeriksaan master kesepuluh — Petugas Damkar Kelas B (2026-12-11)

**Commit master:** `079c32f2f292dbb5fa244bc7faec0d754e2407b5`  
**Commit rendered HTML test:** `6a93f28be1ee01e224d32a0bac8a012116ecf0ff`  
**CI:** run `48759398232`, conclusion `success`.

Kandidat Pusattraining `damkar-kelas-b.md` diperiksa penuh. Istilah kandidat “Ketua Regu” tidak dipakai karena bertentangan dengan pemetaan Kepmenaker KEP.186/MEN/1999. Pasal 9 dan Lampiran III memetakan tingkat B sebagai Koordinator Unit Penanggulangan Kebakaran; Lampiran II memetakan Paket B sebagai Tingkat Ahli Pratama. Syarat formal Pasal 9 dicantumkan lengkap: sehat jasmani/rohani, minimal SLTA, masa kerja minimal lima tahun pada perusahaan yang bersangkutan, serta kursus Dasar I, Dasar II, dan Ahli K3 Pratama. Pasal 9 tidak menyebut batas usia khusus. Kurikulum Paket B sebanyak 60 JP @45 menit dicantumkan sebagai acuan regulasi, bukan durasi kelas Adyuta.

Master memiliki `12` block, `12` pilihan component eksplisit, dan `12` ID unik; terdiri atas 12 section dengan Tujuan Program dan Tujuan Pembelajaran terpisah, tujuh kelompok materi, serta lima FAQ. Definisi frontmatter dimulai dengan judul persis diikuti “adalah”, sesuai validator kontrak terbaru. Jadwal, metode, lokasi, biaya, instruktur, batch, dan fakta operasional Pusattraining tidak dimigrasikan ke Adyuta.

**Verifikasi CI:** run `48759398232` sukses untuk unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server. Rendered HTML test mencakup sepuluh master dengan total **119 ID section**. Untuk halaman Damkar Kelas B, seluruh 12 ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class section sesuai fixture.

**Batas verifikasi:** CI tidak mengonfirmasi kesiapan angkatan, biaya, metode, lokasi, instruktur, dokumen administrasi kelas, maupun keputusan penunjukan Koordinator Unit. Featured image masih menggunakan aset fallback generik dan memerlukan visual QA/penggantian gambar relevan.


## Pemeriksaan master kesebelas — Petugas Damkar Kelas C (2026-12-11)

**Commit master:** `08c7cb85ae498fc2f012f2665dc0ac0fe72de99e`  
**Commit rendered HTML test:** `cb7c6ac8f6b841c2d2e184fd81e74d164621af19`  
**CI:** run `48760104238`, conclusion `success`.

Kandidat Pusattraining `damkar-kelas-c.md` diperiksa penuh. Materi kandidat dibandingkan dengan Kepmenaker KEP.186/MEN/1999. Master menjelaskan padanan formal Kelas C sebagai anggota Regu Penanggulangan Kebakaran dan Paket C sebagai kursus Tingkat Dasar II. Pasal 8 ayat (1) memuat tugas regu; Pasal 8 ayat (2) mensyaratkan sehat jasmani/rohani, usia 25–45 tahun, pendidikan minimal SLTA, serta kursus Dasar I dan Dasar II. Lampiran II menetapkan Paket C sebanyak 60 JP @45 menit, termasuk praktik pemadaman APAR/hidran/penyelamatan 16 JP dan evaluasi 4 JP. Pasal 13–14 tentang sertifikat dan penyelenggara PJK3 yang ditunjuk dijelaskan tanpa menjanjikan sertifikasi otomatis.

Master memiliki `12` block, `12` pilihan component eksplisit, dan `12` ID unik; terdiri atas 12 section dengan Tujuan Program dan Tujuan Pembelajaran terpisah, delapan kelompok materi, serta lima FAQ. Deskripsi frontmatter berjumlah `48` kata dan diawali dengan judul persis diikuti “adalah”, sesuai kontrak validasi terbaru. Jadwal, metode, lokasi, biaya, instruktur, batch, dan fakta operasional Pusattraining tidak dimigrasikan ke Adyuta.

**Verifikasi CI:** run `48760104238` sukses untuk unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server. Rendered HTML test mencakup sebelas master dengan total **131 ID section**. Untuk halaman Damkar Kelas C, seluruh 12 ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class section sesuai fixture.

**Batas verifikasi:** CI tidak mengonfirmasi kesiapan angkatan, biaya, metode, lokasi, instruktur, dokumen administrasi kelas, penunjukan anggota Regu, atau status penunjukan PJK3. Featured image masih menggunakan aset fallback generik dan memerlukan visual QA/penggantian gambar relevan.


## Pemeriksaan master kedua belas — Petugas Damkar Kelas D (2026-12-11)

**Commit master:** `bb4a70db31f4c31628d237867305f88152edf3be`  
**Commit rendered HTML test:** `a25f9eeae908ef35ccce2cdbc13b41bea0993388`

Kandidat Pusattraining `damkar-kelas-d.md` diperiksa penuh. Materi kandidat hanya dipakai sebagai peta topik dan diverifikasi terhadap Kepmenaker KEP.186/MEN/1999. Master memetakan Kelas D pada Petugas Peran Kebakaran (Pasal 5 huruf a dan Pasal 7) serta Paket D/Tingkat Dasar I pada Lampiran II. Lampiran III menyebut tingkat D sebagai Pemimpin Petugas Peran Kebakaran, sementara nomenklatur formal tugas dan syarat tetap mengikuti Pasal 7.

Pasal 7 ayat (1) memuat tugas identifikasi/pelaporan bahaya, pemadaman tahap awal, pengarahan evakuasi, koordinasi dengan instansi terkait, dan pengamanan lokasi. Pasal 7 ayat (2) mensyaratkan sehat jasmani/rohani, pendidikan minimal SLTP, dan kursus teknis Dasar I. Tidak ada syarat usia pada pasal tersebut. Master tidak mengadopsi syarat SLTA/administrasi kandidat penyedia.

Lampiran II menetapkan Paket D sebanyak **25 JP @45 menit**, terdiri dari norma K3 (4 JP), manajemen kebakaran (2 JP), teori api/pencegahan/pemadaman (4 JP), pengenalan proteksi pasif/aktif (4 JP), prosedur darurat (2 JP), praktik APAR/hidran (6 JP), dan evaluasi (3 JP). Angka ini dinyatakan sebagai kurikulum regulasi, bukan durasi kelas Adyuta. Pasal 13–14 dijelaskan dengan kehati-hatian terkait hak sertifikat dan penyelenggara PJK3 yang ditunjuk.

Master memiliki 12 block, 12 component eksplisit, 12 ID unik, tujuan program dan tujuan pembelajaran terpisah, tujuh kelompok materi, serta lima FAQ. Deskripsi frontmatter dimulai dengan judul persis diikuti “adalah”. Jadwal, metode, lokasi, biaya, instruktur, batch, administrasi, dan fakta operasional Pusattraining tidak dimigrasikan.

**Verifikasi CI:** run awal `48760605076` pada commit test `a25f9ee` gagal pada Check and build karena block jadwal menggunakan type yang tidak ada di schema (`training-schedule`). Unit tests lulus; rendered HTML dan smoke test terlewati. Type diperbaiki menjadi `training-schedule-list` dengan properti empty-state sesuai master C, melalui commit `b8c3d1e1c529476ecfcc4c1566eb34a0f27c4825`. Test fixture juga ditambah pemeriksaan keunikan ID per halaman pada commit `20fa47fd48ca2299da2e43dc5e0f730cbcdc6f6f`. Workflow run `48760745367` (run #250) pada commit tersebut selesai dengan conclusion `success`: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Fixture mencakup dua belas master dengan total **143 ID section** (11 + 11 × 12). Setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class section sesuai fixture.

**Batas verifikasi:** CI tidak membuktikan kesiapan angkatan, biaya, metode, lokasi, instruktur, administrasi kelas, status penunjukan PJK3, atau penerbitan sertifikat. Featured image masih menggunakan fallback generik dan memerlukan visual QA/penggantian aset relevan.


## Pemeriksaan master ketiga belas — Petugas K3 Penyelamat Ruang Terbatas (Rescuer) (2026-12-11)

**Commit master:** `9735c512e7225bd8ceb9f53fc30e6398813af727`  
**Commit rendered HTML test:** `7d0433426a7fb6029a8cd90a2c32f527cd119b57`

Kandidat Pusattraining `training-petugas-penyelamat-ruang-terbatas.md` diperiksa penuh. Peta topik kandidat dicocokkan dengan Permenaker 11/2023, Kepmenaker 233/2023, dan SKKNI KEP.326/MEN/XII/2011. Master menggunakan nomenklatur formal Petugas K3 Penyelamat Ruang Terbatas dan pemetaan KKNI Kualifikasi 6; tidak menyamakan rescuer dengan entrant, attendant, atau Teknisi K3 Ruang Terbatas.

Permenaker 11/2023 Pasal 28 menetapkan tugas identifikasi potensi bahaya, pelaporan kondisi tidak aman, tanggung jawab kegiatan penyelamatan, bantuan pemeriksaan oleh Pengawas Ketenagakerjaan, serta kewenangan melakukan penyelamatan dan memberi rekomendasi tindakan. Pasal 17 memuat unsur minimum rencana tanggap darurat ruang terbatas. Pasal 19–22 mengatur personel, kompetensi, dan Lisensi K3. Kepmenaker 233/2023 memetakan jabatan Petugas Penyelamat/Rescuer Ruang Terbatas pada KKNI Kualifikasi 6 dan memuat aturan pengemasan 22 unit kompetensi.

Klaim kandidat berupa durasi tiga hari, metode blended, pendidikan minimal SMU, pengalaman dua tahun, serta dokumen administrasi tidak diadopsi. Tidak ada durasi kelas Adyuta yang dikonfirmasi. Persyaratan usia minimal 18 tahun, surat sehat dokter, sertifikat kompetensi, dan pas foto adalah dokumen permohonan Lisensi K3 menurut Pasal 22, bukan persyaratan pendaftaran kelas. Master tidak menjanjikan penerbitan sertifikat kompetensi atau Lisensi K3 otomatis.

Master terdiri dari 12 block dengan 12 component eksplisit dan 12 ID section unik; Tujuan Program dan Tujuan Pembelajaran dipisah; delapan kelompok materi dan lima FAQ disertakan. Jadwal dan informasi operasional Adyuta tetap berupa empty state/konfirmasi.

**Verifikasi CI:** run awal `48761242317` pada commit `7d04334` gagal pada Check and build karena slug di master tidak sama dengan whitelist bisnis pada `src/lib/approved-training-programs.ts`. Unit tests sukses; rendered HTML dan smoke test terlewati. Slug `slug` dan `trainingSlug` diselaraskan dengan katalog resmi `petugas-k3-penyelamat-ruang-terbatas` pada commit `7aa494e`, dan fixture route diperbarui pada commit `5ac7ce1`. Workflow ulang `48761377363` (run #259) pada commit test `5ac7ce1` selesai dengan conclusion `success`: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Fixture mencakup tiga belas master dengan **155 ID section** (11 + 12 × 12). Setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki nested section, dan class sesuai fixture.

**Batas verifikasi:** CI tidak mengonfirmasi kesiapan angkatan, biaya, durasi, metode, lokasi, instruktur, administrasi, penunjukan petugas, status penyelenggara, sertifikat kompetensi, atau penerbitan Lisensi K3. Featured image masih menggunakan fallback generik dan memerlukan visual QA/penggantian aset relevan.


---

## Pemeriksaan master keempat belas — Supervisi Perancah (2026-12-11)

**Commit master:** `691d52540ddf8103929fe72dabe3af361a1f414c`  
**Commit rendered HTML test:** `9546d6f5a73a5681fe3e8306e108e342fb78d6ef`

Kandidat `betracom/pusattraining/src/content/trainings/supervisi-k3-perancah.md` diperiksa penuh. Kandidat dipakai hanya sebagai peta topik. Klaim durasi lima hari, metode blended, batch, biaya, lokasi, platform, fasilitas, instruktur, dan administrasi penyedia tidak diadopsi sebagai fakta Adyuta.

Rujukan khusus adalah KEP.74/PPK/XII/2013 tentang Lisensi K3 Bidang Supervisi Perancah; TemanK3 Kemnaker mencatat status berlaku. Lampiran keputusan menetapkan persyaratan pembinaan berupa sehat, pendidikan minimal SLTA dengan pengalaman minimal dua tahun di bidang perancah, dan telah mengikuti pembinaan Teknisi Perancah. Lampiran menetapkan pembinaan sekurang-kurangnya 50 jam. Angka ini adalah acuan keputusan, bukan durasi kelas Adyuta. Lisensi berlaku tiga tahun dan dapat diperpanjang.

Kepmenaker 46/2022 menetapkan SKKNI Operasi Scaffolding dan mencabut Kepmenaker 214/2017. Unit F.43SCF00.016.3 mengatur pengawasan proses operasi, termasuk pemeriksaan kompetensi personel dan kepatuhan prosedur pemasangan/pembongkaran. Unit F.43SCF00.017.2 mengatur pemeriksaan hasil pemasangan, verifikasi melalui scafftag, pemeriksaan periodik, dan dokumentasi. Permenaker 9/2016 Pasal 15, PER.01/MEN/1980, dan UU 1/1970 menjadi acuan keselamatan tambahan.

Master terdiri dari 12 block dengan 12 component eksplisit dan 12 ID section unik; Tujuan Program dan Tujuan Pembelajaran dipisah; delapan kelompok materi dan lima FAQ disertakan. Persyaratan pembinaan dibedakan dari administrasi kelas. Master tidak menjanjikan penerbitan Lisensi K3 otomatis. Jadwal dan informasi operasional Adyuta tetap empty state/konfirmasi.

**Verifikasi CI:** workflow run `48761991893` (run #265) pada commit test `9546d6f` selesai dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan fixture menjadi empat belas master dengan **167 ID section** (11 + 13 × 12). Setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture.

**Batas verifikasi:** CI tidak mengonfirmasi status penunjukan PJK3, penerbitan Lisensi K3 untuk peserta, durasi aktual angkatan Adyuta, biaya, jadwal, metode, lokasi, instruktur, atau kesiapan operasional. Featured image masih menggunakan fallback generik dan memerlukan visual QA/penggantian aset relevan.


---

## Tahap 15/22 — Teknisi K3 Deteksi Gas Ruang Terbatas

**Commit master:** `774c2f6c756c33c5e115ed5cdeaf0bd5513e342b`

Kandidat Pusattraining langsung tidak ditemukan pada audit source mapping. Materi tidak dipadankan secara otomatis dengan Teknisi K3 Ruang Terbatas (CSE) atau Authorized Gas Tester; standar sektoral dipetakan secara eksplisit dan dibatasi konteks penerapannya.

Acuan utama adalah Permenaker 11/2023. Pasal 1 angka 6 mendefinisikan penugasan Teknisi Deteksi Gas; Pasal 12 mewajibkan pengujian sebelum dan selama pekerjaan dengan alat terkalibrasi serta metode sesuai standar teknis; Pasal 19–21 mengatur personel dan pembuktian kompetensi; Pasal 27 menetapkan tugas dan kewenangan pengukuran serta rekomendasi. Lampiran menetapkan Formulir Bebas Gas Berbahaya dengan masa berlaku tidak lebih dari delapan jam sejak penerbitan.

Acuan kompetensi pendukung:
- Kepmenaker 130/2018 — SKKNI Authorized Gas Tester untuk sektor jasa penunjang migas.
- Kepmenaker 118/2024 — unit B.06KKK00.009.3 Mengoperasikan Alat Uji Gas di Industri Migas.
- KEP.326/MEN/XII/2011 — SKKNI Bekerja di Ruang Terbatas, termasuk unit pengawasan pengetesan gas atmosfer.
- OSHA 1910.146 hanya dipakai sebagai referensi praktik urutan pengujian, bukan pengganti ketentuan Indonesia.

Master dibuat dengan 12 block, 12 component eksplisit, 12 ID section unik, tujuan program/pembelajaran terpisah, sembilan kelompok materi, dan enam FAQ. Konten menekankan pemilihan alat, pemeriksaan/kalibrasi, pengambilan sampel, pengujian berulang, interpretasi hasil, alarm, dokumentasi, dan batas kewenangan. Tidak menetapkan angka aman universal atau menjanjikan sertifikat/Lisensi K3 otomatis. Data jadwal, durasi, metode, biaya, lokasi, instruktur, dan administrasi Adyuta tidak dikarang.

**Status:** selesai. Workflow run `48763181571` (run #275) pada commit tracker `803e6df` selesai dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses.


---

## Tahap 16/22 — Teknisi K3 Listrik

**Commit master:** `62e845a01d079a77cafc41c7724bd025d12ab449`

Kandidat Pusattraining `betracom/pusattraining/src/content/trainings/teknisi-k3-listrik.md` dibaca penuh. Topik teknis disaring sebagai peta bahasan; harga, jadwal, metode, lokasi, instruktur, dan persyaratan administrasi sumber tidak diadopsi.

Acuan utama: Permenaker 12/2015 jo. Permenaker 33/2015 dan SKKNI K3 Ketenagalistrikan Kepmenaker 131/2018. Permenaker 12/2015 Pasal 1 angka 17 mendefinisikan Teknisi K3 Listrik sebagai tenaga teknis yang memiliki keterampilan K3 listrik dan lisensi dari Menteri/pejabat yang ditunjuk. Pasal 6 ayat (3) menyebut Teknisi K3 Listrik pada perusahaan/PJK3 untuk pemasangan dan pemeliharaan. SKKNI 131/2018 membedakan ruang lingkup Ahli K3 Listrik (perencanaan, pemasangan, pemeliharaan, pemeriksaan, pengujian), Teknisi K3 Listrik (pemasangan dan pemeliharaan), dan Operator K3 Listrik (pemasangan/pemeliharaan pada instalasi pemanfaatan).

Acuan tambahan: KEP.48/PPK&K3/VIII/2015 sebagai pedoman pembinaan (salinan yang ditemukan bukan host resmi JDIH; status administratif perlu konfirmasi), Permen ESDM 10/2021, dan standar SNI/PUIL yang berlaku. Permenaker 11/2026 Pasal 53 mencabut ketentuan tertentu tentang Pengawas Ketenagakerjaan spesialis bidang K3 yang terkait Permenaker 12/2015 dan 33/2015; ini bukan pencabutan keseluruhan Permenaker 12/2015.

Master dibuat dengan 12 block, 12 component eksplisit, 12 ID section unik, tujuan program dan tujuan pembelajaran terpisah, serta 14 kelompok materi. Materi membahas identifikasi bahaya, persiapan kerja, isolasi energi/LOTO, APD dan alat ukur, pemasangan/pemeliharaan, pembumian, penyalur petir, ruang khusus, P3K, dan pelaporan. Tidak menyamakan kewenangan teknisi dengan Ahli K3 Listrik, tidak mengklaim kewenangan pemeriksaan/pengujian formal, dan tidak menjanjikan Lisensi K3 otomatis. Persyaratan pengalaman dua tahun pada sumber penyedia tidak diperlakukan sebagai syarat hukum universal.

Jadwal, durasi, biaya, metode, lokasi, instruktur, dan administrasi Adyuta tidak dikarang. Featured image masih fallback generik dan perlu aset visual kontekstual.

**Status:** selesai. CI awal run #276 gagal pada kontrak deskripsi dan telah diperbaiki pada commit `642a1619bfc48118b640f99005b21940515aa5ef`. Workflow run `48764303200` (run #281) pada commit tersebut berstatus `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Fixture mencakup 16 master dengan 191 ID section (11 + 15 × 12).


---

## Tahap 17/22 — Teknisi K3 Ruang Terbatas (CSE)

**Commit master:** `ab312093d21c49fcd88d231abc01fa3ca9195275`  
**Commit rendered HTML fixture:** `fa8a4c7a4f6d35296fd55fe6534fc24b791c0762`

Kandidat `betracom/pusattraining/src/content/trainings/training-k3-bahaya-confined-space.md` dibaca penuh. Berkas tersebut memang berjudul Teknisi K3 Ruang Terbatas dan dipakai sebagai peta topik. Informasi penyedia sumber—jadwal, batch, durasi tiga hari, metode blended, biaya, lokasi, instruktur, kontak, serta administrasi—tidak dimigrasikan menjadi fakta Adyuta.

Acuan utama adalah Permenaker 11/2023 tentang K3 di Ruang Terbatas. Pasal 1 angka 5 mendefinisikan Teknisi K3 Ruang Terbatas sebagai pekerja/buruh yang ditunjuk Pengurus untuk melaksanakan pekerjaan di ruang terbatas. Pasal 19–20 mengatur personel K3 dan bukti kompetensi melalui sertifikat kompetensi sesuai ketentuan/SKKNI. Pasal 22 mengatur Lisensi K3: permohonan oleh Pengusaha/Pengurus atau pejabat yang ditunjuk, usia minimal 18 tahun, surat keterangan sehat untuk bekerja di ruang terbatas, sertifikat kompetensi sesuai jenis/kualifikasi, serta pas foto 2x3 berlatar merah. Ketentuan lisensi tidak boleh disamakan dengan syarat pendaftaran kelas.

Pasal 26 menetapkan tugas teknisi untuk melaksanakan ketentuan K3, mengidentifikasi potensi bahaya, melaporkan kondisi tidak aman, dan membantu pemeriksaan ruang terbatas. Kewenangannya mencakup pemasangan, perakitan, pemeliharaan, perawatan, perbaikan, dan/atau pemeriksaan rangkaian, instalasi, perlengkapan, peralatan, atau komponen di ruang terbatas, serta tindakan korektif/rekomendasi penghentian pekerjaan ketika ditemukan potensi bahaya keadaan darurat.

Batas kewenangan dipisahkan secara eksplisit:
- Teknisi Deteksi Gas Ruang Terbatas memiliki kewenangan pengukuran atmosfer berbahaya dan rekomendasi hasil pengukuran (Pasal 27).
- Petugas K3 Penyelamat Ruang Terbatas memiliki kewenangan penyelamatan (Pasal 28).
- Izin Masuk diberikan oleh Penanggung Jawab Area setelah pemeriksaan kesesuaian syarat K3 oleh Ahli K3 (Pasal 7–8).
- Teknisi CSE memahami koordinasi pengujian atmosfer, izin masuk, dan tanggap darurat, tetapi tidak diklaim otomatis memiliki kewenangan personel lain.

KEP.326/MEN/XII/2011 menetapkan SKKNI Bekerja di Ruang Terbatas dan berstatus berlaku pada JDIH Kemnaker. Paket Teknisi Ruang Terbatas (TRT) mencakup unit regulasi, kontribusi JSA, APD, LOTO, ventilasi, penilaian perubahan kondisi, komunikasi, kontribusi izin kerja, pekerjaan sesuai prosedur, APAR, P3K, dan tanggap darurat. SKKNI mencantumkan pengalaman operator teknik minimal tiga tahun dan persyaratan kesehatan sebagai syarat keahlian TRT; master menjelaskan bahwa penerapan syarat ini pada pendaftaran kelas/skema sertifikasi harus dikonfirmasi kepada LSP dan instansi terkait, bukan diasumsikan universal.

Master berisi 12 block dengan 12 component eksplisit dan 12 ID section unik. Tujuan Program dan Tujuan Pembelajaran dipisah. Materi mencakup regulasi, karakteristik ruang, identifikasi bahaya, JSA, izin masuk, LOTO, ventilasi, koordinasi pengujian atmosfer, komunikasi, APD, pelaksanaan pekerjaan teknis, perubahan kondisi, tindakan korektif, pelaporan, dan evaluasi. Delapan FAQ menjawab perbedaan peran, izin masuk, pengukuran gas, sertifikasi, pengalaman, dan informasi angkatan.

**Status CI:** run awal #289 pada commit fixture `fa8a4c7` gagal pada kontrak description karena deskripsi belum diawali nama program lengkap diikuti kata “adalah”. Deskripsi diperbaiki pada commit master `048d162`. Workflow run `48766659494` (run #294) pada commit fixture `5eccb26` selesai dengan conclusion `success`: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan fixture menjadi 17 master dengan **203 ID section**. Setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tidak memiliki nested section, dan class sesuai fixture.

**Batas verifikasi:** CI tidak memverifikasi kelayakan individu, sertifikat kompetensi, penerbitan Lisensi K3, penunjukan personel, status penyelenggara, fasilitas praktik, atau informasi operasional angkatan Adyuta. Featured image masih fallback generik dan memerlukan visual QA/penggantian aset relevan.


---

## Pemeriksaan master kedelapan belas — Teknisi Perancah (2026-12-11)

**Commit master:** `c2d1122e9d56f417fda448808bc2f9619f775e2b`

Kandidat Pusattraining `teknisi-k3-perancah.md` diperiksa penuh. Materi sumber digunakan sebagai peta topik, sedangkan jadwal, durasi empat hari, metode blended, lokasi, biaya, instruktur, persyaratan administrasi, dan klaim sertifikat/lisensi penyedia tidak dimigrasikan menjadi fakta Adyuta.

Acuan kompetensi utama adalah Kepmenaker 46/2022 tentang SKKNI Operasi Scaffolding, berstatus berlaku pada JDIH Kemnaker dan mencabut Kepmenaker 214/2017. SKKNI membedakan kompetensi K3 scaffolding, komunikasi, kerja di ketinggian pada scaffolding, persiapan lokasi, pemasangan simple scaffold, pemasangan complex scaffold, pembongkaran, pengawasan operasi, serta pemeriksaan hasil pemasangan. Simple scaffold dapat dioperasikan scaffolder tingkat dasar/level 2 atau tingkat lanjut/level 1; complex scaffold hanya untuk scaffolder tingkat lanjut/level 1.

Batas peran ditulis eksplisit. Teknisi berfokus pada pekerjaan teknis pemasangan/pembongkaran sesuai kompetensi dan prosedur. Unit F.43SCF00.016.3 mengatur pengawasan operasi, sedangkan F.43SCF00.017.2 mengatur pemeriksaan hasil pemasangan termasuk verifikasi kelayakan, scafftag, dan pemeriksaan periodik. Master tidak menyamakan fungsi teknisi dengan supervisi atau persetujuan kelayakan.

PER.01/MEN/1980 (JDIH: berlaku) digunakan sebagai acuan K3 konstruksi dan persyaratan perancah aman. Permenaker 9/2016 (JDIH: berlaku) menjadi acuan tambahan pekerjaan pada ketinggian. Keputusan Dirjen PHI dan Wasnaker 20/DJPPK/VI/2004 tentang Sertifikasi Kompetensi K3 Bidang Konstruksi Bangunan tercatat berlaku pada TemanK3 Kemnaker, tetapi naskah lengkap/diktum yang mengonfirmasi persyaratan khusus Teknisi Perancah tidak berhasil diverifikasi; karena itu master tidak menetapkan pendidikan, pengalaman, masa berlaku, atau lisensi yang tidak terbukti. KEP.74/PPK/XII/2013 dijelaskan hanya sebagai acuan Supervisi Perancah; lampirannya mensyaratkan pembinaan Teknisi Perancah sebagai prasyarat pembinaan supervisi.

Master memiliki 12 block, 12 component eksplisit, dan 12 ID section unik. Tujuan Program dan Tujuan Pembelajaran dipisah. Materi meliputi dasar K3 konstruksi, jenis/komponen, gambar kerja, persiapan lokasi, material, K3 ketinggian, pemasangan simple/complex scaffold sesuai tingkat kompetensi, pemeliharaan dasar, pembongkaran, komunikasi, dan pelaporan. Tidak ada klaim sertifikat atau Lisensi K3 otomatis. Jadwal, biaya, durasi, metode, lokasi, instruktur, dan administrasi Adyuta tidak dikarang.

**Status review:** selesai. Fixture rendered HTML ditambahkan pada commit `9d8c0ed`. Workflow run `48767588141` (run #303) selesai dengan conclusion `success`: unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya sukses. Cakupan fixture menjadi 18 master dengan **215 ID section**; setiap ID diuji muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture. Tidak ada temuan penghambat pada master ini.


---

## Review konten: TKBT I (2026-12-11)

Sumber utama: Permenaker 9/2016 (JDIH Kemnaker, status berlaku), khususnya Pasal 35–37 dan Lampiran bagian B serta E. Kepmenaker 393/2020 (JDIH Kemnaker, status berlaku) dipakai sebagai acuan SKKNI pendukung dan menggantikan Kepmenakertrans 325/2011.

Master src/content/trainings/tkbt-i.md memiliki 12 block dengan 12 component eksplisit dan 12 ID section unik. Tujuan program dan tujuan pembelajaran dipisahkan. Kurikulum mengikuti tujuh baris materi resmi berjumlah 10 JP; persyaratan kualifikasi mengikuti Lampiran. Materi menegaskan bahwa TKBT I terbatas pada pekerjaan di lantai kerja tetap/sementara dengan perlindungan yang ditentukan dan akses tangga. Tidak ada penyamaan dengan TKBT II atau TKPK/rope access, serta tidak ada klaim kewenangan penyelamatan teknis atau perancangan angkur.

Tidak ditemukan klaim durasi kalender, metode, biaya, lokasi, instruktur, jadwal, administrasi kelas, atau penerbitan Lisensi K3 otomatis. Featured image masih menggunakan fallback generik. Fixture rendered HTML diverifikasi pada commit `b185823`. Workflow run `48768810563` (run #313) berakhir dengan conclusion `success`; unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 19 master dengan **227 ID section**; setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture. Tidak ada temuan penghambat pada master ini.


---

## Review konten: TKBT II (2026-12-11)

**Sumber utama:** Permenaker Nomor 9 Tahun 2016 tentang K3 dalam Pekerjaan pada Ketinggian, status JDIH Kemnaker: berlaku. Pasal 37 menetapkan tugas dan kewenangan TKBT II; Lampiran bagian B menetapkan persyaratan kualifikasi; Lampiran bagian E menetapkan kurikulum 20 JP. Kepmenaker 393/2020 (JDIH Kemnaker: berlaku) digunakan sebagai acuan SKKNI pendukung.

Kandidat Pusattraining `training-tkbt-2.md` diperiksa penuh. Materi sumber dipakai sebagai peta topik saja; informasi penyedia seperti durasi tiga hari, blended/full offline, jadwal, biaya, lokasi, dan administrasi tidak diwariskan ke Adyuta.

Master `src/content/trainings/tkbt-ii.md` memiliki 12 block, 12 component eksplisit, dan 12 ID section unik. Tujuan Program dan Tujuan Pembelajaran dipisahkan. Materi mencakup seluruh alokasi kurikulum resmi 20 JP: peraturan K3 (2), karakteristik lantai kerja (1), perlindungan jatuh dan pembatas gerak (1), faktor jatuh (1), prosedur kerja aman (2), pergerakan struktur horizontal/vertikal (4), kerja pada struktur/posisi miring (1), sistem katrol (1), pertolongan darurat (2), evaluasi teori (2), dan evaluasi praktik (3).

Batas kualifikasi dinyatakan eksplisit: TKBT II adalah kelompok metode pencegahan jatuh, bukan akses tali TKPK. Materi pertolongan darurat tidak dipasarkan sebagai sertifikasi penyelamatan teknis tersendiri. Persyaratan kualifikasi mengikuti Lampiran B: minimum SD/sederajat, kondisi jasmani dan rohani sesuai ketentuan, dan lulus evaluasi pembinaan. Tidak ditambahkan prasyarat lisensi TKBT I atau pengalaman kerja yang tidak disebut sebagai persyaratan TKBT II.

Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi kelas, dan jaminan penerbitan Lisensi K3 tidak diklaim. Featured image masih menggunakan fallback generik dan memerlukan aset visual TKBT II serta QA visual.

**Status verifikasi:** selesai. Workflow run `48769802085` (run #318) pada commit fixture `62d08ede` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 20 master dengan **239 ID section**; setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture. Tidak ditemukan blocker pada konten atau hasil render.


---

## Review konten: TKPK I (2026-12-11)

**Sumber utama:** Permenaker Nomor 9 Tahun 2016 tentang K3 dalam Pekerjaan pada Ketinggian, status JDIH Kemnaker: berlaku. Pasal 38 menetapkan tugas dan kewenangan TKPK I; Lampiran bagian B menetapkan persyaratan kualifikasi; Lampiran bagian F menetapkan kurikulum 30 JP. Kepmenaker 393/2020 (JDIH Kemnaker: berlaku) digunakan sebagai acuan SKKNI pendukung.

Kandidat Pusattraining `training-tkpk-1.md` diperiksa penuh. Kontennya memuat topik seperti lantai kerja tetap/sementara, pergerakan struktur, posisi miring, dan katrol yang bukan daftar kurikulum resmi TKPK I Lampiran F; topik itu tidak dipindahkan ke materi inti. Durasi lima hari, blended, lokasi BATC, usia minimum 18 tahun, dan administrasi penyedia tidak dianggap sebagai fakta Adyuta.

Master `src/content/trainings/tkpk-i.md` memiliki 12 block, 12 component eksplisit, dan 12 ID section unik. Tujuan Program dan Tujuan Pembelajaran dipisahkan. Materi mengikuti seluruh alokasi kurikulum resmi 30 JP: peraturan K3 (2), identifikasi bahaya akses tali (1), *suspension intolerance* (1), faktor jatuh (1), peralatan akses tali (1), simpul dan angkur dasar (2), manuver tali (10), pemanjatan struktur (3), teknik pertolongan diri sendiri/korban menuju arah turun dengan alat turun (2), evaluasi teori (2), dan evaluasi praktik (5).

Batas kewenangan tingkat I dinyatakan eksplisit: pembuatan angkur harus di bawah pengawasan TKPK II/III dan upaya pertolongan operasional dibatasi pada diri sendiri menurut Pasal 38. Materi penunjang kurikulum tentang teknik pertolongan diri sendiri dan korban tidak dipasarkan sebagai kewenangan penyelamatan tim. Persyaratan kualifikasi mengikuti Lampiran B: minimum SD/sederajat, kondisi jasmani dan rohani sesuai ketentuan, serta lulus evaluasi pembinaan. Tidak ditambahkan usia minimum, prasyarat lisensi TKPK sebelumnya, atau pengalaman kerja yang tidak dinyatakan sebagai syarat TKPK I.

Jadwal, durasi kalender, metode, biaya, lokasi, instruktur, administrasi kelas, dan jaminan penerbitan Lisensi K3 tidak diklaim. Featured image masih menggunakan fallback generik dan memerlukan aset visual TKPK I serta QA visual.

**Status verifikasi:** selesai. Workflow run `48770504713` (run #326) pada commit fixture `b92f4aa` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Cakupan fixture menjadi 21 master dengan **251 ID section**; setiap ID muncul tepat sekali, memiliki satu H2 non-kosong, tanpa nested section, dan class sesuai fixture. Tidak ditemukan blocker pada konten atau hasil render.


---

## Pemeriksaan master kedua puluh dua — TKPK II (2026-12-11)

**Commit master:** dc716558f47695e58cc7eb7aa2865a6a91c9b70f

Master src/content/trainings/tkpk-ii.md dibuat setelah pemeriksaan commit terbaru, audit dokumen proyek, riset Permenaker 9/2016, dan pembacaan penuh kandidat Pusattraining training-tkpk-2.md. Materi resmi Lampiran F 35 JP digunakan sebagai struktur kurikulum; daftar materi sumber yang bercampur dengan topik TKBT II tidak disalin. Persyaratan Lampiran B mencakup pendidikan SLTP/sederajat, kesehatan sesuai ketentuan, sertifikat dan lisensi TKPK I yang masih berlaku, 500 jam kerja tingkat I yang tercatat dalam buku kerja, dan kelulusan evaluasi TKPK II.

Konten menegaskan empat kewenangan TKPK II pada Pasal 38 huruf b dan membedakannya dari kewenangan TKPK III untuk menyusun perencanaan sistem keselamatan serta memeriksa angkur untuk keperluan internal. Master berisi 12 block/section dengan ID unik, Tujuan Program dan Tujuan Pembelajaran terpisah, jadwal empty state, serta tanpa klaim operasional Adyuta yang belum dikonfirmasi.

Fixture rendered HTML diperluas ke 22 master dan 263 ID section. **CI terverifikasi:** run `48771369193` pada commit master `dc71655` dan run `48771445975` pada commit fixture `9e4f471` berakhir dengan conclusion `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server seluruhnya lulus. Featured image masih fallback generik; QA visual global dan penggantian aset belum ditutup.


## Review tahap backlog 23/28 — Juru Ikat (Rigger)

**Tanggal:** 2026-12-11  
**HEAD review:** `2b10d509637f7544b18ad9794578a78baf02a0df`  
**Master:** `66e77f4f5e00a68dc9f18107ecd1f6995a3cd783`  
**Fixture:** `2b10d509637f7544b18ad9794578a78baf02a0df`

### Perubahan

- Menambahkan `src/content/trainings/juru-ikat-rigger.md` dengan 12 block/section dan ID eksplisit.
- Menambahkan fixture halaman Juru Ikat pada `tests/training-rendered-html.test.mjs` untuk memeriksa ID, tepat satu H2 per section, tidak ada section bersarang, dan class variant.
- Tidak menambahkan program ini ke whitelist katalog; sesuai aturan backlog, keputusan tersebut menunggu audit dan persetujuan terpisah.

### Review konten

- Materi dan persyaratan didasarkan pada Permenaker 8/2020 Pasal 157, Pasal 166, Pasal 169, Pasal 171, dan Lampiran Pedoman Pembinaan.
- Permenaker 8/2020 telah dicabut sebagian oleh Permenaker 11/2026; pencabutan yang teridentifikasi tidak mencakup Pasal 157 dan Pasal 166.
- 30 JP dicatat sebagai durasi pembinaan dalam Lampiran (dapat disesuaikan), bukan durasi kalender Adyuta.
- Persyaratan penunjukan dibedakan dari syarat pendaftaran kelas; pelatihan tidak dijanjikan otomatis menghasilkan sertifikat kompetensi atau Lisensi K3.
- Tidak ada jadwal, harga, lokasi, metode, atau instruktur yang dikarang.

### Status verifikasi

Rendered HTML fixture telah ditambahkan. Workflow run `48773402320` pada commit `2c55f5c` sukses. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan smoke test development server lulus. Fixture mencakup 23 halaman training dan 275 ID section. Aset visual rigger yang spesifik dan QA visual masih terbuka.


### Tindak lanjut hasil CI dan penutupan tahap

- CI pertama gagal karena master baru belum terdaftar pada whitelist katalog. Setelah audit regulasi dan konten selesai, Juru Ikat ditambahkan sebagai program ke-23 di `src/lib/approved-training-programs.ts` pada commit `0afa8df`.
- CI berikutnya menemukan assertion jumlah fixture masih mengunci angka 22 halaman/263 section. Assertion diperbarui menjadi 23 halaman/275 section.
- Commit final test: `2c55f5ccf024d520997bb7e7af9c799895534226`.
- Workflow run `48773402320` berakhir `success`. Seluruh langkah utama: unit tests, check/build, rendered HTML tests, dan dev-server smoke test berhasil.
- Tidak ada perubahan terhadap 22 master awal. Juru Ikat ditambahkan sebagai program ke-23.
- Status tahap konten: **selesai dan lolos CI**. Status visual: **belum selesai**, karena featured image masih fallback generik dan belum ada visual QA viewport.


---

## Tindak lanjut review artikel — Article Component Quality Gate (2026-12-12)

**Base commit:** `dd07751c232bc53e5b0d72b25081ba5e956bd567`  
**Branch perbaikan:** `fix/article-component-quality-gate`

### Temuan yang ditindaklanjuti

- Kontrak blok artikel sebelumnya memeriksa tipe yang dikenal dan pemakaian tipe/komponen berulang, tetapi belum memeriksa ID serta bentuk data yang diperlukan renderer.
- Registry renderer belum memiliki pengujian otomatis untuk memastikan seluruh tipe kontrak terdaftar dan setiap komponen yang direferensikan benar-benar diimpor serta tersedia.
- Suite `npm test` belum menjalankan pengujian khusus artikel.

### Perbaikan

- Memperketat `src/lib/article-block-contract.ts`: setiap blok wajib memiliki ID slug yang valid dan unik dalam satu artikel serta judul nonkosong.
- Menambahkan pemeriksaan struktur berdasarkan jenis blok: intro/definition, facts/section, table, timeline/process/checklist/risk, FAQ, glossary, notice, dan quote.
- Memvalidasi isi item, kolom/baris tabel, dan konsistensi jumlah sel tabel.
- Menambahkan ID stabil pada dua blok intro artikel yang sebelumnya belum memilikinya.
- Menambahkan unit test untuk kasus valid, ID hilang/tidak valid/duplikat, alias komponen berulang, dan struktur data yang tidak lengkap.
- Menambahkan pemeriksaan sinkronisasi `ARTICLE_BLOCK_TYPES` dengan registry `ArticleBlockRenderer.astro`, termasuk validitas import dan keberadaan file komponen.
- Memasukkan kedua test artikel ke dalam perintah `npm test`.

### Batas verifikasi

Quality gate otomatis ini memeriksa kontrak data dan konsistensi registry. Pemeriksaan visual responsivitas setiap varian tetap memerlukan QA hasil render pada viewport desktop dan mobile; test statis tidak dianggap sebagai pengganti pemeriksaan visual.

**Status:** implementasi berada pada branch perbaikan. GitHub Actions run #365 pada commit `1ce26b406f3dfa2faa5cdcbf8a46f5b0baf80167` berakhir `success`. Unit tests, Astro/TypeScript check + production build, rendered HTML tests, dan development-server smoke test seluruhnya lulus. QA visual responsivitas setiap varian tetap terbuka dan belum diklaim selesai.


---

## Review lanjutan — PDF pelatihan 2027, katalog gabungan, dan penyempurnaan UI (2026-12-13)

**Branch:** `main`  
**HEAD saat review:** `971504f43f85b8036c12bd24d92d2a8a52a09c6d`  
**Rentang perubahan utama:** 12–13 Desember 2026, setelah review sebelumnya.

### Cakupan perubahan

- 28 commit penambahan PDF individual pelatihan edisi 2027, dari Calon Ahli K3 Umum/Juru Ikat hingga TKPK II.
- Perubahan template PDF: pemetaan materi melalui fallback `ruang-lingkup-materi` → `materi-pelatihan`, versioning folder berdasarkan tahun, serta penambahan jadwal ringkas dari collection `schedules`.
- Penambahan sampul katalog, daftar isi 28 program, dan generator katalog gabungan 30 halaman dengan anotasi tautan internal.
- Penghapusan PDF katalog gabungan yang berukuran besar dari repository dan penambahan aturan ignore untuk output tersebut.
- Perbaikan tampilan hero homepage, posisi navigasi bawah hero, alt text hero pelatihan, prompt visual staf, dan markup komponen artikel `LumaArticleKeyFacts`.

### Hasil pemeriksaan

| Area | Hasil |
|---|---|
| PDF individual 2027 | Pola nama file, folder tahun, slug, dan penambahan asset konsisten. Commit PDF terakhir yang diperiksa adalah `8f86b22`; workflow run #450 (`49011633949`) berakhir `success`. |
| Template PDF | Fallback materi memperbaiki dukungan master yang memakai ID `materi-pelatihan`. Jadwal diambil dari collection `schedules` dan difilter ke tahun 2027. |
| Link PDF | Helper membentuk URL berdasarkan slug dan tahun; halaman pelatihan memakai whitelist slug. Test menambahkan pemeriksaan URL Damkar A. |
| Katalog 2027 | Daftar isi berisi 28 entri dan generator menyusun sampul + daftar isi + 28 PDF pelatihan, lalu membuat 28 anotasi link internal. |
| Daftar isi | Bug class CSS pada versi awal sudah diperbaiki di commit `971504f`: class container dan nomor halaman dipisahkan menjadi `toc-sheet` dan `toc-page-number`. |
| LumaArticleKeyFacts | Markup nilai fakta kini memakai container terpisah dan paragraf nilai yang valid; breakpoint mobile juga merapikan alignment detail. |
| Homepage hero | Footer hitam dipulihkan dan diberi stacking context agar tetap berada di atas overlay gambar. |

### Temuan baru

#### R-10 — PDF katalog gabungan tidak ikut dalam source repository/deployment
**Prioritas: tinggi jika katalog gabungan dimaksudkan sebagai file unduhan publik.**

Commit `e995142` menghapus `public/downloads/pelatihan/2027/katalog-pelatihan-2027.pdf`. Commit `693c23f` kemudian menambahkan path yang sama ke `.gitignore` dengan keterangan bahwa file tersebut dihasilkan secara lokal dan berukuran besar. Sementara itu, `docs/PELATIHAN-PDF-PLAN.md` menyatakan katalog gabungan sudah tersedia pada path publik tersebut.

Generator `scripts/generate-training-catalog.mjs` memang dapat membangun ulang file dari 30 sumber halaman PDF, tetapi file hasilnya tidak terlacak Git dan tidak terlihat ada bukti pada workflow build bahwa generator dijalankan sebelum deployment. Karena itu, checkout bersih/deployment yang hanya mengambil isi repository tidak akan membawa katalog gabungan tersebut.

**Tindak lanjut:** putuskan secara eksplisit apakah katalog gabungan merupakan asset publik produksi atau hanya artefak lokal. Jika publik, sediakan proses generate yang dijalankan sebelum deploy atau mekanisme distribusi asset yang memang terhubung ke deployment. Jika lokal saja, koreksi `PELATIHAN-PDF-PLAN.md` agar tidak menyatakan file sudah tersedia sebagai asset publik. Jangan mengandalkan file lokal yang di-ignore.

#### R-11 — Kontrak katalog belum mengikat daftar isi dan daftar file PDF ke satu sumber data
**Prioritas: sedang.**

`src/lib/training-catalog.ts` menyimpan daftar 28 slug dan judul, sedangkan `scripts/generate-training-catalog.mjs` memiliki daftar nama 30 PDF terpisah yang ditulis manual. Test katalog memeriksa keberadaan pola/fragmen kode dan jumlah deklarasi row, tetapi belum membuktikan bahwa:
- slug dan judul tetap berpasangan untuk seluruh 28 program;
- urutan 28 file individual identik dengan urutan daftar isi;
- semua 28 file sumber benar-benar tersedia;
- output final memiliki tepat 30 halaman A4 dan 28 tujuan link internal yang valid.

Daftar saat ini terlihat sejajar, tetapi dua daftar terpisah mudah mengalami drift ketika katalog diperbarui.

**Tindak lanjut:** turunkan daftar file PDF dari satu manifest katalog atau tambahkan validator yang membandingkan manifest, file fisik, jumlah halaman, ukuran A4, dan jumlah/tujuan anotasi internal. Pemeriksaan statis berbasis regex saja belum cukup untuk memverifikasi artefak PDF final.

### Catatan koreksi yang sudah ditutup

- Versi awal halaman daftar isi menggunakan class `toc-page` untuk elemen nomor halaman sekaligus container lembar. CSS ukuran A4/padding pada class tersebut berpotensi ikut diterapkan ke setiap nomor halaman. Commit `971504f` mengganti nama class container menjadi `toc-sheet` dan class nomor menjadi `toc-page-number`; koreksi ini tepat.
- Commit `1050198` menambahkan fallback materi sehingga template PDF tidak kosong untuk master yang memakai block `materi-pelatihan`.
- Commit `e058d9d` memindahkan asset PDF ke folder per tahun, sehingga pola asset mendukung edisi berikutnya tanpa mengganti nama file.
- Commit `1378294` memperbaiki struktur markup dan keterbacaan komponen key facts tanpa temuan blocker dari diff.

### Status CI

- Commit PDF Petugas Damkar Kelas A `8f86b22`: workflow run #450 (`49011633949`) — `success`.
- HEAD review `971504f`: workflow run #468 (`49024760452`) — `success`.
- Status deployment Vercel pada HEAD `971504f`: `success`.

Kelulusan CI membuktikan workflow build/check yang dijalankan berhasil, tetapi tidak dengan sendirinya membuktikan katalog gabungan tersedia pada deployment, atau bahwa setiap file PDF individual telah diperiksa secara visual dan diverifikasi metadata A4/halaman/link-nya.

### Kesimpulan

- Batch PDF individual edisi 2027 telah ditambahkan secara bertahap; pola path dan helper tahun konsisten.
- Generator katalog gabungan dan daftar isi interaktif sudah tersedia di source.
- Perbaikan daftar isi pada HEAD terbaru menutup kesalahan class CSS versi awal.
- **R-10 perlu diputuskan sebelum katalog gabungan dipromosikan sebagai unduhan publik.**
- **R-11 perlu ditangani agar daftar isi, file sumber, dan tautan internal tidak menyimpang saat katalog berubah.**
- Tidak ada perubahan kode aplikasi yang dilakukan dalam review ini; hanya dokumen review ini yang diperbarui.


---

## Koreksi keputusan produk dan tindak lanjut R-11 (2026-12-13)

### R-10 — PDF katalog gabungan

**Status: ditutup sebagai keputusan produk, bukan defect.**

PDF katalog gabungan `katalog-pelatihan-2027.pdf` memang tidak ditujukan untuk ditampilkan atau diunduh dari website karena ukuran file sangat besar (sekitar 82 MB). PDF gabungan diperlakukan sebagai artefak internal/lokal untuk kebutuhan penyusunan atau pemeriksaan. PDF individual tiap program tetap menjadi dokumen yang didistribusikan. Karena itu, file gabungan tidak wajib masuk repository maupun deployment. Catatan prioritas tinggi pada review awal tidak berlaku setelah keputusan produk ini dikonfirmasi.

### R-11 — Sinkronisasi manifest katalog

**Status: implementasi fondasi selesai, menunggu verifikasi CI dan uji generator.**

Perbaikan mulai diterapkan dengan menjadikan `src/data/training-catalogs/2027.json` sebagai sumber data edisi 2027. Manifest menyimpan tahun, judul katalog, nama PDF sampul, nama PDF daftar isi, serta 28 program dengan urutan, slug, judul, dan nama PDF masing-masing. Nama PDF disimpan eksplisit untuk mendukung alias historis seperti Rescuer yang nama file PDF-nya tidak identik dengan slug halaman.

Perubahan yang sudah dibuat:
- `src/lib/training-catalog.ts` membaca manifest tahunan melalui `import.meta.glob` dan menyediakan `getTrainingCatalog(year)`.
- Route daftar isi katalog 2027 mengambil judul, nomor, slug, dan urutan halaman dari manifest.
- `scripts/generate-training-catalog.mjs` membaca manifest berdasarkan tahun; daftar file gabungan tidak lagi ditulis manual.
- Generator memvalidasi urutan dan keunikan entri, keberadaan seluruh PDF sumber, satu halaman per PDF, ukuran A4 portrait, jumlah halaman akhir, serta jumlah tautan daftar isi.
- `tests/training-catalog-contract.test.mjs` memeriksa pasangan data manifest dan keberadaan file sumber PDF.
- Panduan pembuatan edisi tahunan ditambahkan pada `docs/TRAINING-CATALOG-MANIFEST.md`.

Edisi berikutnya dibuat dengan menambahkan manifest tahun baru dan aset PDF tahun tersebut. Manifest tahun lama dipertahankan sebagai arsip. PDF katalog gabungan tetap artefak internal dan bukan target deployment.

**Catatan verifikasi:** perubahan sudah masuk ke branch `main`; CI pada HEAD implementasi masih berjalan saat catatan ini diperbarui. R-11 belum dinyatakan tertutup sebelum workflow lulus dan generator berhasil diuji terhadap seluruh PDF 2027.


---

## Review perubahan tarif layanan SKP/SIO (2026-12-13)

**Branch:** `main`  
**HEAD yang diperiksa:** `6ab9d34c79d5ffb27588b0ae933e34f9ae713321`  
**Commit:** `feat: update service pricing terms`  
**Workflow:** run #567 — `success`.

### Cakupan perubahan

- Mengubah tarif pada halaman SKP Ahli K3 Umum dari Rp2.300.000 menjadi Rp350.000 per orang.
- Mengubah tarif pada halaman SIO Operator dari Rp1.900.000 menjadi Rp350.000 per orang.
- Mengubah keterangan komponen harga agar menyatakan biaya resmi pemerintah/PNBP sudah termasuk.
- Menghapus FAQ tentang pengajuan mandiri melalui TemanK3 dari halaman SKP Ahli K3 Umum.

### Temuan review

#### R-12 — Perubahan tarif publik tidak konsisten dengan keputusan pemilik usaha sebelumnya
**Prioritas: blocker keputusan bisnis; bukan kegagalan teknis.**

Keputusan pemilik usaha yang tercatat pada 13 Desember 2026 dan diimplementasikan sebelumnya menetapkan:
- SKP Ahli K3 Umum: Rp2.300.000/orang.
- Lisensi operator/teknisi/rigger standar: Rp1.900.000/orang.
- SKP Ahli K3 spesialis/PAA: Rp2.800.000/orang, belum dipublikasikan sampai verifikasi.
- Kasus kompleks: mulai Rp2.200.000 setelah pemeriksaan.

Commit `6ab9d34` mengubah dua harga publik menjadi Rp350.000/orang. Tidak ditemukan catatan keputusan baru yang menggantikan persetujuan tarif sebelumnya. Perubahan ini sangat material dan perlu dikonfirmasi eksplisit oleh pemilik usaha sebelum dianggap sebagai keputusan harga baru.

#### R-13 — Pernyataan PNBP termasuk bertentangan dengan struktur penawaran dan FAQ
**Prioritas: tinggi.**

Panel harga global dan bagian `pricing.includes` pada kedua halaman sekarang menyatakan biaya resmi pemerintah/PNBP sudah termasuk dalam tarif. Namun:
- FAQ SKP masih menyebut biaya jasa dan biaya resmi (jika ada) dijelaskan dalam penawaran tertulis.
- FAQ SIO juga masih menyebut biaya jasa dan biaya resmi (jika ada) dijelaskan dalam penawaran tertulis.
- Keputusan tarif sebelumnya menetapkan biaya resmi/PNBP yang memang berlaku harus diverifikasi dan dipisahkan dari jasa pendampingan, bukan otomatis dinyatakan termasuk.
- Tidak ada rincian dasar tarif/nominal PNBP per kategori yang dicantumkan untuk mendukung klaim inklusif tersebut.

Jangan menyatakan PNBP termasuk sebelum dipastikan bahwa pungutan resmi memang berlaku, nilainya diketahui, dan sudah dihitung pada setiap kategori. Jika tidak ada PNBP pada suatu proses, jangan membuat kesan seolah-olah ada komponen PNBP yang dibayar.

### Catatan non-blocking

- Penghapusan FAQ pengajuan mandiri TemanK3 dari halaman SKP menghilangkan informasi yang berguna bagi calon pelanggan yang ingin mengurus sendiri. Pertimbangkan untuk mengembalikannya, dengan pengingat agar pengguna tidak membagikan kata sandi atau OTP.
- Perubahan tidak menyentuh skema konten atau struktur komponen; CI yang sukses membuktikan validitas build dan test, bukan kebenaran keputusan komersial atau klaim biaya.

### Status

- [x] Commit baru dan diff diperiksa.
- [x] File layanan dan komponen harga diperiksa.
- [x] GitHub Actions run #567 lulus (unit tests, check/build, rendered HTML tests, smoke test).
- [ ] Konfirmasi pemilik usaha apakah Rp350.000/orang menggantikan tarif sebelumnya.
- [ ] Konfirmasi apakah biaya resmi/PNBP benar-benar termasuk dan dasar per kategori tersedia.
- [ ] Sinkronkan FAQ kedua halaman dengan kebijakan biaya final.

**Kesimpulan:** secara teknis commit lulus CI. Secara bisnis, publikasi tarif Rp350.000 dan klaim PNBP termasuk belum dapat dinyatakan sesuai keputusan yang telah disetujui sebelumnya. Perlu konfirmasi pemilik usaha sebelum review tarif ditutup. Tidak ada perubahan kode yang dilakukan dalam review ini.



---

## Tindak lanjut koreksi tarif SKP/SIO (2026-12-13)

**Commit:** `e14d470f0e78cbadd0ad903fc2705de625d9751f` — `fix: add service surcharge to approved tariffs`  
**Parent:** `edc4004656f8f7042ea60b87e90bbb2d6852a1c8`  
**Workflow:** run #569 — `success`.

### Perubahan yang diperiksa

Commit ini mengoreksi nominal Rp350.000 pada dua halaman layanan menjadi:
- SKP Ahli K3 Umum: **Rp2.650.000/orang**.
- SIO Operator: **Rp2.250.000/orang**.

Perubahan aritmetisnya masing-masing menambahkan Rp350.000 terhadap tarif yang sebelumnya disetujui (Rp2.300.000 untuk SKP Ahli K3 Umum dan Rp1.900.000 untuk kelompok lisensi operator/teknisi/rigger standar). Commit menyebutnya sebagai *service surcharge*. File lain dan kebijakan biaya tidak berubah pada commit ini.

### Hasil review lanjutan

- **R-12 — salah nominal Rp350.000:** koreksi angka pada dua halaman sudah dilakukan. Risiko salah tampilnya nominal Rp350.000 telah diperbaiki. Namun, matriks tarif internal masih mencatat tarif dasar yang disetujui Rp2.300.000 dan Rp1.900.000; belum ada penjelasan tertulis di matriks mengenai tambahan Rp350.000 maupun komponen yang ditanggung surcharge. Sinkronisasi dokumen internal masih diperlukan.
- **R-13 — klaim PNBP termasuk:** belum terselesaikan. Komponen harga masih menyatakan biaya resmi pemerintah/PNBP termasuk, sedangkan matriks internal bagian 12.3 menyatakan biaya resmi/PNBP yang berlaku ditampilkan terpisah. Tidak ada rincian nominal atau dasar PNBP per kategori pada halaman.
- **Konsistensi FAQ:** FAQ pada kedua halaman masih mengatakan biaya jasa dan biaya resmi (jika ada) dijelaskan dalam penawaran tertulis. Ini belum konsisten dengan klaim bahwa PNBP sudah termasuk tarif.
- **FAQ TemanK3:** halaman SIO memiliki penjelasan pengajuan mandiri; FAQ serupa pada halaman SKP sebelumnya dihapus. Ini bukan blocker, tetapi informasi pengajuan mandiri sebaiknya konsisten dan tetap mengingatkan pengguna agar tidak membagikan kata sandi/OTP.

### Status checklist

- [x] Commit koreksi terbaru dan diff diperiksa.
- [x] Nominal Rp350.000 telah dikoreksi menjadi Rp2.650.000 (SKP) dan Rp2.250.000 (SIO).
- [x] GitHub Actions run #569 lulus.
- [ ] Perbarui matriks tarif internal untuk menjelaskan tambahan Rp350.000 dan dasar komponen tarif final.
- [ ] Pastikan apakah PNBP benar-benar berlaku pada masing-masing kategori, beserta nominal/dasar resminya.
- [ ] Sinkronkan klaim panel harga, daftar termasuk/tidak termasuk, dan FAQ kedua halaman.

**Kesimpulan:** koreksi nominal telah memperbaiki kesalahan harga Rp350.000 dan CI lulus. Review komersial belum dapat ditutup karena dasar tambahan Rp350.000 belum terdokumentasi di matriks, serta klaim PNBP termasuk masih bertentangan dengan kebijakan biaya internal dan FAQ. Tidak ada perubahan kode aplikasi dalam review ini.



---

## Penutupan tindak lanjut tarif SKP/SIO dan PNBP (2026-12-13)

**Konfirmasi pemilik usaha:** biaya resmi pemerintah/PNBP yang berlaku **sudah termasuk** dalam tarif layanan standar publik. Dengan konfirmasi ini, temuan R-13 pada review sebelumnya ditutup setelah sinkronisasi konten dan dokumen.

### Perubahan yang diterapkan

- Halaman SKP Ahli K3 Umum menggunakan tarif **Rp2.650.000/orang** dan menyatakan tarif sudah termasuk PNBP yang berlaku untuk proses standar.
- Halaman SIO Operator menggunakan tarif **Rp2.250.000/orang** dan menyatakan tarif sudah termasuk PNBP yang berlaku untuk proses standar.
- Label harga pada kedua halaman diubah dari “Jasa pendampingan per orang” menjadi “Tarif layanan per orang” agar tidak memberi kesan bahwa komponen PNBP ditagihkan lagi di luar harga.
- FAQ kedua halaman diselaraskan: nominal tarif, PNBP termasuk untuk proses standar, pajak/biaya eksternal lain (jika ada) dan penanganan kasus khusus dijelaskan terpisah.
- Uraian tahap penawaran pada kedua halaman diselaraskan dengan kebijakan tarif tersebut.
- Judul kolom pada komponen harga diubah menjadi “Termasuk dalam tarif layanan”.
- Matriks internal diperbarui agar rumusan PNBP, formula tagihan, penawaran pelanggan, tarif final, dan status keputusan tidak saling bertentangan. Usulan tarif awal diberi penanda historis/superseded.
- Penyesuaian tarif Rp350.000 dicatat sebagai surcharge/penyesuaian terhadap tarif dasar: SKP Rp2.300.000 + Rp350.000 = Rp2.650.000; SIO Rp1.900.000 + Rp350.000 = Rp2.250.000. Tidak ditambahkan alasan biaya yang belum dinyatakan pemilik usaha.

### Status temuan

- **R-12 — nominal Rp350.000 yang keliru:** ditutup. Nominal publik sekarang Rp2.650.000 untuk SKP dan Rp2.250.000 untuk SIO; dasar penyesuaian dicatat dalam matriks.
- **R-13 — PNBP termasuk:** ditutup setelah konfirmasi pemilik usaha dan penyelarasan panel, frontmatter, FAQ, serta matriks internal.
- **FAQ TemanK3:** FAQ pengajuan mandiri tetap tersedia pada halaman SIO dengan peringatan agar kata sandi/OTP tidak dibagikan. FAQ SKP yang sebelumnya dihapus belum ditambahkan kembali; ini bukan blocker dan dapat diseragamkan pada penyempurnaan konten berikutnya.

### Checklist

- [x] Tarif final SKP dan SIO dikonfirmasi dan disinkronkan.
- [x] PNBP dinyatakan termasuk dalam tarif standar publik.
- [x] FAQ dan uraian penawaran kedua halaman diselaraskan.
- [x] Matriks internal diperbarui untuk menghapus rumusan lama yang bertentangan.
- [x] CI untuk perubahan kode sinkronisasi lulus: run #571 (SKP), #572 (SIO), dan #573 (komponen harga). Run #574 juga lulus untuk pembaruan matriks; pembaruan dokumentasi lanjutan tidak mengubah kode aplikasi.

**Catatan batas:** PNBP yang dimaksud adalah pungutan resmi yang memang berlaku untuk proses standar terkait. Jangan mengarang pungutan jika tidak ada, jangan menagih ulang komponen PNBP yang telah termasuk, dan tetap jelaskan pajak/biaya eksternal lain hanya jika benar-benar berlaku.


---

## Review commit penghapusan FAQ pengajuan mandiri SIO (2026-12-13)

**Commit:** `dfd38f4d383037c2588fba3e8a0f0ad5ac3c4628` — `fix: remove self-service license FAQ`  
**File:** `src/content/services/perpanjangan-sio-operator.md`  
**Workflow:** run #580 — masih `in_progress` saat pemeriksaan.

### Perubahan yang diperiksa

- Menghapus pertanyaan FAQ “Apakah saya dapat mengajukan perpanjangan lisensi sendiri?” beserta jawaban yang menjelaskan akses personel mandiri melalui TemanK3.
- Tidak ada perubahan pada tarif, PNBP, syarat dokumen, alur pendampingan, atau komponen aplikasi.
- FAQ lain pada halaman SIO tetap dipertahankan.

### Penilaian

Perubahan **dapat diterima sebagai keputusan penyederhanaan konten layanan**. Halaman ini berfokus pada layanan pendampingan Adyuta; FAQ jalur mandiri bukan informasi inti untuk konversi layanan dan dapat menimbulkan distraksi. Penghapusan tersebut tidak boleh ditafsirkan sebagai pernyataan bahwa pengajuan mandiri dilarang atau tidak tersedia.

Tidak ditemukan dampak teknis langsung dari diff yang hanya menghapus satu item FAQ. Namun, CI run #580 masih berjalan sehingga kelulusan build dan tes belum dapat dikonfirmasi pada saat review. QA visual desktop/mobile juga belum dilakukan.

### Status tindak lanjut

- [x] Diff commit diperiksa.
- [x] FAQ SIO setelah perubahan diperiksa; pertanyaan pengajuan mandiri sudah tidak tampil di sumber konten.
- [x] Konsistensi tarif dan PNBP tidak berubah pada commit ini.
- [ ] Konfirmasi hasil CI run #580 setelah selesai.
- [ ] QA visual desktop/mobile tetap terbuka.

**Kesimpulan:** perubahan konten disetujui secara editorial; menunggu hasil CI untuk penutupan pemeriksaan teknis.


---

## Audit draft internal layanan perpanjangan PAA (2026-12-13)

**Commit yang diaudit:** `f81c34a181123bb75884ca16f45ceb3fe30c1237`  
**File utama:** `src/content/services/perpanjangan-sio-paa.md`  
**Workflow:** run #583 — `success`.

### Hasil pemeriksaan

- Frontmatter sesuai schema collection `services`: identitas, slug, editorial dates, status draft, hero, referensi, dan blocks.
- Seluruh tipe block yang digunakan (`article-intro`, `article-facts`, `article-checklist`, `article-process`, `article-notice`, dan `article-faq`) tersedia pada registry `ServiceBlockRenderer.astro` dan bentuk propertinya sesuai `article-types.ts`.
- Route `src/pages/layanan/[slug].astro` memfilter `draft: true`, sehingga entri ini tidak dibuat sebagai halaman publik pada static paths. Konten tetap ikut validasi collection/build.
- Tidak ada harga pada draft PAA; ini tepat karena aktivasi kategori dan tarif belum dikonfirmasi.
- Ditemukan URL JDIH pada referensi Permenaker 8 Tahun 2020 belum memakai slug judul resmi yang telah diverifikasi pada riset regulasi. URL dikoreksi ke alamat JDIH yang tepat pada commit tindak lanjut.

### Status

- [x] Struktur frontmatter cocok dengan schema service.
- [x] Tipe block dan propertinya cocok dengan renderer/types.
- [x] Status draft mencegah halaman masuk static paths publik.
- [x] Workflow #583 lulus.
- [x] URL referensi JDIH dikoreksi.
- [ ] Verifikasi akses PJK3, SOP aktual, dan kategori/kelas PAA tetap terbuka sebelum aktivasi.
- [ ] QA visual manual tidak dilakukan karena halaman masih draft.

**Kesimpulan:** draft valid secara struktur dan aman tetap non-publik. Koreksi URL referensi dilakukan; tidak ada perubahan pada cakupan bisnis, tarif, atau status aktivasi PAA.


---

## Riset dan draft internal perpanjangan Operator Pesawat Uap (2026-12-13)

**File baru:** `src/content/services/perpanjangan-sio-pesawat-uap.md`  
**Commit konten:** `8e5d5cdd0c407d21b1d9275a1f4ebec06e361a5a`  
**Workflow:** run #587 — `in_progress` saat catatan dibuat.

### Hasil pemeriksaan konten

- Draft menggunakan `draft: true`, tanpa field harga, dan tidak ditampilkan oleh static route layanan.
- Tipe block (`article-intro`, `article-facts`, `article-checklist`, `article-process`, `article-notice`, `article-faq`) tersedia di registry renderer.
- Konten mengikuti Permenaker 4 Tahun 2025: lisensi kelas I/II berlaku 5 tahun; perpanjangan diajukan oleh pemakai secara daring paling lambat 30 hari sebelum berakhir; dokumen perpanjangan dirangkum dari Pasal 10 ayat (2); perubahan lisensi karena pindah kerja dibedakan menurut Pasal 12.
- Tidak menganggap PJK3 otomatis menjadi pemohon. Tidak menyamakan prosedur Pesawat Uap dengan PAA.
- Tidak menetapkan tarif atau nominal PNBP karena mekanisme operasional dan biaya kategori ini belum diverifikasi.

### Status

- [x] Regulasi utama diperiksa pada JDIH Kemnaker.
- [x] Draft internal dibuat dan tidak dipublikasikan.
- [x] Referensi resmi JDIH dan TemanK3 dicantumkan.
- [ ] Workflow #587 selesai.
- [ ] Mekanisme portal, hak akses PJK3, dan peran operasional Adyuta dikonfirmasi.
- [ ] QA visual manual belum dilakukan.

**Kesimpulan:** draft layak dipertahankan sebagai konten internal sementara. Belum ada dasar untuk mengaktifkan penawaran publik atau menampilkan harga.


---

## Riset dan draft internal perpanjangan Lisensi K3 PTP (2026-12-13)

**File baru:** `src/content/services/perpanjangan-lisensi-ptp.md`  
**Commit konten:** `3233c48d287b00665de9298db43376715ff69831`

### Hasil pemeriksaan

- Draft menggunakan `draft: true`, tanpa harga, dan tidak ditampilkan dalam katalog publik.
- Tipe block yang digunakan tersedia di `ServiceBlockRenderer.astro`; schema collection service menerima struktur frontmatter yang digunakan.
- Konten merujuk Permenaker 38 Tahun 2016 Pasal 4, 110–123, serta membedakan operator dan teknisi, rumpun mesin, klasifikasi, pihak pengaju, dokumen, tenggat, dan keterikatan lisensi pada perusahaan pengaju.
- Pasal 121 menyatakan masa berlaku 5 tahun; perpanjangan diajukan Pengusaha dan/atau Pengurus paling lambat 30 hari sebelum berakhir, dengan persyaratan Pasal 120 ayat (1) dan lisensi asli.
- Tidak ada tarif/PNBP yang diasumsikan. User Guide TemanK3 versi lama dicatat sebagai referensi historis, bukan bukti SOP/akses PTP saat ini.

### Status

- [x] Dasar regulasi diperiksa pada JDIH Kemnaker.
- [x] Draft internal dibuat dan tidak dipublikasikan.
- [x] Kewenangan pihak pengaju dan dokumen tidak digeneralisasi ke PAA atau Pesawat Uap.
- [ ] Workflow CI untuk draft selesai.
- [ ] Hak akses, SOP PTP, dan cakupan pendampingan Adyuta dikonfirmasi.
- [ ] QA visual manual belum dilakukan.

**Kesimpulan:** draft layak dipertahankan sebagai materi internal non-publik. Belum ada dasar untuk mengaktifkan layanan PTP atau menampilkan tarif.


---

## Riset dan draft internal perpanjangan Lisensi K3 Elevator dan Eskalator (2026-12-13)

**File baru:** `src/content/services/perpanjangan-lisensi-elevator-eskalator.md`  
**Commit konten:** `0e159fd3005c19dd019ace89a4573f0067523b3a`

### Hasil pemeriksaan

- Draft memakai `draft: true`, tanpa harga, sehingga tidak tampil di katalog publik.
- Konten membedakan Teknisi K3 dan Operator K3, ruang lingkup elevator/eskalator/travelator, dokumen, masa berlaku, tenggat, pihak pengaju, dan keterikatan lisensi pada perusahaan pengaju.
- Dasar regulasi: Permenaker 6 Tahun 2017, terutama Pasal 5, 54, 57–62. JDIH Kemnaker mencantumkan status berlaku.
- Pasal 60 menetapkan masa berlaku 5 tahun, perpanjangan oleh Pengusaha dan/atau Pengurus, dokumen Pasal 59 ayat (1) ditambah lisensi K3, dan tenggat paling lambat 30 hari sebelum berakhir.
- Flow Chart TemanK3 yang diperiksa tidak menunjukkan SOP perpanjangan khusus kategori Elevator/Eskalator. Hak akses PJK3 tidak diasumsikan.
- Tidak ada tarif jasa atau nominal PNBP yang ditetapkan dalam draft.

### Status

- [x] Dasar regulasi dan pasal perpanjangan diperiksa.
- [x] Draft internal dibuat dan tidak dipublikasikan.
- [x] Dokumentasi validasi dan roadmap diperbarui.
- [ ] Workflow CI selesai.
- [ ] Hak akses, SOP, dan cakupan pendampingan Adyuta dikonfirmasi.
- [ ] QA visual manual belum dilakukan.

**Kesimpulan:** draft layak dipertahankan sebagai materi internal non-publik. Belum ada dasar untuk mengaktifkan layanan atau menampilkan tarif.


---

## Riset dan draft internal Lisensi K3 Teknisi Bejana Tekanan dan Tangki Timbun (2026-12-13)

**File baru:** `src/content/services/perpanjangan-lisensi-teknisi-bejana-tekanan.md`  
**Commit konten:** `99dfa2d197d44e95ba378b120f9b357b1535ee0f`

### Hasil pemeriksaan

- Draft menggunakan `draft: true`, tanpa harga, dan tidak ditampilkan di katalog publik.
- Konten dibatasi untuk Teknisi K3 Bejana Tekanan dan Tangki Timbun; Operator K3 dan juru las tidak dicampur sebagai kategori layanan.
- Dasar ketentuan personel dan lisensi adalah Permenaker 37 Tahun 2016 Pasal 59–64.
- Permenaker 37/2016 dicatat JDIH sebagai berlaku, namun sebagian ketentuannya telah dicabut oleh Permenaker 11/2026. Daftar pencabutan sebagian yang ditemukan (Pasal 1 angka 9, Pasal 7 ayat (5), Pasal 79, Pasal 80 ayat (1), dan Pasal 86) tidak mencakup Pasal 59–64. Permenaker 11/2026 kemudian diubah oleh Permenaker 15/2026.
- Pasal 62 menetapkan lisensi berlaku 5 tahun; perpanjangan diajukan Pengusaha atau Pengurus, melampirkan dokumen Pasal 61 ayat (1) dan lisensi asli, paling lambat 30 hari sebelum lisensi berakhir.
- Pasal 63 mengaitkan keberlakuan lisensi dengan hubungan kerja pada perusahaan pengaju; Pasal 64 menyediakan alternatif surat keterangan pembinaan K3 jika sertifikat kompetensi belum dapat dilaksanakan.
- Formulir PJK3 TemanK3 memisahkan bidang Bejana Tekanan dan Tangki Timbun; ruang lingkup Adyuta tidak diasumsikan dari status PJK3 Pembinaan.
- Tidak ada harga atau nominal PNBP yang diasumsikan.

### Status

- [x] Regulasi utama dan catatan pencabutan sebagian ditelaah.
- [x] Draft internal dibuat dan tidak dipublikasikan.
- [x] Roadmap dan dokumentasi validasi diperbarui.
- [ ] Workflow CI selesai.
- [ ] Ruang lingkup PJK3, hak akses, SOP, dan kesiapan operasional dikonfirmasi.
- [ ] QA visual manual belum dilakukan.

**Kesimpulan:** draft layak disimpan sebagai materi internal non-publik. Tidak ada dasar yang cukup untuk mengaktifkan layanan atau menampilkan tarif sebelum verifikasi operasional.


---

## Riset terpisah Operator K3 Bejana Tekanan dan Tangki Timbun (2026-12-13)

**Status implementasi:** tidak dibuat file layanan karena dasar perpanjangan Operator belum terverifikasi.

### Hasil pemeriksaan

- Permenaker 37/2016 Pasal 59 ayat (1) menyebut pengangkutan Bejana Tekanan dan Tangki Timbun dilakukan oleh Operator K3.
- Pasal 59 ayat (4) mewajibkan Operator memiliki kompetensi dan kewenangan sesuai ketentuan peraturan perundang-undangan.
- Pasal 60–64 mengatur Teknisi K3 dan Lisensi K3 Teknisi, termasuk masa berlaku lima tahun dan mekanisme perpanjangan. Tidak ada dasar untuk menganggap ketentuan ini berlaku juga bagi Operator.
- Belum ditemukan ketentuan spesifik yang menetapkan nomenklatur lisensi Operator, lembaga penerbit, masa berlaku, dokumen, pihak pengaju, atau tenggat perpanjangan untuk kategori Operator Bejana Tekanan dan Tangki Timbun.
- Tidak dibuat draft layanan, tidak ditetapkan harga/PNBP, dan tidak ada perubahan pada katalog publik.

### Rekomendasi

Sebelum membuat halaman layanan, minta identifikasi dokumen aktual yang dimaksud pelanggan dan konfirmasi dasar kompetensi/kewenangan Operator kepada otoritas terkait. Jika aktivitas pengangkutan menggunakan alat tertentu (misalnya forklift atau crane), periksa lisensi operator alat tersebut secara terpisah. Jangan menamainya sebagai perpanjangan lisensi Operator Bejana Tekanan tanpa dasar.

**Kesimpulan:** riset regulasi awal selesai; kategori belum lolos gerbang aktivasi dan tidak dibuatkan halaman layanan.


### Addendum riset — Operator Pesawat Angkat/Angkut untuk pemindahan Bejana/Tangki

Penelusuran lanjutan mengidentifikasi Permenaker 8 Tahun 2020 sebagai dasar relevan jika kegiatan pengangkutan/pemindahan bejana atau tangki dilakukan dengan Pesawat Angkat dan/atau Pesawat Angkut. JDIH Kemnaker mencantumkan regulasi ini berstatus Berlaku.

- Pasal 1 angka 16 dan 18 mendefinisikan Operator PAA dan Lisensi K3.
- Pasal 141–142 mensyaratkan Operator sesuai jenis dan kapasitas alat.
- Pasal 145 dan 151 menguraikan kelompok Operator Pesawat Angkat dan Pesawat Angkut, termasuk crane, forklift/lifttruck dan truk pengangkut bahan berbahaya.
- Pasal 162 ayat (2): Lisensi K3 Operator berlaku 5 tahun dan dapat diperpanjang untuk jangka waktu yang sama.
- Pasal 162 ayat (4): perpanjangan oleh Pengurus dan/atau Pengusaha kepada Direktur Jenderal dengan Lisensi K3 asli, surat sehat kerja, KTP, sertifikat kompetensi sesuai jenis/kualifikasi, serta pas foto 2x3 (3 lembar) dan 4x6 (2 lembar).
- Pasal 162 ayat (5): pengajuan paling lambat 30 hari sebelum berakhir.
- Pasal 163: lisensi terkait perusahaan yang mengajukan.

Implikasi: tidak dibuat produk khusus “Operator Bejana Tekanan dan Tangki Timbun”. Kebutuhan pelanggan harus diarahkan ke jenis Lisensi K3 Operator PAA sesuai alat yang benar-benar dioperasikan (atau rigger jika tugasnya pengikatan muatan), bukan berdasarkan jenis muatan semata. Untuk kendaraan pengangkut bahan berbahaya, pastikan cakupan alat/pekerjaan dan dokumen aktual terlebih dahulu.

**Pekerjaan lanjutan sebelum layanan dibuat:** verifikasi alat dan kelas/kualifikasi, nomenklatur dokumen aktual, SOP proses perpanjangan, ruang lingkup PJK3 dan akses Adyuta, serta tarif/komponen biaya. Tidak ada halaman layanan atau harga baru yang dibuat dalam commit ini.

---
## Halaman informasi layanan Operator Forklift dan Operator Crane (2026-12-13)

**Dasar regulasi:** Permenaker 8 Tahun 2020 tentang K3 Pesawat Angkat dan Pesawat Angkut. JDIH Kemnaker mencantumkan status Berlaku. Regulasi mengalami pencabutan sebagian pada ketentuan yang tidak mencakup pasal klasifikasi dan perpanjangan lisensi Operator yang dipakai di sini.

### Operator forklift/lifttruck

**File:** src/content/services/perpanjangan-lisensi-operator-forklift.md  
**Riwayat pembuatan:** `78cf52db779cbc4a859d5e68657c0261aebfa23a`  
**Status publik saat ini:** `draft: false`; halaman informasi dan konsultasi awal, tanpa harga.

- Dasar kategori: Pasal 151 huruf a, Pasal 152–154; kelas II/I.
- Perpanjangan: Pasal 162 ayat (2), (4), (5), masa berlaku 5 tahun, dokumen sesuai ayat (4), pengajuan oleh Pengusaha dan/atau Pengurus paling lambat 30 hari sebelum berakhir.
- Keterikatan perusahaan: Pasal 163.

### Operator crane/keran angkat

**File:** src/content/services/perpanjangan-lisensi-operator-crane.md  
**Riwayat pembuatan:** `91f8f69cdc5b7ed439b4c64fd6ae8228f5a9c7cf`  
**Status publik saat ini:** `draft: false`; halaman informasi dan konsultasi awal, tanpa harga.

- Dasar kategori: Pasal 145 huruf b, Pasal 147–149; kelas III/II/I. Hydraulic drilling rig dan piling crane/mesin pancang memiliki ketentuan khusus dan tidak otomatis mengikuti klasifikasi umum.
- Perpanjangan mengikuti Pasal 162 ayat (2), (4), (5), dan Pasal 163.
- Rigger adalah kategori terpisah dan tidak dianggap tercakup pada lisensi Operator crane.

### Ketentuan bersama dan batas klaim layanan

- Dokumen perpanjangan: Lisensi K3 asli, surat sehat kerja dari dokter, fotokopi KTP, sertifikat kompetensi sesuai jenis/kualifikasi, foto 2x3 (3 lembar) dan 4x6 (2 lembar).
- Pihak pengaju adalah Pengusaha dan/atau Pengurus; lisensi berlaku selama personel bekerja di perusahaan pengaju.
- Konsultasi awal gratis ditangani Rita pukul 09.00–17.00 WIB. Tidak ada harga/PNBP kategori ini yang ditetapkan.
- Halaman publik menjelaskan regulasi dan membuka konsultasi awal. Publikasi halaman tidak berarti seluruh kategori sudah memiliki akses proses atau ruang lingkup PJK3 yang terkonfirmasi.
- Untuk setiap kasus sebelum pendampingan diterima, verifikasi jenis/kelas alat, ruang lingkup PJK3 Adyuta, hak akses aktual, SOP TemanK3 terkini, petugas, kanal dokumen aman, biaya, dan pembagian peran Pengusaha/Pengurus.
- Jangan menyatakan PJK3 sebagai pihak pengaju otomatis. Rigger adalah kategori personel terpisah.
- Isi halaman diselaraskan agar tidak lagi menyebut “draft internal”, “belum diaktifkan”, atau klaim “belum ada penawaran publik” yang bertentangan dengan status publiknya.
