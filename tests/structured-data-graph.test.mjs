import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { isVerificationHtml } from '../scripts/is-verification-html.mjs';

const distDir = new URL('../dist/', import.meta.url).pathname;

function htmlFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'cetak') files.push(...htmlFiles(path));
    } else if (entry.name.endsWith('.html') && !isVerificationHtml(path, distDir)) {
      files.push(path);
    }
  }
  return files;
}

const files = htmlFiles(distDir);

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
}

test('every published page emits exactly one @graph JSON-LD block', () => {
  const offenders = [];
  for (const file of files) {
    const blocks = jsonLdBlocks(readFileSync(file, 'utf8'));
    const isValid = blocks.length === 1
      && blocks[0]['@context'] === 'https://schema.org'
      && Array.isArray(blocks[0]['@graph'])
      && blocks[0]['@graph'].length > 0;
    if (!isValid) offenders.push(`${file}: ${blocks.length} block(s)`);
  }
  assert.deepEqual(offenders, [], `pages without a single @graph: ${offenders.length}`);
});

test('every node in the @graph has a unique @id', () => {
  const offenders = [];
  for (const file of files) {
    const [block] = jsonLdBlocks(readFileSync(file, 'utf8'));
    const graph = block?.['@graph'] ?? [];
    const ids = graph.map((node) => node['@id']);
    if (ids.some((id) => typeof id !== 'string' || !id.includes('#'))) {
      offenders.push(`${file}: missing @id on ${graph.filter((n) => !n['@id']).map((n) => n['@type']).join(', ')}`);
    } else if (new Set(ids).size !== ids.length) {
      offenders.push(`${file}: duplicate @id`);
    }
  }
  assert.deepEqual(offenders, [], `pages with invalid @id: ${offenders.length}`);
});

test('pages with a visual breadcrumb include a BreadcrumbList node in the same @graph', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const breadcrumb = /<nav class="breadcrumb[^"]*"[^>]*>([\s\S]*?)<\/nav>/.exec(html);
    if (!breadcrumb) continue;
    const names = [...breadcrumb[1].matchAll(/<(?:a|span)[^>]*>([^<]+)<\/(?:a|span)>/g)]
      .map((match) => match[1].trim());
    const [block] = jsonLdBlocks(html);
    const list = (block?.['@graph'] ?? []).find((node) => node['@type'] === 'BreadcrumbList');
    if (!list) {
      offenders.push(`${file}: missing BreadcrumbList`);
      continue;
    }
    const graphNames = (list.itemListElement ?? []).map((item) => item.name);
    if (JSON.stringify(graphNames) !== JSON.stringify(names)) {
      offenders.push(`${file}: breadcrumb names differ`);
    }
  }
  assert.deepEqual(offenders, [], `pages with bad BreadcrumbList: ${offenders.length}`);
});


function documentMeta(html) {
  const titleMatch = /<title>([\s\S]*?)<\/title>/.exec(html);
  const descriptionMatch = /<meta name="description" content="([^"]*)"/.exec(html);
  return {
    title: titleMatch ? titleMatch[1].replace(/&amp;/g, '&') : null,
    description: descriptionMatch ? descriptionMatch[1] : null,
  };
}

function findGraphNode(block, type) {
  const graph = block?.['@graph'] ?? [];
  return graph.find((node) => {
    const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
    return types.includes(type);
  });
}

test('WebPage node name and description match the document title and meta description', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const meta = documentMeta(html);
    if (!meta.title || !meta.description) continue;
    const [block] = jsonLdBlocks(html);
    const webPage = findGraphNode(block, 'WebPage');
    if (!webPage) {
      offenders.push(`${file}: no WebPage node`);
      continue;
    }
    if (webPage.name !== meta.title) offenders.push(`${file}: name ${JSON.stringify(webPage.name)} != ${JSON.stringify(meta.title)}`);
    if (webPage.description !== meta.description) offenders.push(`${file}: description mismatch`);
  }
  assert.deepEqual(offenders, [], `WebPage metadata mismatches: ${offenders.length}`);
});

