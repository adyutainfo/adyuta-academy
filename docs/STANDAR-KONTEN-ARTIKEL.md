# Standar Konten Artikel — Adyuta Academy

**Status:** standar editorial dan teknis artikel; menjadi acuan sebelum produksi artikel.
**Ruang lingkup:** collection `articles` pada `src/content/articles/`.

## 1. Prinsip dasar

- Artikel menggunakan content model, identitas, lifecycle, relasi, dan validasi global yang sama dengan collection lain.
- Aturan yang sudah berlaku pada konten pages, trainings, schedules, dan services tetap dipertahankan. Standar artikel ini menambahkan ketentuan khusus artikel dan tidak menggantikan aturan global.
- Frontmatter/data terstruktur menjadi sumber tunggal konten. Komponen Astro bertugas merender data; jangan menanam isi editorial atau relasi konten secara hard-coded di komponen.
- Konten artikel harus substantif, orisinal, akurat, mudah dipindai, dan tidak dipanjangkan dengan pengulangan atau paragraf pengisi.
- File `src/content/articles/*.md` tetap mengikuti kebijakan repository: YAML frontmatter 100%, tanpa Markdown body atau HTML setelah penutup frontmatter.

## 2. Identitas dan metadata wajib

Setiap artikel mengikuti aturan identitas global:
- `id`: integer positif unik, sebagai kunci relasi antarkonten.
- `ulid`: ULID valid 26 karakter dan unik.
- `slug`: identitas URL, bukan pengganti ID numerik.
- `contentStatus`: gunakan enum yang telah ditetapkan schema.
- `pubDate` dan `updatedDate`, jika tersedia, harus berupa timestamp UTC berformat `YYYY-MM-DDTHH:mm:ssZ`.

Metadata editorial artikel sekurang-kurangnya perlu mencakup judul, slug, deskripsi, status, tanggal publikasi yang relevan, kategori/topik bila didukung schema, serta informasi penulis/penerbit bila tersedia dan benar. Gunakan hanya field yang benar-benar didefinisikan pada `src/content.config.ts`; penambahan field harus disertai pembaruan schema dan validasi.

## 3. Struktur heading dan paragraf

Hierarki heading artikel ditetapkan sebagai berikut:

```text
H1 — Judul artikel
  Paragraf pembuka (wajib, tepat satu paragraf pembuka sebelum H2 pertama)

H2 — Bagian utama
  Paragraf pengantar (wajib, minimal satu paragraf sebelum H3 pertama)
  H3 — Subbagian
    Paragraf penjelasan
    H4 — Rincian lebih spesifik (opsional)
      Paragraf penjelasan

  H3 — Subbagian lain
    ...

H2 — Bagian utama berikutnya
  Paragraf pengantar (wajib)
  H3 — Subbagian
    ...

H2 — FAQ (jika relevan)
  Pertanyaan dan jawaban

H2 — Kesimpulan (jika sesuai dengan tujuan artikel)
  ...
```

Ketentuan:
- Setiap halaman artikel hanya memiliki satu H1.
- Wajib ada satu paragraf pengantar setelah H1 dan sebelum H2 pertama.
- Setiap H2 wajib diikuti minimal satu paragraf pengantar sebelum H3 pertama.
- Satu H2 boleh memiliki beberapa H3.
- H4 boleh digunakan di dalam pembahasan H3 jika benar-benar membantu memecah topik yang kompleks.
- Tidak boleh melompat tingkat heading, misalnya H2 langsung ke H4.
- Jangan membuat heading hanya untuk memenuhi panjang artikel. Setiap heading harus memperkenalkan topik yang jelas.
- FAQ dan kesimpulan bukan bagian wajib untuk semua artikel; gunakan jika sesuai dengan kebutuhan pembaca. Jika FAQ ditampilkan, judul section dan isi harus konsisten dengan data FAQ.

## 4. DefinedTerm utama

- Setiap artikel wajib memiliki tepat satu `DefinedTerm` utama yang merepresentasikan konsep inti artikel.
- Istilah utama harus spesifik, relevan dengan judul dan isi, serta benar-benar dijelaskan di dalam artikel.
- Definisi harus informatif dan berdiri sendiri; hindari definisi promosi atau definisi yang hanya mengulang judul.
- Istilah utama perlu diperkenalkan secara alami pada bagian awal artikel, lalu dijelaskan lebih lengkap pada bagian yang paling relevan.
- Istilah tambahan boleh dijelaskan sebagai teks/glosarium kontekstual di dalam pembahasan, tetapi tidak boleh membuat beberapa istilah lain ikut ditandai sebagai DefinedTerm utama.
- Data DefinedTerm pada JSON-LD harus berasal dari field artikel yang sama, bukan ditulis terpisah secara hard-coded.

