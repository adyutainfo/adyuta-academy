import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFDocument, PDFName, PDFNumber, PDFString } from 'pdf-lib';
import { chromium } from 'playwright';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const year = Number(process.argv[3] || 2027);
if (!Number.isInteger(year) || year < 2020 || year > 2100) {
  throw new Error(`Tahun katalog tidak valid: ${process.argv[3]}`);
}

const manifestPath = path.resolve(scriptDirectory, `../src/data/training-catalogs/${year}.json`);
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
const outputPath = process.argv[2] || `public/downloads/pelatihan/${year}/katalog-pelatihan-${year}.pdf`;
const baseUrl = process.env.PDF_BASE_URL || 'http://127.0.0.1:4321';
const publicDir = path.resolve(scriptDirectory, `../public/downloads/pelatihan/${year}`);
const tocPath = path.join(publicDir, manifest.toc);
const metadataPath = `/tmp/adyuta-training-catalog-toc-${year}.json`;
const pdfFiles = [manifest.cover, manifest.toc, ...manifest.programs.map(({ pdf }) => pdf)];

function validateManifest() {
  if (manifest.year !== year) throw new Error(`Tahun manifest (${manifest.year}) tidak sama dengan argumen (${year})`);
  if (!manifest.title || !manifest.cover || !manifest.toc || !Array.isArray(manifest.programs) || manifest.programs.length === 0) {
    throw new Error('Manifest wajib memiliki title, cover, toc, dan minimal satu program.');
  }
  const slugs = manifest.programs.map(({ slug }) => slug);
  const files = pdfFiles;
  if (slugs.some((slug) => typeof slug !== 'string' || !/^[a-z0-9-]+$/.test(slug))) {
    throw new Error('Manifest memuat slug kosong atau tidak valid.');
  }
  if (new Set(slugs).size !== slugs.length) throw new Error('Manifest memuat slug program duplikat.');
  if (new Set(files).size !== files.length) throw new Error('Manifest memuat nama PDF duplikat.');
  manifest.programs.forEach((program, index) => {
    if (program.order !== index + 1 || !program.title || !program.pdf || path.basename(program.pdf) !== program.pdf) {
      throw new Error(`Entri program ke-${index + 1} tidak valid atau urutannya tidak berurutan.`);
    }
  });
  for (const file of files) {
    if (typeof file !== 'string' || path.basename(file) !== file || !file.toLowerCase().endsWith('.pdf')) {
      throw new Error(`Nama file PDF tidak valid: ${file}`);
    }
  }
}

validateManifest();
for (const file of pdfFiles) {
  try {
    await fs.access(path.join(publicDir, file));
  } catch {
    throw new Error(`PDF sumber katalog tidak ditemukan: ${path.join(publicDir, file)}`);
  }
}

const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}), args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-zygote'] });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  const url = `${baseUrl}/cetak/katalog-pelatihan-${year}/daftar-isi/`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`Route daftar isi tidak dapat dibuka: ${url}`);
  await page.emulateMedia({ media: 'print' });
  const rows = await page.evaluate(() => [...document.querySelectorAll('[data-toc-row]')].map((element) => {
    const rect = element.getBoundingClientRect();
    return { number: element.getAttribute('data-toc-row'), x: rect.left, y: rect.top, width: rect.width, height: rect.height };
  }));
  if (rows.length !== manifest.programs.length) {
    throw new Error(`Jumlah baris daftar isi (${rows.length}) tidak sama dengan manifest (${manifest.programs.length}).`);
  }
  await page.pdf({ path: tocPath, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
  await fs.writeFile(metadataPath, JSON.stringify(rows));
} finally {
  await browser.close();
}

const catalog = await PDFDocument.create();
for (const file of pdfFiles) {
  const source = await PDFDocument.load(await fs.readFile(path.join(publicDir, file)));
  if (source.getPageCount() !== 1) throw new Error(`PDF sumber harus satu halaman: ${file} (terdeteksi ${source.getPageCount()})`);
  const [sourcePage] = source.getPages();
  if (Math.abs(sourcePage.getWidth() - 595.28) >= 1 || Math.abs(sourcePage.getHeight() - 841.89) >= 1) {
    throw new Error(`PDF sumber bukan A4 portrait: ${file}`);
  }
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
  if (!targetPage) throw new Error(`Tujuan tautan daftar isi tidak ditemukan untuk nomor ${row.number}`);
  const x = row.x * pageWidth / cssWidth;
  const yTop = row.y * pageHeight / cssHeight;
  const width = row.width * pageWidth / cssWidth;
  const height = row.height * pageHeight / cssHeight;
  const destination = catalog.context.obj([targetPage.ref, PDFName.of('XYZ'), PDFNumber.of(0), PDFNumber.of(pageHeight), PDFNumber.of(0)]);
  return catalog.context.obj({ Type: PDFName.of('Annot'), Subtype: PDFName.of('Link'), Rect: [PDFNumber.of(x), PDFNumber.of(pageHeight - yTop - height), PDFNumber.of(x + width), PDFNumber.of(pageHeight - yTop)], Border: [0, 0, 0], Dest: destination, Contents: PDFString.of(`Buka pelatihan ${row.number}`) });
});
tocPage.node.set(PDFName.of('Annots'), catalog.context.obj(annotations));
await fs.mkdir(path.dirname(path.resolve(outputPath)), { recursive: true });
await fs.writeFile(outputPath, await catalog.save());

const hasA4Pages = catalog.getPages().every((page) => Math.abs(page.getWidth() - pageWidth) < 1 && Math.abs(page.getHeight() - pageHeight) < 1);
const expectedPageCount = manifest.programs.length + 2;
if (catalog.getPageCount() !== expectedPageCount || annotations.length !== manifest.programs.length || !hasA4Pages) {
  throw new Error(`Validasi output gagal: pages=${catalog.getPageCount()}/${expectedPageCount}, links=${annotations.length}/${manifest.programs.length}, A4=${hasA4Pages}`);
}
console.log(JSON.stringify({ year, outputPath, pageCount: catalog.getPageCount(), expectedPageCount, tocLinks: annotations.length, hasA4Pages }));