test('WebPage node declares inLanguage id-ID and about the Organization', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const webPage = findGraphNode(block, 'WebPage');
    if (!webPage) {
      offenders.push(`${file}: no WebPage node`);
      continue;
    }
    if (webPage.inLanguage !== 'id-ID') offenders.push(`${file}: missing inLanguage`);
    if (!webPage.about || typeof webPage.about['@id'] !== 'string' || !webPage.about['@id'].endsWith('#organization')) {
      offenders.push(`${file}: missing about`);
    }
  }
  assert.deepEqual(offenders, [], `WebPage language/about mismatches: ${offenders.length}`);
});

test('Organization uses article areaServed when present and Indonesia otherwise', () => {
  const articleAreas = new Map([
    ['pelatihan-forklift-banten', { '@type': 'AdministrativeArea', name: 'Banten' }],
    ['pelatihan-forklift-cilegon', { '@type': 'City', name: 'Kota Cilegon' }],
    ['kursus-forklift-serang', [
      { '@type': 'City', name: 'Kota Serang' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Serang' },
    ]],
    ['pelatihan-forklift-tangerang', [
      { '@type': 'City', name: 'Kota Tangerang' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Tangerang' },
    ]],
    ['pelatihan-forklift-tangerang-selatan', { '@type': 'City', name: 'Kota Tangerang Selatan' }],
    ['pelatihan-forklift-pandeglang', { '@type': 'AdministrativeArea', name: 'Kabupaten Pandeglang' }],
    ['pelatihan-forklift-lebak', { '@type': 'AdministrativeArea', name: 'Kabupaten Lebak' }],
  ]);
  const offenders = [];
  for (const file of files) {
    const [block] = jsonLdBlocks(readFileSync(file, 'utf8'));
    const organization = findGraphNode(block, 'Organization');
    const slug = file.match(/\/artikel\/([^/]+)\/index\.html$/)?.[1];
    const expectedArea = articleAreas.get(slug) ?? { '@type': 'Country', name: 'Indonesia' };
    if (JSON.stringify(organization?.areaServed) !== JSON.stringify(expectedArea)) {
      offenders.push(`${file}: Organization areaServed differs from the page value`);
    }
  }
  assert.deepEqual(offenders, [], `Organization service area mismatches: ${offenders.length}`);
});

test('homepage graph contains WebSite node and the home WebPage isPartOf it', () => {
  const root = files.find((file) => file.endsWith('dist/index.html'));
  if (!root) throw new Error('homepage not found');
  const html = readFileSync(root, 'utf8');
  const [block] = jsonLdBlocks(html);
  const graph = block?.['@graph'] ?? [];
  const website = graph.find((node) => node['@type'] === 'WebSite');
  if (!website) throw new Error('no WebSite node on homepage');
  if (!graph.some((node) => node['@id'] === website['@id'])) throw new Error('WebSite @id not in graph');
  const webPage = findGraphNode(block, 'WebPage');
  if (!webPage.isPartOf || webPage.isPartOf['@id'] !== website['@id']) throw new Error('home WebPage isPartOf mismatch');
});

test('WebPage primaryImageOfPage matches og:image when the page has one', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const ogImage = /<meta property="og:image" content="([^"]*)"/.exec(html);
    if (!ogImage) continue;
    const [block] = jsonLdBlocks(html);
    const webPage = findGraphNode(block, 'WebPage');
    if (!webPage) {
      offenders.push(`${file}: no WebPage node`);
      continue;
    }
    if (!webPage.primaryImageOfPage || webPage.primaryImageOfPage.url !== ogImage[1]) {
      offenders.push(`${file}: primaryImageOfPage missing or mismatch`);
    }
  }
  assert.deepEqual(offenders, [], `primaryImageOfPage mismatches: ${offenders.length}`);
});