## 5. Section dan component

- Komponen section dipanggil/dideklarasikan melalui frontmatter artikel menggunakan pola block yang tervalidasi.
- Satu block section menghasilkan tepat satu elemen HTML `<section>` dan memiliki satu ID string unik yang dipetakan langsung ke atribut HTML `id`.
- Satu section dirender oleh satu component section dan memiliki tepat satu H2 sebagai heading utamanya.
- Isi section dapat memiliki beberapa H3 dan H4 sesuai hierarki pada Bagian 3.
- Component anak (card, list item, accordion item, callout, tabel, gambar, dan elemen dekoratif) bukan section mandiri kecuali memang didefinisikan sebagai block section tersendiri.
- Komponen dan variasi layout harus dipilih secara eksplisit melalui data frontmatter yang tervalidasi; renderer tidak boleh menebak berdasarkan jumlah item atau isi teks.
- ID section wajib stabil, menggunakan format `kebab-case`, tidak kosong, dan tidak duplikat dalam satu artikel.
- Jangan meng-hard-code isi artikel atau ID section artikel di komponen.
- Sebelum jenis block artikel dipakai, pastikan schema, kontrak block, renderer, fallback aman, dan test telah tersedia. Jangan mengasumsikan dukungan renderer hanya karena bentuk data dapat disimpan oleh schema fleksibel.

## 6. Relasi ke collection lain

Artikel dapat memiliki relasi ke pelatihan, jadwal, dan layanan menggunakan **ID numerik positif** milik record tujuan.

Relasi yang diperbolehkan secara konseptual:
- Artikel → pelatihan: satu atau beberapa `trainingId`.
- Artikel → jadwal: satu atau beberapa `scheduleId`/ID jadwal sesuai identitas numerik yang benar-benar tersedia pada schema.
- Artikel → layanan: satu atau beberapa `serviceId`.

Ketentuan:
- Nama field final harus mengikuti schema `articles` yang berlaku. Daftar di atas adalah makna relasi, bukan izin untuk menambahkan field tanpa memperbarui schema.
- Verifikasi record tujuan dan ID-nya sebelum menambahkan relasi.
- Gunakan ID numerik, bukan slug, judul, ULID, posisi array, atau angka perkiraan.
- Relasi bersifat opsional dan hanya ditambahkan jika relevan secara editorial.
- Jangan mengisi relasi hanya demi memperbanyak tautan internal.
- Hindari referensi yatim/dangling. Validator harus memastikan setiap ID tujuan benar-benar ada.
- Jika record tujuan berubah atau dihapus, audit dan perbarui seluruh relasi masuk.
- Relasi ke jadwal harus menunjuk batch yang tepat, bukan sekadar master pelatihan yang topiknya mirip.

## 7. Schema.org dan JSON-LD

Artikel mempertahankan dukungan schema yang sudah berjalan dan menambahkan schema artikel sesuai kebutuhan. Data JSON-LD harus dibentuk dari frontmatter dan isi yang benar-benar terlihat/tersedia pada halaman.

Schema yang menjadi target dukungan artikel:
- `Organization`: identitas organisasi penerbit/penanggung jawab, menggunakan data organisasi resmi Adyuta.
- `Article` atau `BlogPosting`: identitas artikel, headline, description, tanggal publikasi/perubahan, author, publisher, dan mainEntityOfPage jika datanya tersedia.
- `DefinedTerm`: tepat satu konsep utama sesuai Bagian 4.
- `FAQPage`: hanya jika halaman benar-benar menampilkan pertanyaan dan jawaban FAQ yang sesuai.
- `HowTo`: hanya jika artikel memuat instruksi prosedural dengan langkah yang jelas dan terlihat di halaman.
- `ItemList`: hanya jika artikel menampilkan daftar item yang memang bermakna sebagai kumpulan terstruktur, bukan untuk setiap daftar bullet biasa secara otomatis.

Ketentuan tambahan:
- Jangan membuat FAQPage, HowTo, atau ItemList kosong, generik, tersembunyi, atau tidak sesuai isi yang terlihat.
- Jika FAQ/HowTo/ItemList tidak relevan, schema tersebut tidak perlu dipaksakan pada artikel itu.
- FAQPage hanya merepresentasikan FAQ yang benar-benar ditampilkan; jangan menggandakan pertanyaan yang sama untuk mengejar markup.
- HowTo harus memiliki langkah berurutan yang dapat dilakukan pembaca. Penjelasan konseptual atau daftar materi bukan HowTo.
- ItemList harus memiliki item yang jelas dan urutan yang bermakna bila urutan tersebut penting.
- Organization, author, publisher, tanggal, URL, dan gambar tidak boleh direkayasa. Gunakan sumber data resmi dan field schema yang tersedia.
- Schema JSON-LD bukan jaminan rich result atau peningkatan peringkat pencarian. Validitas semantik dan konsistensi dengan konten yang terlihat tetap menjadi prioritas.
- Hindari duplikasi entitas yang tidak perlu. Jika beberapa schema saling terkait, gunakan identifier/relasi yang konsisten.

