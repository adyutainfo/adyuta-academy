const trainingBlockVariants = {
  'training-detail-intro': ['notice'],
  'training-summary': ['cards'],
  'training-content-section': ['default', 'cards', 'numbered', 'two-column', 'risk-grid', 'learning-path', 'compact-list'],
  'training-faq': ['accordion'],
  'training-schedule-list': ['cards'],
  'training-cta': ['banner'],
} as const;

const trainingBlockComponents = {
  'training-detail-intro': ['ocla-notice-panel'],
  'training-summary': ['ocla-metric-grid'],
  'training-content-section': ['ocla-editorial-list', 'cerry-card-grid', 'ocla-numbered-list', 'cerry-risk-grid', 'cerry-audience-grid', 'ocla-requirements-checklist', 'cerry-legal-references', 'cerry-program-outcomes', 'ocla-program-brief', 'ocla-objective-path', 'editorial-list', 'feature-grid', 'numbered-list', 'two-column', 'risk-grid', 'learning-path', 'compact-list', 'objective-path'],
  'training-faq': ['cerry-accordion'],
  'training-schedule-list': ['ocla-schedule-grid'],
  'training-cta': ['cerry-contact-banner'],
} as const;

const requiredTrainingBlockTypes = Object.keys(trainingBlockVariants) as Array<keyof typeof trainingBlockVariants>;
type TrainingBlock = Record<string, unknown>;
type TrainingMaster = { trainingSlug: string; title?: string; description?: string; blocks?: TrainingBlock[] };
const sectionIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function trainingDisplayTitle(title: unknown): string {
  if (typeof title !== 'string') return '';
  const trimmed = title.trim();
  return /^pelatihan(?:\s|$)/i.test(trimmed) ? trimmed : `Pelatihan ${trimmed}`;
}

export function isValidTrainingDefinition(title: unknown, description: unknown): boolean {
  if (typeof title !== 'string' || title.trim().length === 0 || typeof description !== 'string') return false;
  const displayTitle = trainingDisplayTitle(title);
  const legacyTitle = title.trim();
  return description.startsWith(`${displayTitle} adalah `) || description.startsWith(`${legacyTitle} adalah `);
}

export function isValidTrainingSectionId(value: unknown): value is string {
  return typeof value === 'string' && sectionIdPattern.test(value);
}

export function isValidTrainingBlockVariant(type: string, variant: unknown): boolean {
  if (!(type in trainingBlockVariants) || typeof variant !== 'string') return false;
  return (trainingBlockVariants as Record<string, readonly string[]>)[type].includes(variant);
}

export function isValidTrainingBlockComponent(type: string, component: unknown): boolean {
  if (!(type in trainingBlockComponents) || typeof component !== 'string') return false;
  return (trainingBlockComponents as Record<string, readonly string[]>)[type].includes(component);
}

function effectiveHeading(block: TrainingBlock, type: string): string {
  return type === 'training-detail-intro'
    ? (typeof block.noticeTitle === 'string' ? block.noticeTitle.trim() : '')
    : (typeof block.title === 'string' ? block.title.trim() : '');
}

export function collectTrainingBlockIssues(trainings: TrainingMaster[]): string[] {
  const issues: string[] = [];
  for (const training of trainings) {
    if (!isValidTrainingDefinition(training.title, training.description)) {
      issues.push(`Training ${training.trainingSlug}: description wajib diawali dengan "${trainingDisplayTitle(training.title)} adalah ...".`);
    }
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

      if (block.component !== undefined && !isValidTrainingBlockComponent(type, block.component)) {
        issues.push(`Training ${training.trainingSlug}: component "${String(block.component ?? '')}" tidak valid untuk block "${type}". Pilihan: ${trainingBlockComponents[type as keyof typeof trainingBlockComponents].join(', ')}.`);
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
  if (issues.length > 0) throw new Error(`Kontrak block training gagal (${issues.length} masalah):\n- ${issues.join('\n- ')}`);
}
