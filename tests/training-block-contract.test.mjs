import test from 'node:test';
import assert from 'node:assert/strict';
import { collectTrainingBlockIssues, isValidTrainingBlockComponent, isValidTrainingBlockVariant, isValidTrainingDefinition, trainingDisplayTitle } from '../src/lib/training-block-contract.ts';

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
  title: 'Contoh Program',
  description: 'Pelatihan Contoh Program adalah program pelatihan untuk pengujian kontrak.',
  blocks: blocks.map((block) => ({ ...block })),
  ...overrides,
});

test('accepts six section blocks with unique IDs, effective H2 titles, and supported variants', () => {
  assert.deepEqual(collectTrainingBlockIssues([training()]), []);
});

test('normalizes the H1 title with a single Pelatihan prefix and validates the lead', () => {
  assert.equal(trainingDisplayTitle('Petugas Damkar Kelas A'), 'Pelatihan Petugas Damkar Kelas A');
  assert.equal(trainingDisplayTitle('Pelatihan Petugas Damkar Kelas A'), 'Pelatihan Petugas Damkar Kelas A');
  assert.equal(isValidTrainingDefinition('Petugas Damkar Kelas A', 'Pelatihan Petugas Damkar Kelas A adalah program pembinaan.'), true);
  assert.equal(isValidTrainingDefinition('Pelatihan Petugas Damkar Kelas A', 'Pelatihan Petugas Damkar Kelas A adalah program pembinaan.'), true);
  assert.equal(isValidTrainingDefinition('Petugas Damkar Kelas A', 'Petugas Damkar Kelas A merupakan program pembinaan.'), false);
  const invalid = training({ description: 'Contoh Program merupakan program pelatihan.' });
  assert.ok(collectTrainingBlockIssues([invalid]).some((issue) => issue.includes('description wajib diawali')));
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
  assert.equal(isValidTrainingBlockVariant('training-content-section', 'risk-grid'), true);
  assert.equal(isValidTrainingBlockVariant('training-content-section', 'learning-path'), true);
  assert.equal(isValidTrainingBlockVariant('training-content-section', 'accordion'), false);
  const invalid = training();
  invalid.blocks[2].variant = 'accordion';
  assert.ok(collectTrainingBlockIssues([invalid]).some((issue) => issue.includes('variant')));
});

test('validates frontmatter components against the block type', () => {
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'risk-grid'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'learning-path'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'compact-list'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'objective-path'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'cerry-audience-grid'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'ocla-requirements-checklist'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'cerry-legal-references'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'ocla-program-brief'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'cerry-program-outcomes'), true);
  assert.equal(isValidTrainingBlockComponent('training-content-section', 'accordion'), false);

  const selected = training();
  selected.blocks[2].component = 'risk-grid';
  assert.deepEqual(collectTrainingBlockIssues([selected]), []);

  const invalid = training();
  invalid.blocks[2].component = 'accordion';
  assert.ok(collectTrainingBlockIssues([invalid]).some((issue) => issue.includes('component')));
});

test('rejects unsupported block types', () => {
  const unsupported = training();
  unsupported.blocks.push({ type: 'unknown-section', id: 'unknown', variant: 'default', title: 'Unknown' });
  assert.ok(collectTrainingBlockIssues([unsupported]).some((issue) => issue.includes('belum didukung renderer')));
});
