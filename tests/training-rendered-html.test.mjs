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

function sectionTagById(id) {
  const pattern = new RegExp('<section\\b(?=[^>]*\\bid="' + id + '")[^>]*>', 'g');
  const matches = [...html.matchAll(pattern)];
  assert.equal(matches.length, 1, 'section #' + id + ' harus muncul tepat satu kali pada HTML hasil build');
  return matches[0][0];
}

function sectionById(id) {
  const pattern = new RegExp('<section\\b(?=[^>]*\\bid="' + id + '")[^>]*>([\\s\\S]*?)</section>', 'g');
  const matches = [...html.matchAll(pattern)];
  assert.equal(matches.length, 1, 'section #' + id + ' harus muncul tepat satu kali pada HTML hasil build');
  return matches[0][1];
}

test('built training page renders each frontmatter block ID as one section', () => {
  for (const id of expectedIds) sectionById(id);
});

test('each rendered training section contains exactly one non-empty H2', () => {
  for (const id of expectedIds) {
    const section = sectionById(id);
    const headings = [...section.matchAll(new RegExp('<h2\\b[^>]*>([\\s\\S]*?)</h2>', 'g'))];
    assert.equal(headings.length, 1, 'section #' + id + ' harus memiliki tepat satu H2');
    assert.ok(headings[0][1].replace(/<[^>]+>/g, '').trim(), 'H2 section #' + id + ' tidak boleh kosong');
  }
});

test('rendered section markup does not nest another section', () => {
  for (const id of expectedIds) {
    assert.doesNotMatch(sectionById(id), /<section\b/i, 'section #' + id + ' tidak boleh memiliki section anak');
  }
});

test('rendered section classes reflect their explicit frontmatter variants', () => {
  const variants = [
    ['pengantar-program', 'notice-block--notice'],
    ['ringkasan-program', 'content-section--cards'],
    ['urgensi-k3-listrik', 'content-section--default'],
    ['pertanyaan-umum', 'content-section--accordion'],
    ['jadwal-pelatihan', 'content-section--cards'],
    ['konsultasi-program', 'cta-block--banner'],
  ];
  for (const [id, className] of variants) {
    assert.match(sectionTagById(id), new RegExp('class="[^"]*' + className + '[^"]*"'));
  }
});
