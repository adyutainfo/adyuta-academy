import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const renderer = await readFile(new URL('../src/components/TrainingBlockRenderer.astro', import.meta.url), 'utf8');

test('training renderer has exactly six section roots and six primary H2 headings', () => {
  const sectionRoots = renderer.match(/<section\s+id=\{block\.id\}/g) ?? [];
  const primaryHeadings = renderer.match(/<h2>/g) ?? [];
  assert.equal(sectionRoots.length, 6, 'setiap jenis block training harus memiliki satu section root');
  assert.equal(primaryHeadings.length, 6, 'setiap jenis block training harus memiliki tepat satu H2');
});

test('empty-state fallback does not create a section or H2 outside a block', () => {
  const fallback = renderer.split('{rendered.length === 0 && (')[1] ?? '';
  assert.match(fallback, /<div class="training-empty-state"/);
  assert.doesNotMatch(fallback, /<section|<h2>/);
});

test('all six block render branches bind the section ID from block data', () => {
  assert.equal((renderer.match(/id=\{block\.id\}/g) ?? []).length, 6);
  assert.ok(renderer.includes('`notice-block--${block.variant}`'));
  assert.ok(renderer.includes('`content-section--${block.variant}`'));
  assert.ok(renderer.includes('`cta-block--${block.variant}`'));
});
