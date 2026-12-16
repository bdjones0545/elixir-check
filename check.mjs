#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { createReadStream, realpathSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function check(archive, manifest, nodeVersion = process.versions.node) {
  const m = JSON.parse(await readFile(manifest, 'utf8'));
  if (m.schema_version !== 1 || m.product !== 'elixir' ||
      typeof m.version !== 'string' || !/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(m.version) ||
      m.tag !== 'v' + m.version || m.archive !== 'elixir-' + m.tag + '.tar.gz' ||
      !Number.isSafeInteger(m.bytes) || m.bytes <= 0 || !/^[a-f0-9]{64}$/.test(m.sha256)) {
    throw new Error('Expected an Elixir v1 release manifest.');
  }
  if (basename(archive) !== m.archive) throw new Error('Archive name does not match the manifest.');
  const minimum = /^>=(\d+)$/.exec(m.requires_node);
  if (!minimum) throw new Error('Check the Node.js requirement manually.');
  if (Number(nodeVersion.split('.')[0]) < Number(minimum[1])) {
    throw new Error('Update Node.js to version ' + minimum[1] + ' or later.');
  }
  const hash = createHash('sha256');
  let bytes = 0;
  for await (const chunk of createReadStream(archive)) {
    bytes += chunk.length;
    hash.update(chunk);
  }
  if (bytes !== m.bytes) throw new Error('Wrong archive size. Download the release again.');
  if (hash.digest('hex') !== m.sha256) throw new Error('SHA-256 mismatch. Do not install this archive.');
  return { version: m.version, bytes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  if (process.argv[2] === '--help' || process.argv[2] === '-h') {
    console.log('Usage: elixir-check ARCHIVE MANIFEST');
    process.exit(0);
  }
  try {
    if (process.argv.length !== 4) throw new Error('Usage: elixir-check ARCHIVE MANIFEST');
    const { version, bytes } = await check(process.argv[2], process.argv[3]);
    console.log('Elixir ' + version + ' (' + bytes + ' bytes) matches the manifest. Node.js meets the minimum.');
    console.log('Follow the install guide, then run npm run doctor in the installed directory.');
    console.log('https://agentdoctormd.com/install?utm_source=github&utm_medium=cli&utm_campaign=elixir-check');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
