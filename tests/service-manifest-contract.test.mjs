import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serviceManifest, serviceTariffs } from '../src/data/service-manifest.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const servicesDir = resolve(root, 'src/content/services');
const serviceFiles = readdirSync(servicesDir).filter((name) => name.endsWith('.md'));

test('every service content file is registered in the central manifest', () => {
  const slugs = serviceFiles.map((name) => {
    const content = readFileSync(resolve(servicesDir, name), 'utf8');
    const frontmatter = content.split('---')[1] ?? '';
    const match = frontmatter.match(/^serviceSlug:\s*["']?([^"'\n]+)["']?\s*$/m);
    assert.ok(match, `serviceSlug missing in ${name}`);
    return match[1];
  });

  assert.equal(new Set(slugs).size, slugs.length, 'serviceSlug must be unique');
  for (const slug of slugs) assert.ok(serviceManifest[slug], `manifest entry missing for ${slug}`);
  assert.deepEqual(Object.keys(serviceManifest).sort(), [...slugs].sort(), 'manifest and service content must stay in sync');
});


test('Elevator and Eskalator service detail pages declare the correct parent', () => {
  const parentSlug = 'perpanjangan-lisensi-elevator-eskalator';
  const detailSlugs = [
    'perpanjangan-skp-ahli-k3-elevator-eskalator',
    'perpanjangan-lisensi-teknisi-k3-elevator-eskalator',
    'perpanjangan-lisensi-operator-k3-elevator-eskalator',
  ];

  const parentContent = readFileSync(resolve(servicesDir, `${parentSlug}.md`), 'utf8');
  for (const slug of detailSlugs) {
    const content = readFileSync(resolve(servicesDir, `${slug}.md`), 'utf8');
    const frontmatter = content.split('---')[1] ?? '';
    assert.match(frontmatter, new RegExp(`^parentSlug: ["']${parentSlug}["']import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serviceManifest, serviceTariffs } from '../src/data/service-manifest.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const servicesDir = resolve(root, 'src/content/services');
const serviceFiles = readdirSync(servicesDir).filter((name) => name.endsWith('.md'));

test('every service content file is registered in the central manifest', () => {
  const slugs = serviceFiles.map((name) => {
    const content = readFileSync(resolve(servicesDir, name), 'utf8');
    const frontmatter = content.split('---')[1] ?? '';
    const match = frontmatter.match(/^serviceSlug:\s*["']?([^"'\n]+)["']?\s*$/m);
    assert.ok(match, `serviceSlug missing in ${name}`);
    return match[1];
  });

  assert.equal(new Set(slugs).size, slugs.length, 'serviceSlug must be unique');
  for (const slug of slugs) assert.ok(serviceManifest[slug], `manifest entry missing for ${slug}`);
  assert.deepEqual(Object.keys(serviceManifest).sort(), [...slugs].sort(), 'manifest and service content must stay in sync');
});

, 'm'), `${slug} must point to its parent service`);
    assert.match(parentContent, new RegExp(`/layanan/${slug}/`), `parent page must link to ${slug}`);
  }
});

test('service content IDs and ULIDs are unique', () => {
  const ids = [];
  const ulids = [];
  for (const name of serviceFiles) {
    const content = readFileSync(resolve(servicesDir, name), 'utf8');
    const frontmatter = content.split('---')[1] ?? '';
    const id = frontmatter.match(/^id:\s*(\d+)\s*$/m)?.[1];
    const ulid = frontmatter.match(/^ulid:\s*["']([^"']+)["']\s*$/m)?.[1];
    assert.ok(id, `id missing in ${name}`);
    assert.ok(ulid, `ulid missing in ${name}`);
    ids.push(id);
    ulids.push(ulid);
  }
  assert.equal(new Set(ids).size, ids.length, 'service content IDs must be unique');
  assert.equal(new Set(ulids).size, ulids.length, 'service content ULIDs must be unique');
});

test('service Markdown has no pricing frontmatter or hardcoded currency amounts', () => {
  for (const name of serviceFiles) {
    const content = readFileSync(resolve(servicesDir, name), 'utf8');
    const frontmatter = content.split('---')[1] ?? '';
    assert.doesNotMatch(frontmatter, /^pricing:\s*$/m, `${name} must not define pricing in frontmatter`);
    assert.doesNotMatch(content, /Rp\s?[\d.]+/i, `${name} must not duplicate a tariff amount`);
  }
});

test('approved public tariffs remain centralized and unpublished category tariffs stay hidden', () => {
  assert.equal(serviceTariffs.skpAhliK3Umum.amount, 2_650_000);
  assert.equal(serviceTariffs.sioOperator.amount, 2_250_000);
  assert.equal(serviceTariffs.skpAhliK3Spesialis.amount, 2_800_000);
  assert.equal(serviceTariffs.lisensiTeknisiPetugas.amount, 1_700_000);
  assert.equal(serviceTariffs.sioRigger.amount, 1_700_000);

  assert.equal(serviceManifest['perpanjangan-skp-ahli-k3'].showTariff, true);
  assert.equal(serviceManifest['perpanjangan-sio-operator'].showTariff, true);
  assert.equal(serviceManifest['perpanjangan-skp-ahli-k3-paa'].showTariff, false);
  assert.equal(serviceManifest['perpanjangan-skp-ahli-k3-elevator-eskalator'].showTariff, false);
  assert.equal(serviceManifest['perpanjangan-sio-juru-ikat-rigger'].showTariff, false);
  assert.deepEqual(serviceManifest['perpanjangan-lisensi-ptp'].tariffIds, ['sioOperator', 'lisensiTeknisiPetugas']);
});
