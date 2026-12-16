export const ARTICLE_BLOCK_TYPES = [
  'article-content-section',
  'article-definition-section',
  'article-facts-section',
  'article-process-section',
  'article-requirements-section',
  'article-risk-section',
  'article-faq-section',
  'article-intro',
  'alt-article-intro',
  'base-article-definition',
  'alt-article-definition',
  'cerry-article-definition',
  'gum-article-definition',
  'alfa-article-definition',
  'mint-article-definition',
  'slate-article-definition',
  'void-article-definition',
  'nova-article-definition',
  'luma-article-definition',
  'piko-article-definition',
  'tera-article-definition',
  'orix-article-definition',
  'vera-article-definition',
  'article-facts',
  'alt-article-facts',
  'cerry-article-facts',
  'gum-article-facts',
  'alfa-article-facts',
  'mint-article-facts',
  'nova-article-facts',
  'luma-article-facts',
  'piko-article-facts',
  'article-section',
  'alt-article-section',
  'cerry-article-section',
  'gum-article-section',
  'alfa-article-section',
  'mint-article-section',
  'nova-article-section',
  'luma-article-section',
  'piko-article-section',
  'article-table',
  'alt-article-table',
  'article-timeline',
  'alt-article-timeline',
  'article-process',
  'alt-article-process',
  'article-checklist',
  'alt-article-checklist',
  'article-risk',
  'alt-article-risk',
  'article-notice',
  'alt-article-notice',
  'article-faq',
  'alt-article-faq',
  'article-quote',
  'alt-article-quote',
  'article-related-training',
  'alt-article-related-training',
  'article-glossary',
  'alt-article-glossary',
  'article-training-cta',
  'alt-article-training-cta',
] as const;

export const ARTICLE_ELEMENT_TYPES = [
  'table', 'checklist', 'quote', 'notice', 'timeline', 'process', 'risk', 'faq', 'glossary', 'facts',
] as const;

const validElementTypes = new Set<string>(ARTICLE_ELEMENT_TYPES);

export type ArticleBlockType = (typeof ARTICLE_BLOCK_TYPES)[number];

const validTypes = new Set<string>(ARTICLE_BLOCK_TYPES);

// Types that intentionally share the same visual component.
const COMPONENT_GROUP: Record<string, string> = {
  'article-section': 'facts',
  'alt-article-section': 'alt-facts',
  'cerry-article-section': 'cerry-facts',
  'gum-article-section': 'gum-facts',
  'alfa-article-section': 'alfa-facts',
  'mint-article-section': 'mint-facts',
  'nova-article-section': 'nova-facts',
  'luma-article-section': 'luma-facts',
  'piko-article-section': 'piko-facts',
  'article-facts': 'facts',
  'alt-article-facts': 'alt-facts',
  'cerry-article-facts': 'cerry-facts',
  'gum-article-facts': 'gum-facts',
  'alfa-article-facts': 'alfa-facts',
  'mint-article-facts': 'mint-facts',
  'nova-article-facts': 'nova-facts',
  'luma-article-facts': 'luma-facts',
  'piko-article-facts': 'piko-facts',
};

function componentGroup(type: string): string {
  return COMPONENT_GROUP[type] ?? type;
}

type ArticleRecord = {
  id: number;
  slug: string;
  title: string;
  definedTerm?: { name?: unknown; description?: unknown };
  blocks?: Record<string, unknown>[];
};

type UnknownBlock = Record<string, unknown>;

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function hasAnyText(block: UnknownBlock, keys: string[]): boolean {
  return keys.some((key) => isText(block[key]));
}

function validateItems(
  items: unknown,
  where: string,
  issues: string[],
  fields: { primary: string[]; secondary: string[] },
): void {
  if (!Array.isArray(items) || items.length === 0) {
    issues.push(`${where}: items wajib berupa array yang tidak kosong.`);
    return;
  }

  items.forEach((item, itemIndex) => {
    const itemWhere = `${where}, item ke-${itemIndex + 1}`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      issues.push(`${itemWhere}: item harus berupa object.`);
      return;
    }
    const record = item as UnknownBlock;
    if (!hasAnyText(record, fields.primary)) {
      issues.push(`${itemWhere}: salah satu field ${fields.primary.join('/')} wajib diisi.`);
    }
    if (!hasAnyText(record, fields.secondary)) {
      issues.push(`${itemWhere}: salah satu field ${fields.secondary.join('/')} wajib diisi.`);
    }
  });
}

