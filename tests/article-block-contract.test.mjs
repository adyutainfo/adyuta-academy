import test from 'node:test';
import assert from 'node:assert/strict';
import { collectArticleBlockIssues, assertArticleBlockContract } from '../src/lib/article-block-contract.ts';
import { createArticleGraph } from '../src/lib/structured-data.ts';
import { collectArticleImageIssues } from '../src/lib/article-image-contract.ts';

const article = (blocks, definedTerm = { name: 'Istilah utama', description: 'Definisi istilah utama.' }) => [{ id: 1, slug: 'contoh-artikel', title: 'Contoh artikel', definedTerm, blocks }];
const validIntro = {
  type: 'article-intro',
  id: 'intro-artikel',
  title: 'Pengantar artikel',
  paragraphs: ['Paragraf pembuka yang menjelaskan topik.'],
};

test('accepts a valid intro block with a stable ID', () => {
  assert.deepEqual(collectArticleBlockIssues(article([validIntro])), []);
});

test('requires exactly one populated DefinedTerm in article metadata', () => {
  const issues = collectArticleBlockIssues(article([validIntro], { name: '', description: '' }));
  assert.ok(issues.some((issue) => issue.includes('definedTerm wajib')));
});

test('requires the intro block to be first', () => {
  const issues = collectArticleBlockIssues(article([
    { type: 'article-faq', id: 'faq', title: 'FAQ', items: [{ question: 'Q', answer: 'A' }] },
    validIntro,
  ]));
  assert.ok(issues.some((issue) => issue.includes('block pertama wajib')));
});

test('builds Article JSON-LD with the frontmatter DefinedTerm', () => {
  const graph = createArticleGraph({
    url: 'https://www.adyuta-academy.id/artikel/contoh-artikel/',
    title: 'Contoh artikel',
    description: 'Deskripsi artikel.',
    pubDate: '2026-12-11T00:00:00Z',
    updatedDate: '2026-12-11T00:00:01Z',
    author: 'Tim Editorial Adyuta',
    image: '/images/hero/contoh.webp',
    definedTerm: { name: 'Istilah utama', description: 'Definisi istilah utama.' },
  });
  const nodes = graph['@graph'];
  assert.ok(Array.isArray(nodes));
  assert.equal(nodes.filter((node) => node['@type'] === 'Article').length, 1);
  assert.equal(nodes.filter((node) => node['@type'] === 'DefinedTerm').length, 1);
  assert.equal(nodes.find((node) => node['@type'] === 'DefinedTerm').name, 'Istilah utama');
});

test('links an article to its related Course node', () => {
  const courseUrl = 'https://www.adyuta-academy.id/pelatihan/operator-forklift-kelas-ii/';
  const graph = createArticleGraph({
    url: 'https://www.adyuta-academy.id/artikel/pelatihan-forklift-terdekat/',
    title: 'Pelatihan Forklift Terdekat',
    description: 'Panduan memilih pelatihan forklift.',
    pubDate: '2026-12-29T02:10:00Z',
    updatedDate: '2026-12-29T02:10:01Z',
    author: 'Adyuta Academy',
    definedTerm: { name: 'Pelatihan forklift terdekat', description: 'Panduan lokasi pelatihan.' },
    relatedCourse: { name: 'Pelatihan Operator Forklift Kelas II', description: 'Program pembinaan operator forklift.', url: courseUrl },
  });
  const nodes = graph['@graph'];
  const articleNode = nodes.find((node) => node['@type'] === 'Article');
  const courseNode = nodes.find((node) => node['@type'] === 'Course');
  assert.equal(courseNode['@id'], `${courseUrl}#course`);
  assert.equal(courseNode.url, courseUrl);
  assert.deepEqual(articleNode.mentions, { '@id': courseNode['@id'] });
  assert.deepEqual(nodes.find((node) => node['@type'] === 'Organization').areaServed, {
    '@type': 'Country', name: 'Indonesia',
  });
});

