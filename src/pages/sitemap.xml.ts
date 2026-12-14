import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://www.adyuta-academy.id';
  const urls = new Map<string, string | undefined>();
  const add = (path: string, lastmod?: string) => {
    if (!urls.has(path)) urls.set(path, lastmod);
  };

  const [pages, articles, trainings, services, schedules] = await Promise.all([
    getCollection('pages', ({ data }) => !data.draft),
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('trainings', ({ data }) => !data.draft),
    getCollection('services', ({ data }) => !data.draft),
    getCollection('schedules', ({ data }) => !data.draft),
  ]);

  const pageBySlug = new Map(pages.map((entry) => [entry.data.slug, entry.data]));
  const homePage = pageBySlug.get('beranda');
  add('/', homePage?.updatedDate ?? homePage?.pubDate);
  for (const slug of ['pelatihan', 'jadwal', 'artikel', 'layanan', 'tentang-kami', 'kontak']) {
    const page = pageBySlug.get(slug);
    add('/' + slug + '/', page?.updatedDate ?? page?.pubDate);
  }

  for (const article of articles) {
    add('/artikel/' + article.data.slug + '/', article.data.updatedDate ?? article.data.pubDate);
  }
  for (const training of trainings) {
    add('/pelatihan/' + training.data.slug + '/', training.data.updatedDate ?? training.data.pubDate);
  }
  for (const service of services) {
    add('/layanan/' + service.data.slug + '/', service.data.updatedDate ?? service.data.pubDate);
  }
  for (const schedule of schedules) {
    const [year, month, day] = schedule.data.startDate.slice(0, 10).split('-');
    add(`/jadwal/${year}/${month}/${day}/${schedule.data.scheduleSlug}/`, schedule.data.updatedDate ?? schedule.data.pubDate);
  }

  const escapeXml = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls.entries()]
    .map(([path, lastmod]) => {
      const url = `${origin}${path}`;
      return `  <url><loc>${escapeXml(url)}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ''}</url>`;
    })
    .join('\n')}\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
