import fs from 'node:fs/promises';
import { PDFDocument, PDFName, PDFNumber, PDFString } from 'pdf-lib';
import { chromium } from 'playwright';

const outputPath = process.argv[2] || 'public/downloads/pelatihan/2027/katalog-pelatihan-2027.pdf';
const baseUrl = process.env.PDF_BASE_URL || 'http://127.0.0.1:4321';
const publicDir = 'public/downloads/pelatihan/2027';
const tocPath = `${publicDir}/katalog-pelatihan-2027-daftar-isi.pdf`;
const metadataPath = '/tmp/adyuta-training-catalog-toc.json';
const pdfFiles = [
  'katalog-pelatihan-2027-sampul-depan.pdf', 'katalog-pelatihan-2027-daftar-isi.pdf',
  'pelatihan-calon-ahli-k3-listrik.pdf', 'pelatihan-calon-ahli-k3-umum.pdf', 'pelatihan-juru-ikat-rigger.pdf', 'pelatihan-operator-alat-berat.pdf',
  'pelatihan-operator-boiler-kelas-i.pdf', 'pelatihan-operator-boiler-kelas-ii.pdf', 'pelatihan-operator-crane-kelas-i.pdf', 'pelatihan-operator-crane-kelas-ii.pdf',
  'pelatihan-operator-crane-kelas-iii.pdf', 'pelatihan-operator-forklift-kelas-ii.pdf', 'pelatihan-operator-penggerak-mula-i.pdf', 'pelatihan-operator-penggerak-mula-ii.pdf',
  'pelatihan-operator-ptp-i.pdf', 'pelatihan-operator-ptp-ii.pdf', 'pelatihan-petugas-damkar-kelas-a.pdf', 'pelatihan-petugas-damkar-kelas-b.pdf',
  'pelatihan-petugas-damkar-kelas-c.pdf', 'pelatihan-petugas-damkar-kelas-d.pdf', 'pelatihan-petugas-k3-penyelamat-ruang-terbatas-rescuer.pdf', 'pelatihan-supervisi-perancah.pdf',
  'pelatihan-teknisi-k3-deteksi-gas-ruang-terbatas.pdf', 'pelatihan-teknisi-k3-listrik.pdf', 'pelatihan-teknisi-k3-ruang-terbatas-cse.pdf', 'pelatihan-teknisi-perancah.pdf',
  'pelatihan-tkbt-i.pdf', 'pelatihan-tkbt-ii.pdf', 'pelatihan-tkpk-i.pdf', 'pelatihan-tkpk-ii.pdf',
];

const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}), args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-zygote'] });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  const url = `${baseUrl}/cetak/katalog-pelatihan-2027/daftar-isi/`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`Route daftar isi tidak dapat dibuka: ${url}`);
  await page.emulateMedia({ media: 'print' });
  const rows = await page.evaluate(() => [...document.querySelectorAll('[data-toc-row]')].map((element) => { const rect = element.getBoundingClientRect(); return { number: element.getAttribute('data-toc-row'), x: rect.left, y: rect.top, width: rect.width, height: rect.height }; }));
  await page.pdf({ path: tocPath, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await fs.writeFile(metadataPath, JSON.stringify(rows));
} finally { await browser.close(); }

const catalog = await PDFDocument.create();
for (const file of pdfFiles) {
  const source = await PDFDocument.load(await fs.readFile(`${publicDir}/${file}`));
  const [page] = await catalog.copyPages(source, [0]);
  catalog.addPage(page);
}
const tocPage = catalog.getPages()[1];
const rows = JSON.parse(await fs.readFile(metadataPath, 'utf8'));
const pageWidth = 595.28;
const pageHeight = 841.89;
const cssWidth = 794;
const cssHeight = 1123;
const annotations = rows.map((row) => {
  const targetPage = catalog.getPages()[Number(row.number) + 1];
  const x = row.x * pageWidth / cssWidth;
  const yTop = row.y * pageHeight / cssHeight;
  const width = row.width * pageWidth / cssWidth;
  const height = row.height * pageHeight / cssHeight;
  const destination = catalog.context.obj([targetPage.ref, PDFName.of('XYZ'), PDFNumber.of(0), PDFNumber.of(pageHeight), PDFNumber.of(0)]);
  return catalog.context.obj({ Type: PDFName.of('Annot'), Subtype: PDFName.of('Link'), Rect: [PDFNumber.of(x), PDFNumber.of(pageHeight - yTop - height), PDFNumber.of(x + width), PDFNumber.of(pageHeight - yTop)], Border: [0, 0, 0], Dest: destination, Contents: PDFString.of(`Buka pelatihan ${row.number}`) });
});
tocPage.node.set(PDFName.of('Annots'), catalog.context.obj(annotations));
await fs.mkdir(new URL('.', `file://${process.cwd()}/${outputPath}`).pathname, { recursive: true });
await fs.writeFile(outputPath, await catalog.save());
console.log(JSON.stringify({ outputPath, pageCount: catalog.getPageCount(), tocLinks: annotations.length, hasA4Pages: catalog.getPages().every((page) => Math.abs(page.getWidth() - pageWidth) < 1 && Math.abs(page.getHeight() - pageHeight) < 1) }));
