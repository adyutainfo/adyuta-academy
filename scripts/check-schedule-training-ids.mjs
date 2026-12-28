import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const trainingDir = join(root, 'src/content/trainings');
const scheduleDir = join(root, 'src/content/schedules');

function readFrontmatter(filePath) {
  const content = readFileSync(filePath, 'utf8');
  const match = /^---\\r?\\n([\\s\\S]*?)\\r?\\n---(?:\\r?\\n|$)/.exec(content);
  if (!match) throw new Error(`Frontmatter tidak ditemukan: ${filePath}`);
  return match[1];
}

function scalar(frontmatter, key, filePath) {
  const matches = [...frontmatter.matchAll(new RegExp(`^${key}:\\s*(.*?)\\s*$`, 'gm'))];
  if (matches.length !== 1) {
    throw new Error(`Field ${key} harus muncul tepat satu kali: ${filePath}`);
  }
  return matches[0][1].replace(/^["']|["']$/g, '').trim();
}

const trainingBySlug = new Map();
for (const name of readdirSync(trainingDir).filter((item) => item.endsWith('.md')).sort()) {
  const filePath = join(trainingDir, name);
  const frontmatter = readFrontmatter(filePath);
  const trainingSlug = scalar(frontmatter, 'trainingSlug', filePath);
  const idText = scalar(frontmatter, 'id', filePath);
  if (!/^\\d+$/.test(idText)) throw new Error(`id training bukan bilangan bulat positif: ${filePath}`);
  if (trainingBySlug.has(trainingSlug)) throw new Error(`trainingSlug duplikat: ${trainingSlug}`);
  trainingBySlug.set(trainingSlug, Number(idText));
}

const errors = [];
const scheduleFiles = readdirSync(scheduleDir).filter((item) => item.endsWith('.md')).sort();
for (const name of scheduleFiles) {
  const filePath = join(scheduleDir, name);
  try {
    const frontmatter = readFrontmatter(filePath);
    const trainingSlug = scalar(frontmatter, 'trainingSlug', filePath);
    const trainingIdText = scalar(frontmatter, 'trainingId', filePath);
    const trainingId = Number(trainingIdText);
    const expectedTrainingId = trainingBySlug.get(trainingSlug);

    if (!/^\\d+$/.test(trainingIdText) || !Number.isSafeInteger(trainingId) || trainingId <= 0) {
      throw new Error(`trainingId tidak valid: ${trainingIdText}`);
    }
    if (!expectedTrainingId) {
      throw new Error(`trainingSlug tidak memiliki pasangan di collection trainings: ${trainingSlug}`);
    }
    if (trainingId !== expectedTrainingId) {
      throw new Error(`schedule.trainingId (${trainingId}) tidak sama dengan training.id (${expectedTrainingId}) untuk ${trainingSlug}`);
    }
  } catch (error) {
    errors.push(`${name}: ${error.message}`);
  }
}

if (errors.length) {
  throw new Error(`Validasi relasi trainingId gagal pada ${errors.length} dari ${scheduleFiles.length} jadwal:\\n${errors.join('\\n')}`);
}
console.log(`Relasi schedule.trainingId === training.id valid untuk seluruh ${scheduleFiles.length} jadwal.`);
