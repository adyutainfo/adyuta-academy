import test from 'node:test';
import assert from 'node:assert/strict';
import { collectTrainingBlockIssues } from '../src/lib/training-block-contract.ts';

const types = [
  'training-detail-intro',
  'training-summary',
  'training-content-section',
  'training-faq',
  'training-schedule-list',
  'training-cta',
];

function trainingWithIds(ids: (string | undefined)[]) {
  return {
    trainingSlug: 'contoh-program',
    blocks: types.map((type, index) => ({
      type,
      ...(ids[index] === undefined ? {} : { id: ids[index] }),
    })),
  };
}

test('accepts unique kebab-case IDs on every section block', () => {
  const issues = collectTrainingBlockIssues(
    [trainingWithIds(['pengantar', 'ringkasan', 'tujuan-pelatihan', 'pertanyaan-umum', 'jadwal', 'konsultasi'])],
  );
  assert.deepEqual(issues, []);
});

test('rejects a missing section ID', () => {
  const issues = collectTrainingBlockIssues(
    [trainingWithIds(['pengantar', undefined, 'tujuan-pelatihan', 'pertanyaan-umum', 'jadwal', 'konsultasi'])],
  );
  assert.ok(issues.some((issue) => issue.includes('wajib memiliki id string')));
});

test('rejects IDs that are not kebab-case', () => {
  const issues = collectTrainingBlockIssues(
    [trainingWithIds(['Pengantar', 'ringkasan', 'tujuan-pelatihan', 'pertanyaan-umum', 'jadwal', 'konsultasi'])],
  );
  assert.ok(issues.some((issue) => issue.includes('kebab-case')));
});

test('rejects duplicate IDs within one training master', () => {
  const issues = collectTrainingBlockIssues(
    [trainingWithIds(['informasi', 'informasi', 'tujuan-pelatihan', 'pertanyaan-umum', 'jadwal', 'konsultasi'])],
  );
  assert.ok(issues.some((issue) => issue.includes('digunakan lebih dari sekali')));
});
