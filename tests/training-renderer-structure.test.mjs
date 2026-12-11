import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const renderer = await readFile(new URL('../src/components/TrainingBlockRenderer.astro', import.meta.url), 'utf8');
const sectionFiles = [
  'NoticeSection.astro',
  'SummaryCardsSection.astro',
  'ObjectivePathSection.astro',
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

test('semua block render component mengikat ID section dari data block', () => {
  assert.equal((sections.join('\n').match(/id=\{block\.id\}/g) ?? []).length, 7);
  for (const component of [
    "'ocla-notice-panel': OclaNoticePanel",
    "'ocla-metric-grid': OclaMetricGrid",
    "'ocla-editorial-list': OclaEditorialList",
    "'cerry-audience-grid': CerryAudienceGrid",
    "'ocla-requirements-checklist': OclaRequirementsChecklist",
    "'cerry-legal-references': CerryLegalReferences",
    "'cerry-program-outcomes': CerryProgramOutcomes",
    "'ocla-program-brief': OclaProgramBrief",
    "'cerry-risk-grid': CerryRiskGrid",
    "'ocla-objective-path': OclaObjectivePath",
    "'cerry-accordion': CerryAccordion",
    "'ocla-schedule-grid': OclaScheduleGrid",
    "'cerry-contact-banner': CerryContactBanner",
  ]) assert.ok(renderer.includes(component), `registry harus memiliki ${component}`);
});
