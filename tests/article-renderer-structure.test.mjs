import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_BLOCK_TYPES, ARTICLE_ELEMENT_TYPES } from '../src/lib/article-block-contract.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rendererPath = resolve(root, 'src/components/article/ArticleBlockRenderer.astro');
const renderer = readFileSync(rendererPath, 'utf8');
const registryMatch = renderer.match(/const componentRegistry = \{([\s\S]*?)\n\} as const;/);

test('article renderer registry covers every contracted block type exactly once', () => {
  assert.ok(registryMatch, 'componentRegistry declaration must remain statically discoverable');

  const entries = [...registryMatch[1].matchAll(/^\s*'([^']+)':\s*([A-Za-z_$][\w$]*),?\s*$/gm)];
  const keys = entries.map(([, key]) => key);
  assert.equal(keys.length, new Set(keys).size, 'registry keys must not be duplicated');
  assert.deepEqual([...keys].sort(), [...ARTICLE_BLOCK_TYPES].sort());
});

test('every registered renderer is imported from an existing component file', () => {
  assert.ok(registryMatch, 'componentRegistry declaration must remain statically discoverable');

  const imports = new Map(
    [...renderer.matchAll(/^import\s+([A-Za-z_$][\w$]*)\s+from\s+'(\.\/[^']+)'\s*;?$/gm)]
      .map(([, name, relativePath]) => [name, relativePath]),
  );

  const entries = [...registryMatch[1].matchAll(/^\s*'([^']+)':\s*([A-Za-z_$][\w$]*),?\s*$/gm)];
  for (const [, blockType, componentName] of entries) {
    const relativePath = imports.get(componentName);
    assert.ok(relativePath, `Block type "${blockType}" references unimported component "${componentName}"`);
    assert.ok(
      existsSync(resolve(root, 'src/components/article', relativePath)),
      `Component file for "${blockType}" does not exist: ${relativePath}`,
    );
  }

  const registeredComponents = new Set(entries.map(([, , componentName]) => componentName));
  for (const componentName of imports.keys()) {
    assert.ok(registeredComponents.has(componentName), `Imported component "${componentName}" is not registered`);
  }
});


test('section renderer and element renderer preserve the section-element boundary', () => {
  const sectionPath = resolve(root, 'src/components/article/ArticleContentSection.astro');
  const elementPath = resolve(root, 'src/components/article/ArticleElementRenderer.astro');
  const section = readFileSync(sectionPath, 'utf8');
  const elements = readFileSync(elementPath, 'utf8');
  const sectionRendererPath = resolve(root, 'src/components/article/ArticleSectionRenderer.astro');

  assert.ok(existsSync(sectionRendererPath), 'ArticleSectionRenderer must exist');
  assert.equal((section.match(/<section\b/g) || []).length, 1, 'generic section must render exactly one section element');
  assert.equal((section.match(/<h2\b/g) || []).length, 1, 'generic section must render exactly one H2');
  assert.ok(section.includes('ArticleElementRenderer'), 'generic section must delegate nested elements');
  assert.ok(section.includes('headingLevel={3}'), 'direct elements must use H3 item headings');
  assert.ok(section.includes('headingLevel={4}'), 'subsection elements must use H4 item headings');
  assert.ok(!/<section\b|<h2\b/.test(elements), 'nested elements must not create section wrappers or H2 headings');

  const renderedElementTypes = [...elements.matchAll(/case '([^']+)':/g)].map(([, type]) => type);
  assert.deepEqual([...renderedElementTypes].sort(), [...ARTICLE_ELEMENT_TYPES].sort());
});

test('Calon Ahli K3 Umum sample uses a nested table element', () => {
  const articlePath = resolve(root, 'src/content/articles/calon-ahli-k3-umum.md');
  const article = readFileSync(articlePath, 'utf8');
  assert.match(article, /type: "article-content-section"[\s\S]*?elements:[\s\S]*?type: "table"/);
});

test('Calon Ahli K3 Listrik sample uses a nested table element', () => {
  const articlePath = resolve(root, 'src/content/articles/calon-ahli-k3-listrik.md');
  const article = readFileSync(articlePath, 'utf8');
  assert.match(article, /type: "article-content-section"[\s\S]*?elements:[\s\S]*?type: "table"/);
  assert.doesNotMatch(article, /type: "alt-article-table"/);
});


test('specialized article section components each render one section root and one H2', () => {
  const names = [
    'ArticleDefinitionSection', 'ArticleFactsSection', 'ArticleProcessSection',
    'ArticleRequirementsSection', 'ArticleRiskSection', 'ArticleFaqSection',
  ];
  for (const name of names) {
    const source = readFileSync(resolve(root, `src/components/article/${name}.astro`), 'utf8');
    assert.equal((source.match(/<section\b/g) || []).length, 1, `${name} must have one section root`);
    assert.equal((source.match(/<h2\b/g) || []).length, 1, `${name} must have one H2`);
    assert.match(source, /id=\{block\.id\}/, `${name} must preserve the block ID`);
  }
});

test('all specialized article section types are registered in both dispatchers', () => {
  const sectionRenderer = readFileSync(resolve(root, 'src/components/article/ArticleSectionRenderer.astro'), 'utf8');
  const blockRenderer = readFileSync(rendererPath, 'utf8');
  for (const type of [
    'article-definition-section', 'article-facts-section', 'article-process-section',
    'article-requirements-section', 'article-risk-section', 'article-faq-section',
  ]) {
    assert.match(sectionRenderer, new RegExp(`'${type}':`));
    assert.match(blockRenderer, new RegExp(`'${type}': ArticleSectionRenderer`));
    assert.ok(ARTICLE_BLOCK_TYPES.includes(type));
  }
});


test('Calon Ahli K3 Listrik exercises all six specialized section types', () => {
  const article = readFileSync(resolve(root, 'src/content/articles/calon-ahli-k3-listrik.md'), 'utf8');
  for (const type of [
    'article-definition-section', 'article-facts-section', 'article-process-section',
    'article-requirements-section', 'article-risk-section', 'article-faq-section',
  ]) assert.match(article, new RegExp(`type: "${type}"`));
  assert.doesNotMatch(article, /type: "(?:alt-article-definition|alt-article-section|mint-article-facts|alt-article-process|alt-article-risk|alt-article-faq)"/);
});
