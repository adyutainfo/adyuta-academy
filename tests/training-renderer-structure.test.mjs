import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const renderer = await readFile(new URL('../src/components/TrainingBlockRenderer.astro', import.meta.url), 'utf8');
const sectionFiles = [
  'NoticeSection.astro',
  'SummaryCardsSection.astro',
  'ContentSection.astro',
  'FaqAccordionSection.astro',
  'ScheduleCardsSection.astro',
  'CtaSection.astro',
];
const sections = await Promise.all(sectionFiles.map((file) =>
  readFile(new URL(`../src/components/training/${file}`, import.meta.url), 'utf8'),
));

test('setiap section component memiliki satu section root dan satu H2 utama', () => {
  for (const [index, section] of sections.entries()) {
    const sectionRoots = section.match(/<section\s+id=\{block\.id\}/g) ?? [];
    const primaryHeadings = section.match(/<h2>/g) ?? [];
    assert.equal(sectionRoots.length, 1, `${sectionFiles[index]} harus memiliki satu section root`);
    assert.equal(primaryHeadings.length, 1, `${sectionFiles[index]} harus memiliki tepat satu H2`);
  }
});

test('empty-state fallback does not create a section or H2 outside a block', () => {
  const fallback = renderer.split('{rendered.length === 0 && (')[1] ?? '';
  assert.match(fallback, /<div class="training-empty-state"/);
  assert.doesNotMatch(fallback, /<section|<h2>/);
});

test('all six block render branches bind the section ID from block data', () => {
  assert.equal((sections.join('\n').match(/id=\{block\.id\}/g) ?? []).length, 6);
  assert.ok(renderer.includes("case 'training-detail-intro': return NoticeSection;"));
  assert.ok(renderer.includes("case 'training-summary': return SummaryCardsSection;"));
  assert.ok(renderer.includes("case 'training-content-section': return ContentSection;"));
  assert.ok(renderer.includes("case 'training-faq': return FaqAccordionSection;"));
  assert.ok(renderer.includes("case 'training-schedule-list': return ScheduleCardsSection;"));
  assert.ok(renderer.includes("case 'training-cta': return CtaSection;"));
});
