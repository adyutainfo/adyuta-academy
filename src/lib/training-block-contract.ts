const trainingBlockVariants = {
  'training-detail-intro': ['notice'],
  'training-summary': ['cards'],
  'training-content-section': ['default', 'cards', 'numbered', 'two-column'],
  'training-faq': ['accordion'],
  'training-schedule-list': ['cards'],
  'training-cta': ['banner'],
} as const;

const requiredTrainingBlockTypes = Object.keys(trainingBlockVariants) as Array<keyof typeof trainingBlockVariants>;
type TrainingBlock = Record<string, unknown>;
type TrainingMaster = { trainingSlug: string; blocks?: TrainingBlock[] };
const sectionIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidTrainingSectionId(value: unknown): value is string {
  return typeof value === 'string' && sectionIdPattern.test(value);
}

export function isValidTrainingBlockVariant(type: string, variant: unknown): boolean {
  if (!(type in trainingBlockVariants) || typeof variant !== 'string') return false;
  return (trainingBlockVariants as Record<string, readonly string[]>)[type].includes(variant);
}

function effectiveHeading(block: TrainingBlock, type: string): string {
  return type === 'training-detail-intro'
    ? (typeof block.noticeTitle === 'string' ? block.noticeTitle.trim() : '')
    : (typeof block.title === 'string' ? block.title.trim() : '');
}

export function collectTrainingBlockIssues(trainings: TrainingMaster[]): string[] {
  const issues: string[] = [];
  for (const training of trainings) {
    const blocks = training.blocks ?? [];
    const present = new Set<string>();
    const seenIds = new Set<string>();

    for (const [index, block] of blocks.entries()) {
      const type = typeof block.type === 'string' ? block.type : '';
      if (!type) {
        issues.push(`Training ${training.trainingSlug}: block ke-${index + 1} tidak memiliki type.`);
        continue;
      }
      present.add(type);
      if (!requiredTrainingBlockTypes.includes(type as keyof typeof trainingBlockVariants)) {
        issues.push(`Training ${training.trainingSlug}: block type "${type}" belum didukung renderer.`);
        continue;
      }

      if (!isValidTrainingSectionId(block.id)) {
        issues.push(`Training ${training.trainingSlug}: block ke-${index + 1} (type "${type}") wajib memiliki id string non-kosong berformat kebab-case.`);
      } else if (seenIds.has(block.id)) {
        issues.push(`Training ${training.trainingSlug}: ID block "${block.id}" digunakan lebih dari sekali.`);
      } else {
        seenIds.add(block.id);
      }

      if (!effectiveHeading(block, type)) {
        const field = type === 'training-detail-intro' ? 'noticeTitle' : 'title';
        issues.push(`Training ${training.trainingSlug}: block ke-${index + 1} (type "${type}") wajib memiliki ${field} untuk H2.`);
      }

      if (!isValidTrainingBlockVariant(type, block.variant)) {
        issues.push(`Training ${training.trainingSlug}: variant "${String(block.variant ?? '')}" tidak valid untuk block "${type}". Pilihan: ${trainingBlockVariants[type as keyof typeof trainingBlockVariants].join(', ')}.`);
      }
    }

    for (const required of requiredTrainingBlockTypes) {
      if (!present.has(required)) issues.push(`Training ${training.trainingSlug}: block wajib "${required}" belum tersedia.`);
    }
  }
  return issues;
}

export function assertTrainingBlockContract(trainings: TrainingMaster[]): void {
  const issues = collectTrainingBlockIssues(trainings);
  if (issues.length > 0) throw new Error(`Kontrak block training gagal (${issues.length} masalah):\\n- ${issues.join('\\n- ')}`);
}