function validateNestedElements(elements: unknown, where: string, issues: string[]): void {
  if (elements === undefined) return;
  if (!Array.isArray(elements) || elements.length === 0) {
    issues.push(`${where}: elements harus berupa array yang tidak kosong jika dicantumkan.`);
    return;
  }
  elements.forEach((element, index) => {
    const elementWhere = `${where}, element ke-${index + 1}`;
    if (!element || typeof element !== 'object' || Array.isArray(element)) {
      issues.push(`${elementWhere}: element harus berupa object.`);
      return;
    }
    const record = element as UnknownBlock;
    const elementType = typeof record.type === 'string' ? record.type : '';
    if (!validElementTypes.has(elementType)) {
      issues.push(`${elementWhere}: type "${elementType}" tidak dikenal sebagai article element.`);
      return;
    }
    if (record.id !== undefined && (!isText(record.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id))) {
      issues.push(`${elementWhere}: id harus berupa slug unik dengan huruf kecil, angka, dan tanda hubung.`);
    }
    if (elementType === 'table') {
      const table = record.table;
      if (!table || typeof table !== 'object' || Array.isArray(table)) {
        issues.push(`${elementWhere}: table wajib berupa object.`);
      } else {
        const { columns, rows } = table as { columns?: unknown; rows?: unknown };
        if (!Array.isArray(columns) || columns.length < 2 || !columns.every(isText)) {
          issues.push(`${elementWhere}: table.columns wajib berisi minimal dua kolom teks.`);
        }
        if (!Array.isArray(rows) || rows.length === 0) {
          issues.push(`${elementWhere}: table.rows wajib berisi minimal satu baris.`);
        } else if (Array.isArray(columns)) {
          rows.forEach((row, rowIndex) => {
            if (!Array.isArray(row) || row.length !== columns.length || !row.every(isText)) {
              issues.push(`${elementWhere}: table.rows[${rowIndex}] harus memiliki jumlah sel sesuai kolom dan seluruh sel terisi.`);
            }
          });
        }
      }
      return;
    }
    if (elementType === 'quote' && !hasAnyText(record, ['quote', 'text'])) {
      issues.push(`${elementWhere}: quote wajib memiliki quote atau text.`);
      return;
    }
    if (elementType === 'notice' && !hasAnyText(record, ['text', 'description'])) {
      issues.push(`${elementWhere}: notice wajib memiliki text atau description.`);
      return;
    }
    if (elementType === 'checklist' || elementType === 'timeline' || elementType === 'process' || elementType === 'risk') {
      validateItems(record.items, elementWhere, issues, { primary: ['title'], secondary: ['description'] });
      return;
    }
    if (elementType === 'faq') {
      validateItems(record.items, elementWhere, issues, { primary: ['question', 'title'], secondary: ['answer', 'description'] });
      return;
    }
    if (elementType === 'glossary') {
      validateItems(record.items, elementWhere, issues, { primary: ['term', 'title'], secondary: ['definition', 'description'] });
      return;
    }
    if (elementType === 'facts') {
      validateItems(record.items, elementWhere, issues, { primary: ['label', 'title'], secondary: ['value', 'description'] });
    }
  });
}

