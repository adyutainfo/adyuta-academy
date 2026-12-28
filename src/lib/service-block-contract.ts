export const SERVICE_BLOCK_TYPES = [
  'article-intro',
  'base-article-definition',
  'article-facts',
  'article-checklist',
  'article-process',
  'article-notice',
  'article-faq',
  'article-quote',
] as const;

const validTypes = new Set<string>(SERVICE_BLOCK_TYPES);
type UnknownBlock = Record<string, unknown>;
type ServiceRecord = { id: number; slug: string; title: string; blocks?: UnknownBlock[] };

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function hasText(block: UnknownBlock, fields: string[]): boolean {
  return fields.some((field) => isText(block[field]));
}

function validateItems(
  value: unknown,
  where: string,
  issues: string[],
  primary: string[],
  secondary: string[],
): void {
  if (!Array.isArray(value) || value.length === 0) {
    issues.push(`${where}: items wajib berupa array yang tidak kosong.`);
    return;
  }

  value.forEach((item, index) => {
    const itemWhere = `${where}, item ke-${index + 1}`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      issues.push(`${itemWhere}: item harus berupa object.`);
      return;
    }
    const record = item as UnknownBlock;
    if (!hasText(record, primary)) issues.push(`${itemWhere}: ${primary.join('/')} wajib diisi.`);
    if (!hasText(record, secondary)) issues.push(`${itemWhere}: ${secondary.join('/')} wajib diisi.`);
  });
}

function validateBlock(type: string, block: UnknownBlock, where: string, issues: string[]): void {
  if (type !== 'article-quote' && !isText(block.title)) issues.push(`${where}: title wajib diisi.`);

  if (type === 'article-intro') {
    if (!Array.isArray(block.paragraphs) || block.paragraphs.length === 0 || !block.paragraphs.every(isText)) {
      issues.push(`${where}: paragraphs wajib berupa array teks yang tidak kosong.`);
    }
  } else if (type === 'base-article-definition') {
    if (!hasText(block, ['description', 'text'])) issues.push(`${where}: description atau text wajib diisi.`);
    if (block.paragraphs !== undefined && (!Array.isArray(block.paragraphs) || !block.paragraphs.every(isText))) {
      issues.push(`${where}: paragraphs harus berupa array teks yang valid.`);
    }
  } else if (type === 'article-facts') {
    validateItems(block.items, where, issues, ['label', 'title'], ['value', 'description']);
  } else if (type === 'article-checklist' || type === 'article-process') {
    validateItems(block.items, where, issues, ['title'], ['description']);
    if (type === 'article-process' && block.image !== undefined) {
      const image = block.image;
      if (!image || typeof image !== 'object' || Array.isArray(image) ||
          !isText((image as UnknownBlock).src) || !isText((image as UnknownBlock).alt) ||
          !Number.isInteger((image as UnknownBlock).width) || Number((image as UnknownBlock).width) <= 0 ||
          !Number.isInteger((image as UnknownBlock).height) || Number((image as UnknownBlock).height) <= 0) {
        issues.push(`${where}: image wajib memiliki src, alt, width, dan height yang valid.`);
      }
    }
  } else if (type === 'article-faq') {
    validateItems(block.items, where, issues, ['question', 'title'], ['answer', 'description']);
  } else if (type === 'article-notice' && !hasText(block, ['text', 'description'])) {
    issues.push(`${where}: text atau description wajib diisi.`);
  } else if (type === 'article-quote' && !hasText(block, ['quote', 'text'])) {
    issues.push(`${where}: quote atau text wajib diisi.`);
  }
}

export function collectServiceBlockIssues(services: ServiceRecord[]): string[] {
  const issues: string[] = [];
  for (const service of services) {
    const seenIds = new Set<string>();
    const seenTypes = new Set<string>();
    for (const [index, block] of (service.blocks ?? []).entries()) {
      const where = `Layanan ${service.slug} (id ${service.id}) block ke-${index + 1}`;
      const type = typeof block.type === 'string' ? block.type : '';
      if (!type) {
        issues.push(`${where}: type wajib diisi.`);
        continue;
      }
      if (!validTypes.has(type)) {
        issues.push(`${where}: type "${type}" tidak dikenal oleh service-block-contract.`);
        continue;
      }
      if (!isText(block.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(block.id)) {
        issues.push(`${where}: id wajib berupa slug unik.`);
      } else if (seenIds.has(block.id)) {
        issues.push(`${where}: id "${block.id}" berulang.`);
      } else {
        seenIds.add(block.id);
      }
      if (seenTypes.has(type)) issues.push(`${where}: type "${type}" dipanggil berulang.`);
      seenTypes.add(type);
      validateBlock(type, block, where, issues);
    }
  }
  return issues;
}

export function assertServiceBlockContract(services: ServiceRecord[]): void {
  const issues = collectServiceBlockIssues(services);
  if (issues.length > 0) {
    throw new Error(`Kontrak block layanan gagal (${issues.length} masalah):\n- ${issues.join('\n- ')}`);
  }
}