test('frontmatter areaServed overrides the Organization fallback on an article page', () => {
  const graph = createArticleGraph({
    url: 'https://www.adyuta-academy.id/artikel/pelatihan-forklift-cilegon/',
    title: 'Pelatihan Forklift Cilegon',
    description: 'Panduan pelatihan forklift Cilegon.',
    pubDate: '2026-12-29T03:38:12Z',
    updatedDate: '2026-12-29T03:38:13Z',
    author: 'Adyuta Academy',
    definedTerm: { name: 'Pelatihan Forklift Cilegon', description: 'Panduan wilayah Cilegon.' },
    areaServed: { type: 'City', name: 'Kota Cilegon' },
  });
  const nodes = graph['@graph'];
  const expected = { '@type': 'City', name: 'Kota Cilegon' };
  assert.deepEqual(nodes.find((node) => node['@type'] === 'Organization').areaServed, expected);
  assert.deepEqual(nodes.find((node) => node['@type'] === 'Service').areaServed, expected);
});

test('validates article image filename, suffix, and title-aware alt text', () => {
  assert.deepEqual(collectArticleImageIssues([{
    slug: 'contoh-artikel',
    title: 'Contoh Artikel',
    images: [{ src: '/images/hero/contoh-artikel-01.webp', alt: 'Contoh Artikel menjelaskan topik utama.' }],
  }]), []);
  assert.ok(collectArticleImageIssues([{
    slug: 'contoh-artikel',
    title: 'Contoh Artikel',
    images: [{ src: '/images/hero/gambar-utama.webp', alt: 'Gambar situasi lapangan.' }],
  }]).length > 0);
});

test('requires a kebab-case ID and title on every block', () => {
  const issues = collectArticleBlockIssues(article([
    { ...validIntro, id: 'Intro Artikel', title: ' ' },
  ]));
  assert.ok(issues.some((issue) => issue.includes('id wajib berupa slug unik')));
  assert.ok(issues.some((issue) => issue.includes('title wajib diisi')));
});

test('rejects duplicate block IDs even when block types differ', () => {
  const issues = collectArticleBlockIssues(article([
    validIntro,
    {
      type: 'article-notice',
      id: 'intro-artikel',
      title: 'Catatan',
      text: 'Informasi penting untuk pembaca.',
    },
  ]));
  assert.ok(issues.some((issue) => issue.includes('id "intro-artikel" berulang')));
});

test('rejects repeated visual component aliases', () => {
  const issues = collectArticleBlockIssues(article([
    { type: 'article-facts', id: 'fakta-satu', title: 'Fakta', items: [{ label: 'A', value: 'B' }] },
    { type: 'article-section', id: 'fakta-dua', title: 'Fakta lain', items: [{ label: 'C', value: 'D' }] },
  ]));
  assert.ok(issues.some((issue) => issue.includes('komponen "facts" dipakai berulang')));
});

test('validates fact items and comparison table dimensions', () => {
  const issues = collectArticleBlockIssues(article([
    { type: 'article-facts', id: 'fakta', title: 'Fakta', items: [{ label: 'Label tanpa nilai' }] },
    {
      type: 'article-table',
      id: 'tabel',
      title: 'Perbandingan',
      table: { columns: ['Tahap', 'Keterangan'], rows: [['Satu']] },
    },
  ]));
  assert.ok(issues.some((issue) => issue.includes('value/description wajib diisi')));
  assert.ok(issues.some((issue) => issue.includes('jumlah sel sesuai kolom')));
});

test('validates structured item content for FAQ and glossary blocks', () => {
  const issues = collectArticleBlockIssues(article([
    { type: 'article-faq', id: 'faq', title: 'FAQ', items: [{ question: 'Pertanyaan?' }] },
    { type: 'article-glossary', id: 'glosarium', title: 'Glosarium', items: [{ term: 'K3' }] },
  ]));
  assert.ok(issues.some((issue) => issue.includes('answer/description wajib diisi')));
  assert.ok(issues.some((issue) => issue.includes('definition/description wajib diisi')));
});

test('assertion reports all contract issues in one actionable error', () => {
  assert.throws(
    () => assertArticleBlockContract(article([{ type: 'unknown-block' }])),
    /Kontrak block artikel gagal/,
  );
});


test('validates generic content section heading and paragraph hierarchy', () => {
  const validSection = {
    type: 'article-content-section',
    id: 'ruang-lingkup',
    title: 'Ruang Lingkup',
    paragraphs: ['Paragraf pengantar setelah H2.'],
    subsections: [{ title: 'Persyaratan', paragraphs: ['Uraian persyaratan.'] }],
  };
  assert.deepEqual(collectArticleBlockIssues(article([validIntro, validSection])), []);

  const invalidSection = {
    ...validSection,
    id: 'section-invalid',
    paragraphs: [],
    subsections: [{ title: ' ', paragraphs: ['Isi.'] }],
  };
  const issues = collectArticleBlockIssues(article([validIntro, invalidSection]));
  assert.ok(issues.some((issue) => issue.includes('paragraphs wajib berisi minimal satu paragraf setelah H2')));
  assert.ok(issues.some((issue) => issue.includes('title wajib diisi sebagai H3')));
});


