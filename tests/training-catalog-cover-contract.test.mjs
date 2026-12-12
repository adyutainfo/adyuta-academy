import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const coverPage = fs.readFileSync('src/pages/cetak/katalog-pelatihan-2027/index.astro', 'utf8');
const coverGenerator = fs.readFileSync('scripts/generate-training-catalog-cover-pdf.mjs', 'utf8');

test('catalog cover is an A4 print route with the shared brand and 2027 edition', () => {
  assert.match(coverPage, /adyuta-academy-catalog-cover\.webp/);
  assert.match(coverPage, /KATALOG PROGRAM KOMPETENSI/);
  assert.match(coverPage, /EDISI 2027/);
  assert.match(coverPage, /organization\.whatsappDisplay/);
  assert.match(coverPage, /size: A4 portrait/);
});

test('catalog cover generator validates one A4 page', () => {
  assert.match(coverGenerator, /pageCount !== 1/);
  assert.match(coverGenerator, /hasA4MediaBox/);
  assert.match(coverGenerator, /katalog-pelatihan-2027-sampul-depan\.pdf/);
});
