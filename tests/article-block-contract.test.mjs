import test from 'node:test';
import assert from 'node:assert/strict';
import { collectArticleBlockIssues, assertArticleBlockContract } from '../src/lib/article-block-contract.ts';

const article = (blocks) => [{ id: 1, slug: 'contoh-artikel', title: 'Contoh artikel', blocks }];
const validIntro = {
  type: 'article-intro',
  id: 'intro-artikel',
  title: 'Pengantar artikel',
  paragraphs: ['Paragraf pembuka yang menjelaskan topik.'],
};

test('accepts a valid intro block with a stable ID', () => {
  assert.deepEqual(collectArticleBlockIssues(article([validIntro])), []);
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