test('every article hero image matches Article.image and social image metadata', () => {
  const offenders = [];
  for (const file of files.filter((path) => path.includes('/artikel/'))) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const article = findGraphNode(block, 'Article');
    if (!article) continue;
    const webPage = findGraphNode(block, 'WebPage');
    const og = /<meta property="og:image" content="([^"]*)"/.exec(html)?.[1];
    const twitter = /<meta name="twitter:image" content="([^"]*)"/.exec(html)?.[1];
    const ogAlt = /<meta property="og:image:alt" content="([^"]*)"/.exec(html)?.[1];
    const twitterAlt = /<meta name="twitter:image:alt" content="([^"]*)"/.exec(html)?.[1];
    if (!article.image || article.image !== og || article.image !== twitter || article.image !== webPage?.primaryImageOfPage?.url) {
      offenders.push(`${file}: hero image differs between Article, WebPage, Open Graph, and Twitter`);
    }
    if (article.image && !existsSync(join(distDir, new URL(article.image).pathname.slice(1)))) {
      offenders.push(`${file}: hero image is absent from the build output`);
    }
    if (!ogAlt || ogAlt !== twitterAlt) offenders.push(`${file}: social image alt is missing or inconsistent`);
  }
  assert.deepEqual(offenders, [], `article hero metadata mismatches: ${offenders.length}`);
});

test('article graphs contain the DefinedTermSet node referenced by DefinedTerm.inDefinedTermSet', () => {
  const offenders = [];
  for (const file of files.filter((file) => file.includes('/artikel/'))) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const graph = block?.['@graph'] ?? [];
    const setNode = graph.find((node) => typeof node['@id'] === 'string' && node['@id'].endsWith('#article-defined-terms'));
    const termNode = graph.find((node) => node['@type'] === 'DefinedTerm');
    if (!termNode) continue;
    if (!setNode) {
      offenders.push(`${file}: missing DefinedTermSet node`);
      continue;
    }
    if (!termNode || !termNode.inDefinedTermSet || termNode.inDefinedTermSet['@id'] !== setNode['@id']) {
      offenders.push(`${file}: DefinedTerm.inDefinedTermSet does not resolve to the DefinedTermSet`);
    }
  }
  assert.deepEqual(offenders, [], `article DefinedTermSet dangling refs: ${offenders.length}`);
});

test('forklift article includes the Course identified by trainingId', () => {
  const articleHtml = readFileSync(join(distDir, 'artikel/pelatihan-forklift-terdekat/index.html'), 'utf8');
  const trainingHtml = readFileSync(join(distDir, 'pelatihan/operator-forklift-kelas-ii/index.html'), 'utf8');
  const [articleGraph] = jsonLdBlocks(articleHtml);
  const [trainingGraph] = jsonLdBlocks(trainingHtml);
  const article = findGraphNode(articleGraph, 'Article');
  const relatedCourse = findGraphNode(articleGraph, 'Course');
  const canonicalCourse = findGraphNode(trainingGraph, 'Course');
  assert.ok(relatedCourse, 'Course is missing from the article graph');
  assert.equal(relatedCourse['@id'], canonicalCourse['@id']);
  assert.equal(relatedCourse.name, canonicalCourse.name);
  assert.equal(relatedCourse.description, canonicalCourse.description);
  assert.equal(relatedCourse.url, canonicalCourse.url);
  assert.deepEqual(article.mentions, { '@id': relatedCourse['@id'] });
});

