# REVIEW: POLA REGISTRY KOMPONEN DAN VERIFIKASI STRUKTURAL

Tanggal: 24 Desember 2026
Penulis: kolaborator lintas repo (memakai pola serupa di repo `sinergipei`)

Dokumen ini adalah masukan positif dan pengamatan yang bisa dibawa pulang. Fokusnya pada dua hal yang menurut saya paling kuat di repo ini, plus saran konstruktif bila ingin ditingkatkan. Semua klaim bersumber pada berkas nyata.

## Yang sudah bagus (dan patut dipertahankan)

### 1. Registry objek untuk dispatch komponen

`TrainingBlockRenderer.astro` dan `ArticleBlockRenderer.astro` menyimpan map `componentRegistry = { 'nama': Komponen }` lalu memilih lewat `componentRegistry[block.component]`. Satu baris kendali untuk memilih varian; menambah varian cukup satu entri registry plus satu impor. Ini jauh lebih mudah dikembangkan daripada rantai `if/else` panjang, dan terbukti sampai puluhan varian (lihat daftar `cerry-`, `gum-`, `alfa-`, `mint-`, `nova-`, ... pada `ArticleBlockRenderer.astro`).

Pelajaran: di repo lain, pola ini saya rekomendasikan dan sedang diterapkan untuk varian komponen yang dipilih dari frontmatter.

### 2. Verifikasi struktur renderer yang serius

- `tests/training-renderer-structure.test.mjs` menjamin tiap section punya tepat satu root `<section id={block.id}>` dan satu `<h2>`.
- `tests/training-rendered-html.test.mjs` memeriksa HTML hasil build per halaman: ID section dan kelas modifikator varian (mis. `faq-section--accordion`, `content-section--risk-grid`) harus benar-benar muncul di `dist/`.
- `tests/training-block-contract.test.mjs`, `article-block-contract.test.mjs`, `service-block-contract.test.mjs` memvalidasi bentuk blok dan daftar komponen yang diizinkan.

Ini penjaga regresi yang kuat: menguji kontrak, struktur, **dan** output ter-render. Cakupan itu lebih baik daripada rata-rata repo Astro.
MDEOF
echo "write-1 OK"
### 3. Kontrak divalidasi saat memuat data

`src/lib/content.ts` memanggil `assertTrainingBlockContract`/`assertArticleBlockContract`/`assertServiceBlockContract` pada seluruh koleksi, sehingga blok yang tidak sah menghentikan pipeline, bukan jatuh diam-diam. Ini melengkapi skema Zod (lihat `src/content.config.ts`) dengan cek semantik tambahan (mis. `description` wajib diawali `{title} adalah ...`).

## Saran konstruktif (opsional, tidak wajib)

### A. Rapikan tumpang tindih `type` vs `component` vs `variant`

Pada blok training, `type` + `component` + `variant` hadir sekaligus (mis. `type: training-faq`, `component: cerry-accordion`, `variant: accordion`). Registry sudah memilih komponen lewat `component`; `variant` sebagian besar menandai token CSS yang sama dengan komponen. Menjaga dua sumbu yang bertumpuk memerlukan sinkron ekstra (validator memvalidasi keduanya, test HTML memeriksa keduanya).

Saran: bila `component` sudah menentukan komponen, turunkan token visual dari nama komponen tersebut dan kurangi peran `variant` menjadi pengecualian, atau hapus `variant` bila tidak ada jedanya. Repo `sinergipei` mengambil rute ini untuk FAQ: enam komponen varian dipilih langsung lewat `component`, tanpa field `variant`, token CSS (`faq-list--numbered`) diturunkan dari nama komponen. Hasilnya satu sumbu keputusan yang lebih sedikit.

Catatan balik yang jujur: menghapus `variant` berarti migrasi konten (memindahkan nilai ke nama komponen), jadi pertimbangkan apakah nilai tambahnya sepadan untuk cakupan konten Anda yang sudah banyak.

### B. Pertimbangkan memindahkan data FAQ ke frontmatter konten

Saat ini item FAQ tinggal di dalam blok (`items:` pada `training-faq`), lalu `pelatihan/[slug].astro` melakukan `blocks.filter(block.type === 'training-faq'...)` untuk JSON-LD. Konsisten dan satu sumber, tapi JSON-LD FAQPage menjadi bergantung pada keberadaan blok visual tertentu.

Saran opsional: simpan data FAQ di field frontmatter konten (mis. `faqs`), kirim sebagai prop ke komponen dan ke structured data. Dengan begitu blok murni presentasi dan FAQPage tetap terbentuk walau blok tidak dipasang. Ini bukan perbaikan bug, hanya penurunan kopling.

### C. Lepaskan beban `type` sebagai pemilih varian di sisi artikel

`ARTICLE_BLOCK_TYPES` (di `src/lib/article-block-contract.ts`) memuat banyak nama yang merupakan varian dari satu jenis blok (mis. daftar panjang `*article-definition`). Berfungsi dengan baik, tapi nama `type` menjadi "jenis blok sekaligus varian", sehingga daftar yang diizinkan membengkak dan sulit dibaca.

Saran: pisahkan `type` (kategori blok) dari `component` (varian perender), dengan tabel pasangan yang diizinkan. Registry objek yang sudah Anda punya tinggal dipetakan dari `container` `type`, bukan dari nama varian di `type`.

## Ringkasan

Repo ini punya fondasi pola blok yang sangat sehat: registry objek untuk komponen, kontrak yang divalidasi saat load, dan test struktural plus test HTML ter-render yang langka. Saran di atas hanyalah penyederhanaan yang menurunkan jumlah sumbu keputusan, bukan rombakan besar. Terima kasih sudah berbagi pola yang baik untuk dipelajari.