## 8. Prinsip kelengkapan dan kedalaman artikel

Artikel boleh panjang apabila kedalaman materi memang membutuhkannya. Panjang bukan target tersendiri. Untuk menghasilkan artikel yang komprehensif, pertimbangkan bagian-bagian berikut sesuai topik:

1. Definisi dan konteks masalah.
2. Latar belakang dan alasan topik penting.
3. Dasar hukum/standar teknis, jika relevan dan telah diverifikasi.
4. Prinsip, cara kerja, atau konsep utama.
5. Ruang lingkup, klasifikasi, jenis, atau komponen.
6. Persyaratan dan kriteria penerapan.
7. Prosedur atau tahapan pelaksanaan.
8. Peran dan tanggung jawab pihak terkait.
9. Risiko, kesalahan umum, dan langkah pencegahan.
10. Contoh penerapan atau skenario praktis.
11. Checklist, tabel perbandingan, atau daftar pemeriksaan jika membantu.
12. Dampak, manfaat, batasan, dan hal yang perlu diperhatikan.
13. FAQ berdasarkan pertanyaan yang benar-benar relevan.
14. Kesimpulan dan langkah lanjutan yang sesuai.

Tidak semua artikel harus memiliki semua bagian. Pilih struktur berdasarkan search intent, kebutuhan pembaca, dan ruang lingkup topik. Hindari mengulang definisi yang sama di banyak section.

## 9. Kualitas editorial, sumber, dan akurasi

- Artikel harus menjawab maksud pencarian/pembaca secara langsung sejak bagian awal.
- Gunakan bahasa Indonesia yang jelas, profesional, dan mudah dipahami; jelaskan istilah teknis saat pertama kali diperlukan.
- Pisahkan fakta terverifikasi, interpretasi, rekomendasi, dan contoh.
- Klaim regulasi harus menyebut rujukan yang tepat dan diperiksa status berlakunya. Jangan mengarang nomor/tahun peraturan atau menyatakan ketentuan sebagai kewajiban tanpa dasar.
- Data angka, biaya, durasi, statistik, persyaratan, jadwal, dan klaim kemampuan perusahaan wajib memiliki sumber yang dapat dipertanggungjawabkan.
- Cantumkan rujukan/sumber melalui field yang didukung schema atau mekanisme referensi editorial yang disepakati. Jangan menyisipkan URL sumber palsu.
- Hindari keyword stuffing, pengulangan frasa, paragraf generik, dan heading yang hanya mengejar kata kunci.
- Jangan menyalin susunan kalimat dari sumber referensi. Gunakan riset untuk verifikasi dan kelengkapan, lalu tulis dengan redaksi orisinal.
- Jangan membuat klaim pengalaman, hasil, sertifikasi, atau jaminan yang tidak didukung data.

## 10. Media, tabel, tautan, dan elemen pendukung

- Gambar harus relevan dengan pembahasan, memiliki sumber/aset yang sah, dan alt text deskriptif yang menjelaskan informasi gambar dalam konteks artikel.
- Hindari alt text yang menumpuk kata kunci atau mengulang caption tanpa manfaat.
- Tabel digunakan untuk membandingkan atau menyusun data yang lebih mudah dipahami secara tabular; jangan menggunakan tabel hanya sebagai dekorasi.
- Daftar bernomor digunakan untuk urutan/tahapan; bullet list digunakan untuk kumpulan tanpa urutan.
- Tautan internal diarahkan ke pelatihan, jadwal, layanan, atau artikel lain yang benar-benar relevan dan record tujuannya tersedia.
- Tautan eksternal diarahkan ke sumber primer/otoritatif jika memungkinkan.
- CTA harus kontekstual dan tidak mengganggu pembahasan. Jangan menjadikan artikel sebagai halaman penjualan yang menyamarkan konten informatif.

## 11. Hubungan artikel dengan konten komersial

