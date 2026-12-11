import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pages = [
  {
    name: 'Calon Ahli K3 Listrik',
    path: '../dist/pelatihan/calon-ahli-k3-listrik/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['urgensi-k3-listrik', 'content-section--default'],
      ['tujuan-pembelajaran', 'content-section--default'],
      ['ruang-lingkup-materi', 'content-section--default'],
      ['sasaran-peserta', 'content-section--default'],
      ['persyaratan-dan-administrasi', 'content-section--default'],
      ['regulasi-dan-acuan', 'content-section--default'],
      ['pertanyaan-umum', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Calon Ahli K3 Umum',
    path: '../dist/pelatihan/calon-ahli-k3-umum/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator Boiler Kelas I',
    path: '../dist/pelatihan/operator-boiler-kelas-i/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator Boiler Kelas II',
    path: '../dist/pelatihan/operator-boiler-kelas-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator Penggerak Mula I',
    path: '../dist/pelatihan/operator-penggerak-mula-i/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator Penggerak Mula II',
    path: '../dist/pelatihan/operator-penggerak-mula-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator PTP I',
    path: '../dist/pelatihan/operator-ptp-i/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
  {
    name: 'Operator PTP II',
    path: '../dist/pelatihan/operator-ptp-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-block--notice'],
      ['ringkasan-program', 'content-section--cards'],
      ['deskripsi-program', 'content-section--default'],
      ['tujuan-program', 'content-section--cards'],
      ['tujuan-pembelajaran', 'content-section--cards'],
      ['sasaran-peserta', 'content-section--default'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'content-section--default'],
      ['dasar-hukum', 'content-section--default'],
      ['faq-pelatihan', 'content-section--accordion'],
      ['jadwal-pelatihan', 'content-section--cards'],
      ['konsultasi-program', 'cta-block--banner'],
    ],
  },
];

function sectionMatches(html, id) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp('<section\\b(?=[^>]*\\bid="' + escapedId + '")[^>]*>([\\s\\S]*?)</section>', 'g');
  return [...html.matchAll(pattern)];
}

for (const page of pages) {
  test(page.name + ': each expected frontmatter ID renders exactly once as a section', async () => {
    const html = await readFile(new URL(page.path, import.meta.url), 'utf8');
    for (const [id] of page.sections) {
      assert.equal(sectionMatches(html, id).length, 1, 'section #' + id + ' harus muncul tepat satu kali');
    }
  });

  test(page.name + ': each rendered section has exactly one non-empty H2 and no nested section', async () => {
    const html = await readFile(new URL(page.path, import.meta.url), 'utf8');
    for (const [id] of page.sections) {
      const matches = sectionMatches(html, id);
      assert.equal(matches.length, 1, 'section #' + id + ' harus muncul tepat satu kali');
      const section = matches[0][1];
      const headings = [...section.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)];
      assert.equal(headings.length, 1, 'section #' + id + ' harus memiliki tepat satu H2');
      assert.ok(headings[0][1].replace(/<[^>]+>/g, '').trim(), 'H2 section #' + id + ' tidak boleh kosong');
      assert.doesNotMatch(section, /<section\b/i, 'section #' + id + ' tidak boleh memiliki section anak');
    }
  });

  test(page.name + ': rendered section classes match explicit frontmatter variants', async () => {
    const html = await readFile(new URL(page.path, import.meta.url), 'utf8');
    for (const [id, className] of page.sections) {
      const matches = sectionMatches(html, id);
      assert.equal(matches.length, 1, 'section #' + id + ' harus muncul tepat satu kali');
      const openingTag = html.slice(0, matches[0].index + matches[0][0].indexOf('>') + 1).match(/<section\b[^>]*>$/)?.[0];
      assert.ok(openingTag, 'opening section #' + id + ' harus ditemukan');
      assert.match(openingTag, new RegExp('class="[^"]*' + className + '[^"]*"'));
    }
  });
}