test('forklift location articles render their declared Service areas and the same Course', () => {
  const cases = [
    ['pelatihan-forklift-terdekat', { '@type': 'Country', name: 'Indonesia' }],
    ['pelatihan-forklift-banten', { '@type': 'AdministrativeArea', name: 'Banten' }],
    ['pelatihan-forklift-cilegon', { '@type': 'City', name: 'Kota Cilegon' }],
    ['kursus-forklift-serang', [
      { '@type': 'City', name: 'Kota Serang' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Serang' },
    ]],
    ['pelatihan-forklift-tangerang', [
      { '@type': 'City', name: 'Kota Tangerang' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Tangerang' },
    ]],
    ['pelatihan-forklift-tangerang-selatan', { '@type': 'City', name: 'Kota Tangerang Selatan' }],
  ];
  const trainingHtml = readFileSync(join(distDir, 'pelatihan/operator-forklift-kelas-ii/index.html'), 'utf8');
  const [trainingGraph] = jsonLdBlocks(trainingHtml);
  const canonicalCourse = findGraphNode(trainingGraph, 'Course');
  for (const [slug, expectedArea] of cases) {
    const html = readFileSync(join(distDir, `artikel/${slug}/index.html`), 'utf8');
    const [graph] = jsonLdBlocks(html);
    const service = findGraphNode(graph, 'Service');
    const article = findGraphNode(graph, 'Article');
    const author = findGraphNode(graph, 'Organization');
    const course = findGraphNode(graph, 'Course');
    assert.ok(service, `${slug}: Service missing`);
    assert.deepEqual(service.areaServed, expectedArea, `${slug}: wrong areaServed`);
    assert.deepEqual(service.provider, { '@id': findGraphNode(graph, 'Organization')['@id'] });
    assert.deepEqual(service.subjectOf, { '@id': article['@id'] });
    assert.deepEqual(article.author, {
      '@id': author['@id'],
      '@type': 'Organization',
      name: 'PT. Adyuta Buana Mandiri',
      url: 'https://www.adyuta-academy.id/',
    }, `${slug}: incorrect author identity`);
    assert.equal(author.name, 'PT. Adyuta Buana Mandiri');
    assert.equal(author.alternateName, 'Adyuta Academy');
    assert.equal(author.url, 'https://www.adyuta-academy.id/');
    assert.equal(course['@id'], canonicalCourse['@id'], `${slug}: wrong Course`);
  }
});

function collectIdRefs(value, refs) {
  if (Array.isArray(value)) {
    for (const item of value) collectIdRefs(item, refs);
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (key === '@id' && typeof item === 'string') refs.add(item);
      else collectIdRefs(item, refs);
    }
  }
}

test('every @id reference in a graph resolves to a node in the same graph', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    for (const block of jsonLdBlocks(html)) {
      const graph = block['@graph'] ?? [];
      const ids = new Set();
      for (const node of graph) {
        if (typeof node['@id'] === 'string') ids.add(node['@id']);
      }
      const refs = new Set();
      collectIdRefs(block, refs);
      for (const ref of refs) {
        if (!ids.has(ref)) offenders.push(`${file}: dangling @id ${ref}`);
      }
    }
  }
  assert.deepEqual(offenders, [], `dangling @id references: ${offenders.length}`);
});

test('Service nodes declare provider and areaServed Indonesia', () => {
  const offenders = [];
  for (const file of files.filter((file) => file.includes('/layanan/') && !file.endsWith('/layanan/index.html'))) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const graph = block?.['@graph'] ?? [];
    const service = graph.find((node) => node['@type'] === 'Service');
    if (!service) {
      offenders.push(`${file}: no Service node`);
      continue;
    }
    if (!service.provider || typeof service.provider['@id'] !== 'string' || !service.provider['@id'].endsWith('#organization')) {
      offenders.push(`${file}: missing provider`);
    }
    if (!service.areaServed || service.areaServed['@type'] !== 'Country' || service.areaServed.name !== 'Indonesia') {
      offenders.push(`${file}: missing areaServed Indonesia`);
    }
  }
  assert.deepEqual(offenders, [], `Service provider/areaServed mismatches: ${offenders.length}`);
});

test('Event nodes declare performer, offers url and validFrom', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const graph = block?.['@graph'] ?? [];
    for (const node of graph) {
      if (node['@type'] !== 'Event') continue;
      if (!node.performer || typeof node.performer['@id'] !== 'string' || !node.performer['@id'].endsWith('#organization')) {
        offenders.push(`${file}: event missing performer`);
      }
      if (!node.offers || node.offers['@type'] !== 'Offer' || !node.offers.url || !node.offers.validFrom) {
        offenders.push(`${file}: event missing offers`);
      }
    }
  }
  assert.deepEqual(offenders, [], `Event performer/offers mismatches: ${offenders.length}`);
});

test('CourseInstance nodes declare name, url and about the course', () => {
  const offenders = [];
  for (const file of files.filter((file) => file.includes('/pelatihan/'))) {
    const html = readFileSync(file, 'utf8');
    const [block] = jsonLdBlocks(html);
    const graph = block?.['@graph'] ?? [];
    const course = graph.find((node) => node['@type'] === 'Course');
    const instances = graph.filter((node) => node['@type'] === 'CourseInstance');
    if (!course) continue;
    if (!instances.length) {
      offenders.push(`${file}: no CourseInstance nodes`);
      continue;
    }
    for (const instance of instances) {
      if (typeof instance.name !== 'string' || !instance.name) offenders.push(`${file}: instance missing name`);
      if (typeof instance.url !== 'string' || !instance.url) offenders.push(`${file}: instance missing url`);
      if (!instance.about || instance.about['@id'] !== course['@id']) offenders.push(`${file}: instance about mismatch`);
    }
  }
  assert.deepEqual(offenders, [], `CourseInstance name/url/about mismatches: ${offenders.length}`);
});

