import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { trainingPdfFileName, trainingPdfUrl } from '../src/lib/training-pdf.ts';

test('builds the canonical filename from a training slug', () => {
  assert.equal(trainingPdfFileName('calon-ahli-k3-listrik'), 'pelatihan-calon-ahli-k3-listrik.pdf');
  assert.equal(trainingPdfFileName('operator-boiler-kelas-i'), 'pelatihan-operator-boiler-kelas-i.pdf');
  assert.equal(trainingPdfFileName('tkpk-ii'), 'pelatihan-tkpk-ii.pdf');
});

test('does not duplicate the pelatihan prefix', () => {
  assert.equal(trainingPdfFileName('pelatihan-calon-ahli-k3-listrik'), 'pelatihan-calon-ahli-k3-listrik.pdf');
});

test('builds the public URL from the canonical filename', () => {
  assert.equal(trainingPdfUrl('calon-ahli-k3-listrik'), '/downloads/pelatihan/pelatihan-calon-ahli-k3-listrik.pdf');
});

test('print template exposes the WhatsApp number as a clickable link', () => {
  const template = fs.readFileSync(fileURLToPath(new URL('../src/pages/cetak/pelatihan/[slug].astro', import.meta.url)), 'utf8');
  assert.match(template, /organizationLinks\.whatsapp/);
  assert.match(template, /target="_blank"/);
});
