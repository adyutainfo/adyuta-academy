import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const distDir = new URL('../dist/', import.meta.url).pathname;

function htmlFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'cetak') files.push(...htmlFiles(path));
    } else if (entry.name.endsWith('.html')) {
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