- Artikel dapat menjelaskan pelatihan atau layanan terkait secara informatif.
- Informasi harga, biaya, jadwal, ketersediaan, dan ketentuan layanan harus mengambil data dari collection/manifest sumber tunggal yang berlaku, bukan disalin menjadi sumber kedua di artikel.
- Jika informasi tersebut dapat berubah, arahkan pembaca ke halaman detail terkait dan hindari menyimpan angka yang mudah kedaluwarsa dalam artikel evergreen.
- Artikel tidak boleh mencampuradukkan pelatihan, jadwal pelaksanaan, dan layanan sebagai entitas yang sama.
- CTA dan tautan terkait harus sesuai dengan konteks artikel dan tidak membuat klaim yang tidak terverifikasi.

## 12. SEO dan metadata sosial

- Judul dokumen, H1, headline schema, meta description, Open Graph, dan Twitter metadata harus konsisten serta tidak saling bertentangan.
- Ikuti kebijakan repository bahwa HTML `<title>`, `og:title`, dan `twitter:title` menggunakan string final yang sama.
- Slug harus stabil, ringkas, deskriptif, dan tidak dijadikan kunci relasi.
- Deskripsi harus merangkum manfaat/informasi artikel secara spesifik, bukan daftar kata kunci.
- Canonical URL harus menunjuk URL artikel yang benar.
- Breadcrumb dan internal linking mengikuti struktur situs yang sebenarnya.
- Jangan menjanjikan rich result hanya karena JSON-LD tersedia.

## 13. Validasi dan workflow pembuatan artikel

Sebelum membuat artikel:
1. Baca `AGENTS.md`, schema collection pada `src/content.config.ts`, model konten, kontrak block artikel, renderer, dan artikel yang sudah ada.
2. Periksa ID/ULID yang telah digunakan dan cari record relasi yang akan ditautkan.
3. Tentukan search intent, pembaca sasaran, batas topik, dan sumber otoritatif.
4. Susun outline H1/H2/H3/H4 sebelum menulis.
5. Tetapkan satu DefinedTerm utama.
6. Tentukan block/component dan section ID yang diperlukan.
7. Tentukan schema JSON-LD berdasarkan isi aktual, bukan berdasarkan daftar schema yang ingin dipaksakan.
8. Tulis konten lengkap dengan relasi numerik yang sudah diverifikasi.
9. Validasi struktur heading, paragraf wajib, section ID, DefinedTerm, relasi, metadata, dan JSON-LD.
10. Jalankan `npm run check`, `npm test`, dan `npm run build`; periksa halaman hasil build dan diff sebelum commit.

Validator/test artikel idealnya memeriksa:
- satu H1;
- paragraf pembuka setelah H1 sebelum H2 pertama;
- paragraf pengantar pada setiap H2 sebelum H3 pertama;
- hierarki heading tidak melompat;
- tepat satu DefinedTerm utama;
- setiap section memiliki ID string unik dan satu H2;
- block yang dipakai didukung renderer;
- seluruh relasi numerik mengarah ke record yang ada;
- JSON-LD valid, relevan, dan konsisten dengan konten terlihat;
- tidak ada duplikasi ID/ULID atau timestamp yang tidak sesuai format.

Laporkan hanya pemeriksaan yang benar-benar dijalankan beserta hasilnya. Jangan menyatakan build/test berhasil tanpa menjalankannya.

## 14. Hal yang tidak boleh dilakukan

- Menghapus atau mengubah aturan global konten yang sudah ada demi mempermudah artikel.
- Menulis Markdown body/HTML di luar YAML frontmatter untuk file collection.
- Menambahkan field frontmatter tanpa memperbarui schema dan test.
- Menggunakan slug/ULID sebagai pengganti ID numerik relasi.
- Membuat lebih dari satu DefinedTerm utama.
- Membuat section tanpa ID atau section dengan lebih dari satu H2 utama.
- Menghasilkan FAQPage, HowTo, atau ItemList yang tidak didukung isi aktual.
- Mengisi artikel dengan pengulangan, keyword stuffing, atau section yang tidak menjawab kebutuhan pembaca.
- Menyalin harga, jadwal, atau data layanan yang mudah berubah menjadi sumber informasi kedua.
- Mengarang sumber, regulasi, statistik, tanggal, persyaratan, atau klaim bisnis.

## 15. Catatan implementasi

Dokumen ini menetapkan standar editorial dan target kontrak artikel. Sebelum produksi artikel massal, lakukan audit terhadap schema `articles`, contoh record, renderer, komponen, generator JSON-LD, dan test yang benar-benar ada. Jika fitur yang diwajibkan belum didukung kode, implementasikan schema + validator + renderer + test terlebih dahulu. Jangan menganggap standar ini sudah diterapkan di runtime hanya karena sudah didokumentasikan.
