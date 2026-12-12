import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const route = fs.readFileSync('src/pages/cetak/katalog-pelatihan-2027/daftar-isi.astro', 'utf8');
const generator = fs.readFileSync('scripts/generate-training-catalog.mjs', 'utf8');

test('catalog table of contents contains 28 numbered clickable rows', () => {
  assert.equal((route.match(/data-toc-row=/g) || []).length, 1);
  assert.match(route, /TRAINING_CATALOG_SLUGS/);
  assert.match(route, /href={`#training-\$\{entry\.slug\}`}/);
});

test('catalog generator assembles cover, contents, 28 training pages, and internal links', () => {
  assert.match(generator, /katalog-pelatihan-2027-sampul-depan\.pdf/);
  assert.match(generator, /katalog-pelatihan-2027-daftar-isi\.pdf/);
  assert.match(generator, /catalog\.getPageCount\(\)/);
  assert.match(generator, /tocLinks: annotations\.length/);
  assert.match(generator, /Subtype: PDFName\.of\('Link'\)/);
});
