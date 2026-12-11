import fs from 'node:fs';
import path from 'node:path';

const sourceDir = path.resolve('../adyutainfo/src/content/schedule-items');
const targetDir = path.resolve('src/content/schedules');
const publicationDate = '2026-12-11T00:00:00Z';
const venueAddress = 'Griya Sambirata Permai 2 No. 3, Cibeber, Cilegon, Banten 42423';

const trainingSlugs = new Map([
  [24, 'calon-ahli-k3-listrik'], [25, 'calon-ahli-k3-umum'],
  [26, 'operator-boiler-kelas-i'], [27, 'operator-boiler-kelas-ii'],
  [28, 'operator-penggerak-mula-i'], [29, 'operator-penggerak-mula-ii'],
  [30, 'operator-ptp-i'], [31, 'operator-ptp-ii'],
  [32, 'petugas-damkar-kelas-a'], [33, 'petugas-damkar-kelas-b'],
  [34, 'petugas-damkar-kelas-c'], [35, 'petugas-damkar-kelas-d'],
  [36, 'petugas-k3-penyelamat-ruang-terbatas'], [37, 'supervisi-perancah'],
  [38, 'teknisi-k3-deteksi-gas-ruang-terbatas'], [39, 'teknisi-k3-listrik'],
  [40, 'teknisi-k3-ruang-terbatas-cse'], [41, 'teknisi-perancah'],
  [42, 'tkbt-i'], [43, 'tkbt-ii'], [44, 'tkpk-i'], [45, 'tkpk-ii'],
  [46, 'operator-forklift-kelas-ii'], [47, 'operator-alat-berat'],
  [48, 'juru-ikat-rigger'], [49, 'operator-crane-kelas-iii'],
  [50, 'operator-crane-kelas-ii'], [51, 'operator-crane-kelas-i'],
]);

function parseFrontmatter(source) {
  const body = source.match(/^---\n([\s\S]*?)\n---/)?.[1];
  if (!body) throw new Error('Frontmatter tidak ditemukan.');
  const data = {};
  for (const line of body.split('\n')) {
    const match = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/);
    if (!match) continue;
    const [, key, raw] = match;
    data[key] = raw.replace(/^"|"$/g, '');
  }
  return data;
}

function yamlString(value) {
  return JSON.stringify(String(value ?? ''));
}

fs.mkdirSync(targetDir, { recursive: true });
const sourceFiles = fs.readdirSync(sourceDir).filter((name) => name.endsWith('.md')).sort();
const seen = new Set();

for (const filename of sourceFiles) {
  const source = parseFrontmatter(fs.readFileSync(path.join(sourceDir, filename), 'utf8'));
  const sourceId = Number(source.id);
  const trainingSlug = trainingSlugs.get(Number(source.trainingId));
  if (!trainingSlug) throw new Error(`Training sumber ${source.trainingId} belum dipetakan (${filename}).`);
  if (seen.has(sourceId)) throw new Error(`ID schedule duplikat: ${sourceId}`);
  seen.add(sourceId);

  const slug = `${source.scheduleSlug}-${source.startDate}`;
  const output = [
    '---',
    'type: "schedule"',
    `id: ${sourceId}`,
    `ulid: ${yamlString(source.ulid)}`,
    `scheduleId: ${yamlString(`adyuta-${sourceId}`)}`,
    `scheduleSlug: ${yamlString(source.scheduleSlug)}`,
    'publisherId: "adyuta-academy"',
    `trainingSlug: ${yamlString(trainingSlug)}`,
    `batchNo: ${yamlString(sourceId)}`,
    `slug: ${yamlString(slug)}`,
    `title: ${yamlString(source.title)}`,
    `description: ${yamlString(`Jadwal ${source.program} pada ${source.dateLabel}.`)}`,
    `startDate: ${yamlString(`${source.startDate}T00:00:00+07:00`)}`,
    `endDate: ${yamlString(`${source.endDate}T23:59:59+07:00`)}`,
    `dateLabel: ${yamlString(source.dateLabel)}`,
    'timezone: "Asia/Jakarta"',
    `pubDate: ${yamlString(publicationDate)}`,
    `updatedDate: ${yamlString(publicationDate)}`,
    'draft: false',
    'status: "scheduled"',
    `source: ${yamlString(source.source)}`,
    `month: ${yamlString(source.month)}`,
    `program: ${yamlString(source.program)}`,
    `days: ${yamlString(source.days)}`,
    `duration: ${yamlString(source.duration)}`,
    `field: ${yamlString(source.field)}`,
    `jp: ${yamlString(source.jp)}`,
    `note: ${yamlString(source.note)}`,
    'venue:',
    '  name: "Adyuta Academy"',
    `  address: ${yamlString(venueAddress)}`,
    '---',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(targetDir, `${sourceId}-${source.startDate}-${trainingSlug}.md`), output);
}

console.log(`Imported ${sourceFiles.length} schedules from ../adyutainfo.`);
