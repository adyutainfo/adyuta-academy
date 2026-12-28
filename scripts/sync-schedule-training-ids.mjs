import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const trainingDir = join(root, 'src/content/trainings');
const scheduleDir = join(root, 'src/content/schedules');

function readFrontmatter(filePath) {
  const content = readFileSync(filePath, 'utf8');
  const match = /^---\\r?\\n([\\s\\S]*?)\\r?\\n---(?:\\r?\\n|$)/.exec(content);
  if (!match) throw new Error(`Frontmatter tidak ditemukan: ${filePath}`);
  return { content, frontmatter: match[1], fullMatch: match[0] };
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
  const { frontmatter } = readFrontmatter(filePath);
  const trainingSlug = scalar(frontmatter, 'trainingSlug', filePath);
  const idText = scalar(frontmatter, 'id', filePath);
  if (!/^\\d+$/.test(idText)) throw new Error(`id training bukan bilangan bulat positif: ${filePath}`);
  if (trainingBySlug.has(trainingSlug)) throw new Error(`trainingSlug duplikat: ${trainingSlug}`);
  trainingBySlug.set(trainingSlug, Number(idText));
}

let changed = 0;
const errors = [];
for (const name of readdirSync(scheduleDir).filter((item) => item.endsWith('.md')).sort()) {
  const filePath = join(scheduleDir, name);
  try {
    const { content, frontmatter, fullMatch } = readFrontmatter(filePath);
    const trainingSlug = scalar(frontmatter, 'trainingSlug', filePath);
    const trainingId = trainingBySlug.get(trainingSlug);
    if (!trainingId) throw new Error(`trainingSlug tidak memiliki pasangan di collection trainings: ${trainingSlug}`);

    const existing = [...frontmatter.matchAll(/^trainingId:\\s*(.*?)\\s*$/gm)];
    if (existing.length > 1) throw new Error('Field trainingId muncul lebih dari satu kali');
    const nextFrontmatter = existing.length === 1
      ? frontmatter.replace(/^trainingId:\\s*.*?\\s*$/m, `trainingId: ${trainingId}`)
      : frontmatter.replace(/^(trainingSlug:\\s*.*)$/m, `$1\\ntrainingId: ${trainingId}`);

    if (nextFrontmatter !== frontmatter) {
      writeFileSync(filePath, content.replace(fullMatch, fullMatch.replace(frontmatter, nextFrontmatter)));
      changed += 1;
    }
  } catch (error) {
    errors.push(`${name}: ${error.message}`);
  }
}

if (errors.length) {
  throw new Error(`Sinkronisasi trainingId gagal pada ${errors.length} jadwal:\\n${errors.join('\\n')}`);
}
console.log(`Relasi trainingId valid: ${readdirSync(scheduleDir).filter((item) => item.endsWith('.md')).length} jadwal; ${changed} frontmatter diperbaiki.`);
