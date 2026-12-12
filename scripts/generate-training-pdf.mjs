import fs from 'node:fs/promises';
import { chromium } from 'playwright';

const [, , slug = 'calon-ahli-k3-listrik', outputPath = `public/downloads/pelatihan/2027/pelatihan-${slug}.pdf`] = process.argv;
const baseUrl = process.env.PDF_BASE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}),
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-crash-reporter', '--disable-breakpad', '--no-zygote', '--host-resolver-rules=MAP adyuta-academy.lan 127.0.0.1'],
});

try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  const url = `${baseUrl}/cetak/pelatihan/${slug}/`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  if (!response || !response.ok()) throw new Error(`Route cetak tidak dapat dibuka: ${url}`);
  await page.emulateMedia({ media: 'print' });
  await fs.mkdir(new URL('.', `file://${process.cwd()}/${outputPath}`).pathname, { recursive: true });
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });
  const pdf = await fs.readFile(outputPath);
  const pdfText = pdf.toString('latin1');
  const pageCount = (pdfText.match(/\/Type\s*\/Page\b/g) || []).length;
  const mediaBox = pdfText.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
  const hasA4MediaBox = Boolean(mediaBox && Math.abs(Number(mediaBox[1]) - 595.28) < 1 && Math.abs(Number(mediaBox[2]) - 841.89) < 1);
  if (pageCount !== 1) throw new Error(`PDF harus satu halaman, terdeteksi ${pageCount}`);
  if (!hasA4MediaBox) throw new Error('PDF tidak menampilkan MediaBox A4 yang diharapkan');
  console.log(JSON.stringify({ slug, url, outputPath, bytes: pdf.length, pageCount, mediaBox: mediaBox?.slice(1), hasA4MediaBox }));
} finally {
  await browser.close();
}
