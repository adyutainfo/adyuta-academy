import test from 'node:test';
import assert from 'node:assert/strict';
import { collectServiceBlockIssues, assertServiceBlockContract } from '../src/lib/service-block-contract.ts';

const service = (blocks) => [{ id: 901, slug: 'perpanjangan-skp-ahli-k3', title: 'Layanan SKP', blocks }];
const intro = {
  type: 'article-intro',
  id: 'intro-layanan',
  title: 'Ringkasan layanan',
  paragraphs: ['Penjelasan ringkas layanan.'],
};

test('accepts a valid service intro block', () => {
  assert.deepEqual(collectServiceBlockIssues(service([intro])), []);
});

test('rejects unknown types and malformed IDs', () => {
  const issues = collectServiceBlockIssues(service([
    { ...intro, id: 'Intro layanan' },
    { type: 'unknown', id: 'unknown-block', title: 'Tidak dikenal' },
  ]));
  assert.ok(issues.some((issue) => issue.includes('id wajib berupa slug unik')));
  assert.ok(issues.some((issue) => issue.includes('type "unknown" tidak dikenal')));
});

test('rejects duplicate block IDs and repeated types', () => {
  const issues = collectServiceBlockIssues(service([
    intro,
    { type: 'article-intro', id: 'intro-kedua', title: 'Intro kedua', paragraphs: ['Paragraf kedua.'] },
    { type: 'article-notice', id: 'intro-layanan', title: 'Catatan', text: 'Catatan legal.' },
  ]));
  assert.ok(issues.some((issue) => issue.includes('id "intro-layanan" berulang')));
  assert.ok(issues.some((issue) => issue.includes('type "article-intro" dipanggil berulang')));
});

test('validates structured facts, checklist, and FAQ items', () => {
  const issues = collectServiceBlockIssues(service([
    { type: 'article-facts', id: 'fakta', title: 'Fakta layanan', items: [{ label: 'Fokus' }] },
    { type: 'article-checklist', id: 'checklist', title: 'Dokumen', items: [{ title: 'Identitas' }] },
    { type: 'article-faq', id: 'faq', title: 'FAQ', items: [{ question: 'Pertanyaan?' }] },
  ]));
  assert.ok(issues.some((issue) => issue.includes('value/description wajib diisi')));
  assert.ok(issues.some((issue) => issue.includes('description wajib diisi')));
  assert.ok(issues.some((issue) => issue.includes('answer/description wajib diisi')));
});

test('accepts quote callouts without an H2 title', () => {\n  assert.deepEqual(collectServiceBlockIssues(service([\n    { type: 'article-quote', id: 'prinsip-layanan', quote: 'Prinsip layanan yang jelas.' },\n  ])), []);\n});\n\ntest('assertion reports invalid service blocks', () => {
  assert.throws(() => assertServiceBlockContract(service([{ type: 'unknown' }])), /Kontrak block layanan gagal/);
});
