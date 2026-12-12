import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const manifest = JSON.parse(fs.readFileSync('src/data/training-catalogs/2027.json', 'utf8'));
const route = fs.readFileSync('src/pages/cetak/katalog-pelatihan-2027/daftar-isi.astro', 'utf8');
const generator = fs.readFileSync('scripts/generate-training-catalog.mjs', 'utf8');
const publicDirectory = `public/downloads/pelatihan/${manifest.year}`;

test('2027 manifest contains 28 unique, sequentially ordered programs with paired titles and PDF files', () => {
  assert.equal(manifest.year, 2027);
  assert.equal(manifest.programs.length, 28);
  assert.deepEqual(manifest.programs.map(({ order }) => order), Array.from({ length: 28 }, (_, index) => index + 1));
  assert.equal(new Set(manifest.programs.map(({ slug }) => slug)).size, manifest.programs.length);
  assert.equal(new Set(manifest.programs.map(({ pdf }) => pdf)).size, manifest.programs.length);
  for (const program of manifest.programs) {
    assert.match(program.slug, /^[a-z0-9-]+$/);
    assert.ok(program.title.trim().length > 0);
    assert.ok(program.pdf.endsWith('.pdf'));
    assert.ok(fs.existsSync(`${publicDirectory}/${program.pdf}`), `Missing PDF: ${program.pdf}`);
  }
  assert.ok(fs.existsSync(`${publicDirectory}/${manifest.cover}`));
  assert.ok(fs.existsSync(`${publicDirectory}/${manifest.toc}`));
});

test('catalog table of contents renders rows from the selected yearly manifest', () => {
  assert.ok(route.includes('getTrainingCatalog(2027)'));
  assert.ok(route.includes('catalog.programs.map'));
  assert.ok(route.includes('data-toc-row='));
  assert.ok(route.includes('href={`#training-${entry.slug}`}'));
  assert.ok(route.includes('entry.title'));
});

test('catalog generator derives PDF sequence and validation from the yearly manifest', () => {
  assert.ok(generator.includes('../src/data/training-catalogs/${year}.json'));
  assert.ok(generator.includes('[manifest.cover, manifest.toc, ...manifest.programs.map'));
  assert.ok(generator.includes('manifest.programs.length + 2'));
  assert.ok(generator.includes('source.getPageCount() !== 1'));
  assert.ok(generator.includes("Subtype: PDFName.of('Link')"));
  assert.ok(!generator.includes("'pelatihan-calon-ahli-k3-listrik.pdf'"));
});