function validateNestedElementIds(
  block: UnknownBlock,
  where: string,
  seenIds: Map<string, number>,
  blockIndex: number,
  issues: string[],
): void {
  const groups: Array<{ elements: unknown; label: string }> = [
    { elements: block.elements, label: 'elements' },
    ...((Array.isArray(block.subsections) ? block.subsections : []).map((subsection, index) => ({
      elements: subsection && typeof subsection === 'object' && !Array.isArray(subsection)
        ? (subsection as UnknownBlock).elements : undefined,
      label: `subsection ke-${index + 1}, elements`,
    }))),
  ];
  for (const group of groups) {
    if (!Array.isArray(group.elements)) continue;
    group.elements.forEach((element, elementIndex) => {
      if (!element || typeof element !== 'object' || Array.isArray(element)) return;
      const id = (element as UnknownBlock).id;
      if (!isText(id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return;
      const firstId = seenIds.get(id);
      const elementWhere = `${where}, ${group.label}, element ke-${elementIndex + 1}`;
      if (firstId !== undefined) {
        issues.push(`${elementWhere}: id "${id}" berulang (pertama di block/element ke-${firstId}).`);
      } else {
        seenIds.set(id, blockIndex);
      }
    });
  }
}

function validateBlockShape(type: string, block: UnknownBlock, where: string, issues: string[]): void {
  if (type === 'article-content-section') {
    if (!isText(block.title)) issues.push(`${where}: title wajib diisi sebagai H2 section.`);
    if (!Array.isArray(block.paragraphs) || block.paragraphs.length === 0 || !block.paragraphs.every(isText)) {
      issues.push(`${where}: paragraphs wajib berisi minimal satu paragraf setelah H2.`);
    }
    validateNestedElements(block.elements, `${where}, elements`, issues);
    if (block.subsections !== undefined) {
      if (!Array.isArray(block.subsections)) {
        issues.push(`${where}: subsections harus berupa array.`);
      } else {
        block.subsections.forEach((subsection, subsectionIndex) => {
          const subsectionWhere = `${where}, subsection ke-${subsectionIndex + 1}`;
          if (!subsection || typeof subsection !== 'object' || Array.isArray(subsection)) {
            issues.push(`${subsectionWhere}: subsection harus berupa object.`);
            return;
          }
          const record = subsection as UnknownBlock;
          if (!isText(record.title)) issues.push(`${subsectionWhere}: title wajib diisi sebagai H3.`);
          if (record.paragraphs !== undefined &&
            (!Array.isArray(record.paragraphs) || !record.paragraphs.every(isText))) {
            issues.push(`${subsectionWhere}: paragraphs harus berupa array teks yang valid.`);
          }
          const hasParagraphs = Array.isArray(record.paragraphs) && record.paragraphs.length > 0 && record.paragraphs.every(isText);
          const hasElements = Array.isArray(record.elements) && record.elements.length > 0;
          if (!hasParagraphs && !hasElements) issues.push(`${subsectionWhere}: subsection wajib memiliki paragraphs atau elements.`);
          validateNestedElements(record.elements, `${subsectionWhere}, elements`, issues);
        });
      }
    }
    return;
  }

  if (type === 'article-definition-section') {
    if (!isText(block.title)) issues.push(`${where}: title wajib diisi sebagai H2 section.`);
    if (!hasAnyText(block, ['description', 'text'])) issues.push(`${where}: definition section wajib memiliki description atau text.`);
    if (block.paragraphs !== undefined && (!Array.isArray(block.paragraphs) || !block.paragraphs.every(isText))) {
      issues.push(`${where}: paragraphs harus berupa array teks yang valid.`);
    }
    return;
  }

  const sectionItemRules: Record<string, { primary: string[]; secondary: string[] }> = {
    'article-facts-section': { primary: ['label', 'title'], secondary: ['value', 'description'] },
    'article-process-section': { primary: ['title'], secondary: ['description'] },
    'article-requirements-section': { primary: ['title'], secondary: ['description'] },
    'article-risk-section': { primary: ['title'], secondary: ['description'] },
    'article-faq-section': { primary: ['question', 'title'], secondary: ['answer', 'description'] },
  };
  if (sectionItemRules[type]) {
    if (!isText(block.title)) issues.push(`${where}: title wajib diisi sebagai H2 section.`);
    validateItems(block.items, where, issues, sectionItemRules[type]);
    return;
  }

  if (!isText(block.title)) {
    issues.push(`${where}: title wajib diisi.`);
  }

  if (type === 'article-intro' || type === 'alt-article-intro') {
    if (!Array.isArray(block.paragraphs) || block.paragraphs.length === 0 || !block.paragraphs.every(isText)) {
      issues.push(`${where}: paragraphs wajib berupa array teks yang tidak kosong.`);
    }
    return;
  }

  if (type.endsWith('-definition') || type === 'base-article-definition') {
    if (!hasAnyText(block, ['description', 'text'])) {
      issues.push(`${where}: definition wajib memiliki description atau text.`);
    }
    if (block.paragraphs !== undefined &&
      (!Array.isArray(block.paragraphs) || !block.paragraphs.every(isText))) {
      issues.push(`${where}: paragraphs harus berupa array teks yang valid.`);
    }
    return;
  }

  if (type.endsWith('-facts') || type.endsWith('-section')) {
    validateItems(block.items, where, issues, {
      primary: ['label', 'title'],
      secondary: ['value', 'description'],
    });
    return;
  }

  if (type.endsWith('-table')) {
    const table = block.table;
    if (!table || typeof table !== 'object' || Array.isArray(table)) {
      issues.push(`${where}: table wajib berupa object.`);
      return;
    }
    const { columns, rows } = table as { columns?: unknown; rows?: unknown };
    if (!Array.isArray(columns) || columns.length < 2 || !columns.every(isText)) {
      issues.push(`${where}: table.columns wajib berisi minimal dua kolom teks.`);
    }
    if (!Array.isArray(rows) || rows.length === 0) {
      issues.push(`${where}: table.rows wajib berisi minimal satu baris.`);
    } else if (Array.isArray(columns)) {
      rows.forEach((row, rowIndex) => {
        if (!Array.isArray(row) || row.length !== columns.length || !row.every(isText)) {
          issues.push(`${where}: table.rows[${rowIndex}] harus memiliki jumlah sel sesuai kolom dan seluruh sel terisi.`);
        }
      });
    }
    return;
  }

  if (type.endsWith('-timeline') || type.endsWith('-process') ||
      type.endsWith('-checklist') || type.endsWith('-risk')) {
    validateItems(block.items, where, issues, {
      primary: ['title'],
      secondary: ['description'],
    });
    return;
  }

  if (type.endsWith('-faq')) {
    validateItems(block.items, where, issues, {
      primary: ['question', 'title'],
      secondary: ['answer', 'description'],
    });
    return;
  }

  if (type.endsWith('-glossary')) {
    validateItems(block.items, where, issues, {
      primary: ['term', 'title'],
      secondary: ['definition', 'description'],
    });
    return;
  }

  if (type.endsWith('-notice') && !hasAnyText(block, ['text', 'description'])) {
    issues.push(`${where}: notice wajib memiliki text atau description.`);
    return;
  }

  if (type.endsWith('-quote') && !hasAnyText(block, ['quote', 'text'])) {
    issues.push(`${where}: quote wajib memiliki quote atau text.`);
  }
}


export function collectArticleBlockIssues(articles: ArticleRecord[]): string[] {
  const issues: string[] = [];
  for (const article of articles) {
    const blocks = article.blocks ?? [];
    if (!article.definedTerm || !isText(article.definedTerm.name) || !isText(article.definedTerm.description)) {
      issues.push(`Artikel ${article.slug} (id ${article.id}): definedTerm wajib memiliki tepat satu name dan description yang terisi.`);
    }
    if (blocks.length === 0 || (blocks[0]?.type !== 'article-intro' && blocks[0]?.type !== 'alt-article-intro')) {
      issues.push(`Artikel ${article.slug} (id ${article.id}): block pertama wajib berupa article-intro atau alt-article-intro sebagai paragraf pembuka.`);
    }
    const seenTypes = new Map<string, number>();
    const seenComponents = new Map<string, string>();
    const seenIds = new Map<string, number>();

    for (const [index, block] of blocks.entries()) {
      const type = typeof block.type === 'string' ? block.type : '';
      const where = `Artikel ${article.slug} (id ${article.id}) block ke-${index + 1}`;
      if (!type) {
        issues.push(`${where}: type wajib ada.`);
        continue;
      }
      if (!validTypes.has(type)) {
        issues.push(`${where}: type "${type}" tidak dikenal. Gunakan type yang terdaftar di article-block-contract.`);
        continue;
      }

      if (!isText(block.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(block.id)) {
        issues.push(`${where}: id wajib berupa slug unik dengan huruf kecil, angka, dan tanda hubung.`);
      } else {
        const firstId = seenIds.get(block.id);
        if (firstId !== undefined) {
          issues.push(`${where}: id "${block.id}" berulang (pertama di block ke-${firstId}).`);
        } else {
          seenIds.set(block.id, index + 1);
        }
      }

      validateBlockShape(type, block, where, issues);
      validateNestedElementIds(block, where, seenIds, index + 1, issues);

      const firstType = seenTypes.get(type);
      if (firstType !== undefined) {
        issues.push(`${where}: type "${type}" dipanggil berulang (pertama di block ke-${firstType}). Setiap block dalam satu artikel harus memakai type unik.`);
      } else {
        seenTypes.set(type, index + 1);
      }

      const group = componentGroup(type);
      const firstComponent = seenComponents.get(group);
      if (firstComponent !== undefined && firstComponent !== type) {
        issues.push(`${where}: komponen "${group}" dipakai berulang lewat type "${type}" (sudah dipakai oleh "${firstComponent}"). Gunakan variasi komponen yang berbeda.`);
      } else if (firstComponent === undefined) {
        seenComponents.set(group, type);
      }
    }
  }
  return issues;
}

export function assertArticleBlockContract(articles: ArticleRecord[]): void {
  const issues = collectArticleBlockIssues(articles);
  if (issues.length > 0) {
    throw new Error(`Kontrak block artikel gagal (${issues.length} masalah):\n- ${issues.join('\n- ')}`);
  }
}
