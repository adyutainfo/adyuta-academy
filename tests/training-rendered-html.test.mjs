import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pages = [
  {
    name: 'Calon Ahli K3 Listrik',
    path: '../dist/pelatihan/calon-ahli-k3-listrik/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['urgensi-k3-listrik', 'content-section--risk-grid'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['ruang-lingkup-materi', 'content-section--numbered'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['persyaratan-dan-administrasi', 'requirements-section'],
      ['regulasi-dan-acuan', 'legal-references-section'],
      ['pertanyaan-umum', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Calon Ahli K3 Umum',
    path: '../dist/pelatihan/calon-ahli-k3-umum/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator Boiler Kelas I',
    path: '../dist/pelatihan/operator-boiler-kelas-i/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator Boiler Kelas II',
    path: '../dist/pelatihan/operator-boiler-kelas-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator Penggerak Mula I',
    path: '../dist/pelatihan/operator-penggerak-mula-i/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator Penggerak Mula II',
    path: '../dist/pelatihan/operator-penggerak-mula-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator PTP I',
    path: '../dist/pelatihan/operator-ptp-i/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Operator PTP II',
    path: '../dist/pelatihan/operator-ptp-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Petugas Damkar Kelas A',
    path: '../dist/pelatihan/petugas-damkar-kelas-a/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },

  {
    name: 'Petugas Damkar Kelas B',
    path: '../dist/pelatihan/petugas-damkar-kelas-b/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },

  {
    name: 'Petugas Damkar Kelas C',
    path: '../dist/pelatihan/petugas-damkar-kelas-c/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Petugas Damkar Kelas D',
    path: '../dist/pelatihan/petugas-damkar-kelas-d/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Petugas K3 Penyelamat Ruang Terbatas (Rescuer)',
    path: '../dist/pelatihan/petugas-k3-penyelamat-ruang-terbatas/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Supervisi Perancah',
    path: '../dist/pelatihan/supervisi-perancah/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Teknisi K3 Deteksi Gas Ruang Terbatas',
    path: '../dist/pelatihan/teknisi-k3-deteksi-gas-ruang-terbatas/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },

  {
    name: 'Teknisi K3 Listrik',
    path: '../dist/pelatihan/teknisi-k3-listrik/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'Teknisi K3 Ruang Terbatas (CSE)',
    path: '../dist/pelatihan/teknisi-k3-ruang-terbatas-cse/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },

  {
    name: 'Teknisi Perancah',
    path: '../dist/pelatihan/teknisi-perancah/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },

  {
    name: 'TKBT I',
    path: '../dist/pelatihan/tkbt-i/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'TKBT II',
    path: '../dist/pelatihan/tkbt-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'TKPK I',
    path: '../dist/pelatihan/tkpk-i/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },
  {
    name: 'TKPK II',
    path: '../dist/pelatihan/tkpk-ii/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
    ],
  },,

  {
    name: 'Juru Ikat (Rigger)',
    path: '../dist/pelatihan/juru-ikat-rigger/index.html',
    sections: [
      ['pengantar-program', 'notice-section--notice'],
      ['ringkasan-program', 'summary-section--cards'],
      ['deskripsi-program', 'program-brief-section'],
      ['tujuan-program', 'program-outcomes-section'],
      ['tujuan-pembelajaran', 'objective-path-section'],
      ['sasaran-peserta', 'audience-grid-section'],
      ['materi-pelatihan', 'content-section--numbered'],
      ['persyaratan-peserta', 'requirements-section'],
      ['dasar-hukum', 'legal-references-section'],
      ['faq-pelatihan', 'faq-section--accordion'],
      ['jadwal-pelatihan', 'schedule-section--cards'],
      ['konsultasi-program', 'cta-section--banner'],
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

test('rendered HTML fixtures use unique section IDs for every training page', () => {
  for (const page of pages) {
    const ids = page.sections.map(([id]) => id);
    assert.equal(new Set(ids).size, ids.length, page.name + ': fixture tidak boleh mengulang section ID');
  }
});

test('rendered HTML fixtures cover 22 training pages and 263 section IDs', () => {
  assert.equal(pages.length, 22);
  assert.equal(pages.reduce((total, page) => total + page.sections.length, 0), 263);
});