test('pages rendering participant requirements include a well-formed requirement ItemList', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    if (!html.includes('id="persyaratan-peserta"')) continue;
    const [block] = jsonLdBlocks(html);
    const graph = block?.['@graph'] ?? [];
    const list = graph.find((node) => node['@type'] === 'ItemList' && typeof node['@id'] === 'string' && node['@id'].endsWith('#participant-requirements'));
    if (!list) {
      offenders.push(`${file}: missing #participant-requirements ItemList`);
      continue;
    }
    if (typeof list.name !== 'string' || !list.name.startsWith('Persyaratan peserta')) offenders.push(`${file}: list name`);
    if (list.numberOfItems !== list.itemListElement?.length) offenders.push(`${file}: numberOfItems mismatch`);
    list.itemListElement?.forEach((item, index) => {
      if (item.position !== index + 1 || typeof item.name !== 'string') offenders.push(`${file}: bad ListItem at ${index}`);
    });
  }
  assert.deepEqual(offenders, [], `participant-requirements ItemList mismatches: ${offenders.length}`);
});

test('every page title follows "<content> | Adyuta Academy" except the brand-first homepage', () => {
  const offenders = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const title = /<title>([\s\S]*?)<\/title>/.exec(html)?.[1];
    if (!title) continue;
    if (file.endsWith('dist/index.html')) {
      if (!/^Adyuta Academy - /.test(title)) offenders.push(`${file}: homepage must stay brand-first`);
      continue;
    }
    const parts = title.split(' | ');
    if (parts.length !== 2 || parts[1] !== 'Adyuta Academy') {
      offenders.push(`${file}: ${JSON.stringify(title)}`);
    }
  }
  assert.deepEqual(offenders, [], `title pattern mismatches: ${offenders.length}`);
});

