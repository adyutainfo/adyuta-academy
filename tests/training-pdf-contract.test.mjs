import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { trainingPageAnchorLabel, trainingPagePath, trainingPageUrl, trainingPdfFileName, trainingPdfUrl, trainingWhatsappUrl } from '../src/lib/training-pdf.ts';

test('builds the canonical filename from a training slug', () => {
  assert.equal(trainingPdfFileName('calon-ahli-k3-listrik'), 'pelatihan-calon-ahli-k3-listrik.pdf');
  assert.equal(trainingPdfFileName('operator-boiler-kelas-i'), 'pelatihan-operator-boiler-kelas-i.pdf');
  assert.equal(trainingPdfFileName('tkpk-ii'), 'pelatihan-tkpk-ii.pdf');
});

test('does not duplicate the pelatihan prefix', () => {
  assert.equal(trainingPdfFileName('pelatihan-calon-ahli-k3-listrik'), 'pelatihan-calon-ahli-k3-listrik.pdf');
});

test('builds the public URL from the canonical filename', () => {
  assert.equal(trainingPdfUrl('calon-ahli-k3-listrik'), '/downloads/pelatihan/2027/pelatihan-calon-ahli-k3-listrik.pdf');
  assert.equal(trainingPdfUrl('calon-ahli-k3-umum'), '/downloads/pelatihan/2027/pelatihan-calon-ahli-k3-umum.pdf');
  assert.equal(trainingPdfUrl('juru-ikat-rigger'), '/downloads/pelatihan/2027/pelatihan-juru-ikat-rigger.pdf');
  assert.equal(trainingPdfUrl('operator-alat-berat'), '/downloads/pelatihan/2027/pelatihan-operator-alat-berat.pdf');
  assert.equal(trainingPdfUrl('operator-boiler-kelas-i'), '/downloads/pelatihan/2027/pelatihan-operator-boiler-kelas-i.pdf');
  assert.equal(trainingPdfUrl('operator-boiler-kelas-ii'), '/downloads/pelatihan/2027/pelatihan-operator-boiler-kelas-ii.pdf');
  assert.equal(trainingPdfUrl('operator-crane-kelas-i'), '/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-i.pdf');
  assert.equal(trainingPdfUrl('operator-crane-kelas-ii'), '/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-ii.pdf');
  assert.equal(trainingPdfUrl('operator-crane-kelas-iii'), '/downloads/pelatihan/2027/pelatihan-operator-crane-kelas-iii.pdf');
  assert.equal(trainingPdfUrl('operator-forklift-kelas-ii'), '/downloads/pelatihan/2027/pelatihan-operator-forklift-kelas-ii.pdf');
  assert.equal(trainingPdfUrl('operator-penggerak-mula-i'), '/downloads/pelatihan/2027/pelatihan-operator-penggerak-mula-i.pdf');
  assert.equal(trainingPdfUrl('operator-penggerak-mula-ii'), '/downloads/pelatihan/2027/pelatihan-operator-penggerak-mula-ii.pdf');
  assert.equal(trainingPdfUrl('operator-ptp-i'), '/downloads/pelatihan/2027/pelatihan-operator-ptp-i.pdf');
  assert.equal(trainingPdfUrl('operator-ptp-ii'), '/downloads/pelatihan/2027/pelatihan-operator-ptp-ii.pdf');
  assert.equal(trainingPdfUrl('petugas-damkar-kelas-a'), '/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-a.pdf');
  assert.equal(trainingPdfUrl('petugas-damkar-kelas-b'), '/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-b.pdf');
  assert.equal(trainingPdfUrl('petugas-damkar-kelas-c'), '/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-c.pdf');
  assert.equal(trainingPdfUrl('petugas-damkar-kelas-d'), '/downloads/pelatihan/2027/pelatihan-petugas-damkar-kelas-d.pdf');
  assert.equal(trainingPdfUrl('petugas-k3-penyelamat-ruang-terbatas'), '/downloads/pelatihan/2027/pelatihan-petugas-k3-penyelamat-ruang-terbatas-rescuer.pdf');
  assert.equal(trainingPdfUrl('supervisi-perancah'), '/downloads/pelatihan/2027/pelatihan-supervisi-perancah.pdf');
  assert.equal(trainingPdfUrl('teknisi-k3-deteksi-gas-ruang-terbatas'), '/downloads/pelatihan/2027/pelatihan-teknisi-k3-deteksi-gas-ruang-terbatas.pdf');
  assert.equal(trainingPdfUrl('teknisi-k3-listrik'), '/downloads/pelatihan/2027/pelatihan-teknisi-k3-listrik.pdf');
  assert.equal(trainingPdfUrl('teknisi-k3-ruang-terbatas-cse'), '/downloads/pelatihan/2027/pelatihan-teknisi-k3-ruang-terbatas-cse.pdf');
  assert.equal(trainingPdfUrl('teknisi-perancah'), '/downloads/pelatihan/2027/pelatihan-teknisi-perancah.pdf');
  assert.equal(trainingPdfUrl('tkbt-i'), '/downloads/pelatihan/2027/pelatihan-tkbt-i.pdf');
  assert.equal(trainingPdfUrl('tkbt-ii'), '/downloads/pelatihan/2027/pelatihan-tkbt-ii.pdf');
  assert.equal(trainingPdfUrl('tkpk-i'), '/downloads/pelatihan/2027/pelatihan-tkpk-i.pdf');
  assert.equal(trainingPdfUrl('tkpk-ii'), '/downloads/pelatihan/2027/pelatihan-tkpk-ii.pdf');
});

test('print template exposes the WhatsApp number as a clickable link', () => {
  const template = fs.readFileSync(fileURLToPath(new URL('../src/pages/cetak/pelatihan/[slug].astro', import.meta.url)), 'utf8');
  assert.match(template, /trainingWhatsappUrl/);
  assert.match(template, /target="_blank"/);
  assert.match(template, /findBlock\('ruang-lingkup-materi'\) \?\? findBlock\('materi-pelatihan'\)/);
});

test('builds a training-specific WhatsApp message URL', () => {
  assert.equal(
    trainingWhatsappUrl('Calon Ahli K3 Listrik'),
    'https://wa.me/6285883583090?text=Halo%20Adyuta%20Academy%2C%20saya%20ingin%20mendapatkan%20informasi%20tentang%20Pelatihan%20Calon%20Ahli%20K3%20Listrik.%20Mohon%20informasi%20jadwal%2C%20persyaratan%2C%20dan%20pendaftaran.',
  );
});

test('builds the canonical training page URL', () => {
  assert.equal(trainingPagePath('calon-ahli-k3-listrik'), '/pelatihan/calon-ahli-k3-listrik/');
  assert.equal(trainingPageUrl('calon-ahli-k3-listrik'), 'https://www.adyuta-academy.id/pelatihan/calon-ahli-k3-listrik/');
  assert.equal(trainingPageAnchorLabel('Calon Ahli K3 Listrik'), 'Kunjungi Halaman Pelatihan Calon Ahli K3 Listrik');
  assert.equal(trainingPageAnchorLabel('Pelatihan Calon Ahli K3 Listrik'), 'Kunjungi Halaman Pelatihan Calon Ahli K3 Listrik');
});
