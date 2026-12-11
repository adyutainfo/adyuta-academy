const requiredTrainingBlockTypes = [
  'training-detail-intro',
  'training-summary',
  'training-content-section',
  'training-faq',
  'training-schedule-list',
  'training-cta',
] as const;

type TrainingBlock = Record<string, unknown>;
type TrainingMaster = {
  trainingSlug: string;
  blocks?: TrainingBlock[];
};

export function collectTrainingBlockIssues(trainings: TrainingMaster[]): string[] {
  const issues: string[] = [];
  for (const training of trainings) {
    const blocks = training.blocks ?? [];
    const present = new Set<string>();
    for (const [index, block] of blocks.entries()) {
      const type = typeof block.type === 'string' ? block.type : '';
      if (!type) {
        issues.push(`Training ${training.trainingSlug}: block ke-${index + 1} tidak memiliki type.`);
        continue;
      }
      present.add(type);
      if (!requiredTrainingBlockTypes.includes(type as (typeof requiredTrainingBlockTypes)[number])) {
        issues.push(`Training ${training.trainingSlug}: block type "${type}" belum didukung renderer.`);
      }
    }

    for (const required of requiredTrainingBlockTypes) {
      if (!present.has(required)) {
        issues.push(`Training ${training.trainingSlug}: block wajib "${required}" belum tersedia.`);
      }
    }
  }
  return issues;
}

export function assertTrainingBlockContract(trainings: TrainingMaster[]): void {
  const issues = collectTrainingBlockIssues(trainings);
  if (issues.length > 0) {
    throw new Error(`Kontrak block training gagal (${issues.length} masalah):\n- ${issues.join('\n- ')}`);
  }
}
