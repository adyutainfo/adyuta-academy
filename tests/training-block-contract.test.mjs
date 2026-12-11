import test from 'node:test';
import assert from 'node:assert/strict';
import { collectTrainingBlockIssues, isValidTrainingBlockVariant } from '../src/lib/training-block-contract.ts';

const blocks = [
  { type: 'training-detail-intro', id: 'pengantar', variant: 'notice', noticeTitle: 'Pengantar program' },
  { type: 'training-summary', id: 'ringkasan', variant: 'cards', title: 'Ringkasan program' },
  { type: 'training-content-section', id: 'tujuan-pelatihan', variant: 'default', title: 'Tujuan pelatihan' },
  { type: 'training-faq', id: 'pertanyaan-umum', variant: 'accordion', title: 'Pertanyaan umum' },
  { type: 'training-schedule-list', id: 'jadwal', variant: 'cards', title: 'Jadwal pelatihan' },
  { type: 'training-cta', id: 'konsultasi', variant: 'banner', title: 'Konsultasi program' },
];

const training = (overrides = {}) => ({
  trainingSlug: 'contoh-program',
  blocks: blocks.map((block) => ({ ...block })),
  ...overrides,
});

test('accepts six section blocks with unique IDs, effective H2 titles, and supported variants', () => {
  assert.deepEqual(collectTrainingBlockIssues([training()]), []);
});

test('rejects a missing or invalid section ID', () => {
  const missing = training();
  delete missing.blocks[1].id;
  assert.ok(collectTrainingBlockIssues([missing]).some((issue) => issue.includes('wajib memiliki id string')));

  const invalid = training();
  invalid.blocks[0].id = 'Pengantar';
  assert.ok(collectTrainingBlockIssues([invalid]).some((issue) => issue.includes('kebab-case')));
});

test('rejects duplicate IDs within one training master', () => {
  const duplicate = training();
  duplicate.blocks[1].id = duplicate.blocks[0].id;
  assert.ok(collectTrainingBlockIssues([duplicate]).some((issue) => issue.includes('digunakan lebih dari sekali')));
});

test('requires an effective H2 title for every block', () => {
  const missing = training();
  missing.blocks[0].noticeTitle = '  ';
  assert.ok(collectTrainingBlockIssues([missing]).some((issue) => issue.includes('noticeTitle untuk H2')));
});

test('validates variants against the block type', () => {
  assert.equal(isValidTrainingBlockVariant('training-content-section', 'numbered'), true);
  assert.equal(isValidTrainingBlockVariant('training-content-section', 'accordion'), false);
  const invalid = training();
  invalid.blocks[2].variant = 'accordion';
  assert.ok(collectTrainingBlockIssues([invalid]).some((issue) => issue.includes('variant')));
});

test('rejects unsupported block types', () => {
  const unsupported = training();
  unsupported.blocks.push({ type: 'unknown-section', id: 'unknown', variant: 'default', title: 'Unknown' });
  assert.ok(collectTrainingBlockIssues([unsupported]).some((issue) => issue.includes('belum didukung renderer')));
});
