import test from 'node:test';
import assert from 'node:assert/strict';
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
