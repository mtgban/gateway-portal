// App Platform's Node buildpack picks the version from package.json's
// engines.node (it does not read .nvmrc); CI reads .nvmrc. Keep them equal so
// the deploy builds on the Node version CI tested.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');

it('pins the same Node major for CI and App Platform', () => {
  const nvmrc = readFileSync(join(root, '.nvmrc'), 'utf8').trim();
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  expect(pkg.engines?.node).toBe(`${nvmrc}.x`);
});
