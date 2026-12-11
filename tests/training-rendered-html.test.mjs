import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/pelatihan/calon-ahli-k3-listrik/index.html', import.meta.url), 'utf8');
const expectedIds = [
  'pengantar-program',
  'ringkasan-program',
  'urgensi-k3-listrik',
  'tujuan-pembelajaran',
  'ruang-lingkup-materi',
  'sasaran-peserta',
  'persyaratan-dan-administrasi',
  'regulasi-dan-acuan',
  'pertanyaan-umum',
  'jadwal-pelatihan',
  'konsultasi-program',
];

function sectionById(id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matches = [...html.matchAll(new RegExp(`<section\\b(?=[^>]*\\bid=["']${escaped}["'])[^>]*>([\\s\\S]*?)<\\/section>`, 'g'))];
  assert.equal(matches.length, 1, `section #${id} harus muncul tepat satu kali pada HTML hasil build`);
  return matches[0][1];
}

test('built training page renders each frontmatter block ID as one section', () => {
  for (const id of expectedIds) sectionById(id);
});

test('each rendered training section contains exactly one non-empty H2', () => {
  for (const id of expectedIds) {
    const section = sectionById(id);
    const headings = [...section.matchAll(/<h2\\b[^>]*>([\\s\\S]*?)<\\/h2>/g)];
    assert.equal(headings.length, 1, `section #${id} harus memiliki tepat satu H2`);
    assert.ok(headings[0][1].replace(/<[^>]+>/g, '').trim(), `H2 section #${id} tidak boleh kosong`);
  }
});

test('rendered section markup does not nest another section', () => {
  for (const id of expectedIds) {
    assert.doesNotMatch(sectionById(id), /<section\\b/i, `section #${id} tidak boleh memiliki section anak`);
  }
});
