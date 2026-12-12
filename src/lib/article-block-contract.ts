export const ARTICLE_BLOCK_TYPES = [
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

type ArticleRecord = { id: number; slug: string; title: string; blocks?: Record<string, unknown>[] };

export function collectArticleBlockIssues(articles: ArticleRecord[]): string[] {
  const issues: string[] = [];
  for (const article of articles) {
    const blocks = article.blocks ?? [];
    const seenTypes = new Map<string, number>();
    const seenComponents = new Map<string, string>();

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
