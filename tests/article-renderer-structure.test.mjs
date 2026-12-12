import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_BLOCK_TYPES } from '../src/lib/article-block-contract.ts';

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
