import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { check } from './check.mjs';

test('validates the runtime, manifest and local bytes before installation', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'elixir-check-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const meta = { product: 'elixir', schema_version: 1, version: '1.2.3-alpha', tag: 'v1.2.3-alpha',
    archive: 'elixir-v1.2.3-alpha.tar.gz', bytes: 3, requires_node: '>=20',
    sha256: createHash('sha256').update('abc').digest('hex') };
  const file = join(dir, meta.archive);
  const manifest = join(dir, 'release.json');
  await writeFile(manifest, JSON.stringify(meta));
  await writeFile(file, 'abc');
  assert.deepEqual(await check(file, manifest), {version:meta.version, bytes:3});
  await assert.rejects(check(file, manifest, '18.0.0'), /Update Node/);
  await assert.rejects(check(file + '.old', manifest), /name/);
  await writeFile(file, 'abd');
  await assert.rejects(check(file, manifest), /mismatch/);
  await writeFile(file, 'ab');
  await assert.rejects(check(file, manifest), /size/);
  await writeFile(manifest, '{}');
  await assert.rejects(check(file, manifest), /manifest/);
});
