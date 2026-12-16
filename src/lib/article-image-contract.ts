type ArticleImage = { src?: unknown; alt?: unknown };
type ArticleWithImages = { slug: string; title: string; images?: ArticleImage[] };

function normalizedWords(value: string): string[] {
  return value.toLocaleLowerCase('id-ID').replace(/[^a-z0-9]+/gi, ' ').trim().split(/\s+/).filter(Boolean);
}

export function collectArticleImageIssues(articles: ArticleWithImages[]): string[] {
  const issues: string[] = [];
  for (const article of articles) {
    for (const [index, image] of (article.images ?? []).entries()) {
      const where = `Artikel ${article.slug} image ke-${index + 1}`;
      if (!image || typeof image.src !== 'string' || !image.src.trim()) {
        issues.push(`${where}: src wajib berupa path gambar yang terisi.`);
        continue;
      }
      if (typeof image.alt !== 'string' || !image.alt.trim()) {
        issues.push(`${where}: alt wajib menjelaskan topik artikel.`);
      }

      const filename = image.src.split('/').pop() ?? '';
      const stem = filename.replace(/\.[^.]+$/, '').toLocaleLowerCase('id-ID');
      if (!stem.endsWith(`-${String(index + 1).padStart(2, '0')}`)) {
        issues.push(`${where}: nama file harus berakhir dengan -${String(index + 1).padStart(2, '0')} sebelum ekstensi.`);
      }

      const titleWords = normalizedWords(article.title);
      const missingTitleWords = titleWords.filter((word) => !stem.includes(word));
      if (missingTitleWords.length > 0) {
        issues.push(`${where}: nama file harus mengandung slug judul artikel (kurang: ${missingTitleWords.join(', ')}).`);
      }

      if (typeof image.alt === 'string') {
        const altWords = normalizedWords(image.alt);
        const missingAltWords = titleWords.filter((word) => !altWords.includes(word));
        if (missingAltWords.length > 0) {
          issues.push(`${where}: alt wajib menjelaskan judul artikel (kurang: ${missingAltWords.join(', ')}).`);
        }
      }
    }
  }
  return issues;
}

export function assertArticleImageContract(articles: ArticleWithImages[]): void {
  const issues = collectArticleImageIssues(articles);
  if (issues.length > 0) throw new Error(`Kontrak image artikel gagal (${issues.length} masalah):\n- ${issues.join('\n- ')}`);
}