test('accepts nested article elements inside a generic content section', () => {
  const section = {
    type: 'article-content-section',
    id: 'pembinaan-dan-penunjukan',
    title: 'Pembinaan dan penunjukan',
    paragraphs: ['Penjelasan pengantar sebelum elemen tabel.'],
    elements: [{
      type: 'table',
      table: { columns: ['Tahap', 'Fungsi'], rows: [['Pembinaan', 'Proses belajar.']] },
    }, {
      type: 'quote',
      quote: 'Keselamatan kerja membutuhkan proses yang konsisten.',
      attribution: 'Catatan editorial',
    }],
    subsections: [{
      title: 'Dokumen yang perlu diperiksa',
      paragraphs: ['Periksa dokumen sesuai persyaratan program.'],
      elements: [{ type: 'checklist', items: [{ title: 'Identitas', description: 'Pastikan data sesuai.' }] }],
    }],
  };
  assert.deepEqual(collectArticleBlockIssues(article([validIntro, section])), []);
});

test('rejects unknown or malformed nested article elements', () => {
  const section = {
    type: 'article-content-section',
    id: 'section-elemen-invalid',
    title: 'Section dengan elemen invalid',
    paragraphs: ['Paragraf pengantar.'],
    elements: [{ type: 'unknown-element' }, {
      type: 'table',
      table: { columns: ['Satu', 'Dua'], rows: [['Satu sel']] },
    }],
    subsections: [{ title: 'Subsection kosong' }],
  };
  const issues = collectArticleBlockIssues(article([validIntro, section]));
  assert.ok(issues.some((issue) => issue.includes('tidak dikenal sebagai article element')));
  assert.ok(issues.some((issue) => issue.includes('jumlah sel sesuai kolom')));
  assert.ok(issues.some((issue) => issue.includes('subsection wajib memiliki paragraphs atau elements')));
});


test('rejects duplicate IDs between article blocks and nested elements', () => {
  const section = {
    type: 'article-content-section',
    id: 'section-id',
    title: 'Section',
    paragraphs: ['Pengantar section.'],
    elements: [{ type: 'quote', id: 'intro-artikel', quote: 'Kutipan penting.' }],
  };
  const issues = collectArticleBlockIssues(article([validIntro, section]));
  assert.ok(issues.some((issue) => issue.includes('id "intro-artikel" berulang')));
});


test('accepts all six specialized article section contracts', () => {
  const blocks = [
    { type: 'article-definition-section', id: 'definisi', title: 'Definisi', description: 'Makna istilah.' },
    { type: 'article-facts-section', id: 'fakta', title: 'Fakta', items: [{ label: 'Status', value: 'Aktif' }] },
    { type: 'article-process-section', id: 'proses', title: 'Proses', items: [{ title: 'Tahap satu', description: 'Penjelasan tahap.' }] },
    { type: 'article-requirements-section', id: 'persyaratan', title: 'Persyaratan', items: [{ title: 'Dokumen', description: 'Dokumen pendukung.' }] },
    { type: 'article-risk-section', id: 'risiko', title: 'Risiko', items: [{ title: 'Bahaya', description: 'Dampak yang mungkin terjadi.' }] },
    { type: 'article-faq-section', id: 'faq', title: 'FAQ', items: [{ question: 'Apa?', answer: 'Ini jawaban.' }] },
  ];
  assert.deepEqual(collectArticleBlockIssues(article([validIntro, ...blocks])), []);
});

test('rejects incomplete specialized section content', () => {
  const issues = collectArticleBlockIssues(article([
    validIntro,
    { type: 'article-definition-section', id: 'definisi', title: 'Definisi' },
    { type: 'article-facts-section', id: 'fakta', title: 'Fakta', items: [{ label: 'Label' }] },
  ]));
  assert.ok(issues.some((issue) => issue.includes('definition section wajib')));
  assert.ok(issues.some((issue) => issue.includes('value/description wajib diisi')));
});