test('home page data title matches the rendered document title', () => {
  const homeMarkdown = readFileSync(new URL('../src/content/pages/beranda.md', import.meta.url), 'utf8');
  const dataTitle = (/^title:[" ]*(.*)$/m.exec(homeMarkdown)?.[1] ?? '').trim().replace(/^"|"$/g, '');
  const homeFile = files.find((file) => file.endsWith('dist/index.html'));
  assert.ok(homeFile, 'homepage not found');
  const renderedTitle = /<title>([\s\S]*?)<\/title>/.exec(readFileSync(homeFile, 'utf8'))?.[1];
  assert.equal(dataTitle, renderedTitle);
});

test('homepage hero, faq, and how-to copy is authored in the beranda frontmatter, not the page source', () => {
  const homeSrc = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  const beranda = readFileSync(new URL('../src/content/pages/beranda.md', import.meta.url), 'utf8');
  const homeFile = files.find((file) => file.endsWith('dist/index.html'));
  assert.ok(homeFile, 'homepage not found');
  const homeHtml = readFileSync(homeFile, 'utf8');
  // Astro adds scoped-style attributes (data-astro-cid-*) to elements; strip them
  // so the assertion checks real content and emphasis structure, not scoping detail.
  const normalizedHomeHtml = homeHtml.replace(/ data-astro-cid-[a-z0-9]+/g, '');

  // Canonical editorial copy. Each must live in the frontmatter (data),
  // survive into the rendered homepage (output), and never be hardcoded
  // in the page component (theme).
  const copy = [
    { label: 'hero eyebrow', data: 'PJK3 Kemnaker / Adyuta Academy' },
    {
      label: 'hero title',
      data: 'Pelatihan dan Sertifikasi ',
      rendered: 'Pelatihan dan Sertifikasi <em>K3</em> <em>Kemnaker.</em>',
    },
    { label: 'hero lead', data: 'Adyuta Academy adalah PJK3 Kemnaker penyelenggara pelatihan dan sertifikasi K3 untuk membantu Anda memahami kompetensi kerja dengan lebih jelas.' },
    { label: 'hero imageAlt', data: 'Adyuta Academy adalah PJK3 Kemnaker penyelenggara pelatihan dan sertifikasi k3' },
    { label: 'first faq question', data: 'Apa yang disediakan Adyuta Academy?' },
    { label: 'first faq answer', data: 'Adyuta Academy adalah PJK3 Kemnaker yang menyelenggarakan pelatihan dan sertifikasi K3.' },
    { label: 'how-to name', data: 'Cara memilih pelatihan K3 di Adyuta Academy' },
    { label: 'first how-to step', data: 'Tentukan kebutuhan' },
    { label: 'hero cta label 1', data: 'Jelajahi program' },
    { label: 'hero cta label 2', data: 'Lihat jadwal' },
    { label: 'hero search label', data: 'Apa yang ingin Anda pelajari?' },
    { label: 'hero search placeholder', data: 'Cari nama atau bidang pelatihan' },
    { label: 'definition eyebrow', data: 'Istilah inti' },
    { label: 'definition title', data: 'Pelatihan dan sertifikasi ', rendered: 'Pelatihan dan sertifikasi <em>K3 Kemnaker.</em>' },
    { label: 'definition body', data: 'adalah program pembinaan dan pengesahan kompetensi' },
    { label: 'definition footer', data: 'UU No. 1 Tahun 1970' },
    { label: 'intro eyebrow', data: 'A clearer way to learn' },
    { label: 'intro title', data: 'Informasi yang tepat membantu keputusan yang lebih baik.' },
    { label: 'intro lead', data: 'Mulailah dengan memahami informasi dasarnya' },
    { label: 'intro link', data: 'Kenali Adyuta Academy' },
    { label: 'knowledge imageAlt', data: 'Pelatihan K3 Adyuta Academy dengan peserta mempraktikkan keselamatan kerja di area training' },
    { label: 'knowledge title', data: 'Kompetensi kerja dimulai ', rendered: 'Kompetensi kerja dimulai <em>dari</em> <em>pengetahuan.</em>' },
    { label: 'knowledge body', data: 'memberi konteks sebelum praktik' },
    { label: 'knowledge link', data: 'Kenali cara kami bekerja' },
    { label: 'catalogue cover label', data: '28 PROGRAM / ADYUTA ACADEMY' },
    { label: 'catalogue cover aria', data: 'Buka katalog program pelatihan Adyuta Academy' },
    { label: 'catalogue cover alt', data: 'empat staff di lingkungan pelatihan keselamatan kerja' },
    { label: 'catalogue title', data: 'Satu panduan untuk seluruh ', rendered: 'Satu panduan untuk seluruh <em>program.</em>' },
    { label: 'catalogue button', data: 'Jelajahi katalog' },
    { label: 'explore eyebrow', data: 'Jelajahi Adyuta Academy' },
    { label: 'explore title', data: 'Mulai dari kebutuhan Anda.' },
    { label: 'explore description', data: 'Telusuri program, jadwal, dan wawasan' },
    { label: 'explore card 1 title', data: 'Program pelatihan' },
    { label: 'explore card 1 action', data: 'Buka katalog' },
    { label: 'explore card 3 title', data: 'Artikel dan wawasan' },
    { label: 'articles section title', data: 'Baca wawasan terbaru' },
    { label: 'faq section title', data: 'Mulai dengan jawaban yang jelas.' },
    { label: 'how-to section title', data: 'Tiga langkah menuju program yang tepat.' },
    { label: 'closing title', data: 'Mulai dengan informasi yang jelas.' },
    { label: 'closing button', data: 'Lihat katalog pelatihan' },
  ];

  const offenders = [];
  for (const { label, data, rendered } of copy) {
    const output = rendered ?? data;
    if (!beranda.includes(data)) offenders.push(`beranda.md must author: ${label}`);
    if (!normalizedHomeHtml.includes(output)) offenders.push(`rendered homepage must include ${label}`);
    if (homeSrc.includes(data)) offenders.push(`index.astro must not hardcode: ${label}`);
  }
  assert.deepEqual(offenders, [], `homepage copy source violations: ${offenders.length}`);
});

test('homepage schedule section copy is authored in the beranda frontmatter, not the schedule component', () => {
  const componentSrc = readFileSync(new URL('../src/components/home/HomeSchedulePreview.astro', import.meta.url), 'utf8');
  const beranda = readFileSync(new URL('../src/content/pages/beranda.md', import.meta.url), 'utf8');
  const homeFile = files.find((file) => file.endsWith('dist/index.html'));
  assert.ok(homeFile, 'homepage not found');
  const homeHtml = readFileSync(homeFile, 'utf8');
  const copy = [
    'Kalender pelaksanaan',
    'Jadwal terdekat, langkah berikutnya.',
    'Temukan beberapa pelaksanaan terdekat',
    'Lihat semua jadwal',
    'Belum ada jadwal mendatang yang ditampilkan.',
    'Buka kalender lengkap',
  ];
  const offenders = [];
  for (const text of copy) {
    if (!beranda.includes(text)) offenders.push(`beranda.md must author: ${text}`);
    if (!homeHtml.includes(text)) offenders.push(`rendered homepage must include: ${text}`);
    if (componentSrc.includes(text)) offenders.push(`HomeSchedulePreview must not hardcode: ${text}`);
  }
  assert.deepEqual(offenders, [], `schedule copy violations: ${offenders.length}`);
});

test('site footer tagline comes from organization data and renders the K3 service label', () => {
  const footerSrc = readFileSync(new URL('../src/components/SiteFooter.astro', import.meta.url), 'utf8');
  const orgLib = readFileSync(new URL('../src/lib/organization.ts', import.meta.url), 'utf8');
  const homeFile = files.find((file) => file.endsWith('dist/index.html'));
  assert.ok(homeFile, 'homepage not found');
  const homeHtml = readFileSync(homeFile, 'utf8');
  const tagline = 'Pelatihan dan Sertifikasi K3 Kemnaker';
  const outdated = 'pelatihan dan pengembangan kompetensi profesional';
  const offenders = [];
  if (!orgLib.includes(tagline)) offenders.push(`organization.ts must author the service tagline: ${tagline}`);
  if (footerSrc.includes(outdated)) offenders.push(`SiteFooter must not hardcode the outdated tagline: ${outdated}`);
  if (!homeHtml.includes(`melayani jasa ${tagline}.`)) offenders.push(`rendered homepage footer must include: melayani jasa ${tagline}.`);
  if (homeHtml.includes(`melayani jasa ${outdated}.`)) offenders.push(`rendered homepage footer must not include the outdated tagline`);
  assert.deepEqual(offenders, [], `footer tagline violations: ${offenders.length}`);
});

test('schedule page JSON-LD reflects the live blocks (FAQ, HowTo, requirements)', () => {
  const scheduleFile = files.find((file) => file.endsWith('jadwal/2027/01/26/operator-forklift-kelas-ii/index.html'));
  assert.ok(scheduleFile, 'forklift schedule page not found');
  const html = readFileSync(scheduleFile, 'utf8');
  const [block] = jsonLdBlocks(html);
  const graph = block?.['@graph'] ?? [];

  const faq = graph.find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq, 'schedule page must emit a FAQPage node from its live FAQ block');
  assert.ok(Array.isArray(faq?.mainEntity) && faq.mainEntity.length >= 3,
    `FAQPage must include the live FAQ questions, got ${faq?.mainEntity?.length}`);
  assert.ok(faq.mainEntity.some((item) => typeof item.name === 'string' && item.name.includes('Kapan program dilaksanakan')),
    'FAQPage must include the actual live FAQ question');

  const howTo = graph.find((node) => node['@type'] === 'HowTo');
  assert.ok(howTo, 'schedule page must emit a HowTo node from its live registration block');
  assert.ok(Array.isArray(howTo?.step) && howTo.step.length >= 3,
    `HowTo must include the live registration steps, got ${howTo?.step?.length}`);
  assert.ok(howTo.step.some((step) => typeof step.name === 'string' && step.name.includes('Hubungi') && step.name.includes('penyelenggara')),
    'HowTo must include the actual live first step');

  const requirements = graph.find((node) =>
    node['@type'] === 'ItemList' && typeof node.name === 'string' && node.name.includes('Persyaratan peserta'));
  assert.ok(requirements, 'schedule page must emit a participant-requirements ItemList from its live checklist');
  assert.ok(Array.isArray(requirements?.itemListElement) && requirements.itemListElement.length >= 2,
    `requirements ItemList must include the live checklist items, got ${requirements?.itemListElement?.length}`);
});
