import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { buildCatalog } from './build-catalog.mjs';
import { renderFullReference, renderIndex } from './catalog-format.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const tscBin = require.resolve('typescript/bin/tsc');

rmSync(resolve(root, 'dist'), { recursive: true, force: true });
mkdirSync(resolve(root, 'dist'), { recursive: true });
execFileSync(process.execPath, [tscBin, '-p', resolve(root, 'tsconfig.json')], { stdio: 'inherit' });
execFileSync(process.execPath, [tscBin, '-p', resolve(root, 'tsconfig.cjs.json')], { stdio: 'inherit' });

const cjsDir = resolve(root, 'dist/cjs');
writeFileSync(resolve(cjsDir, 'package.json'), '{"type":"commonjs"}\n');
for (const name of readdirSync(cjsDir)) {
  if (!name.endsWith('.js')) continue;
  const filePath = resolve(cjsDir, name);
  const content = readFileSync(filePath, 'utf8');
  const match = content.match(/^("use strict";\r?\n)(['"]use client['"];\r?\n)/);
  if (match) {
    writeFileSync(filePath, `${match[2]}${match[1]}${content.slice(match[0].length)}`);
  }
}

cpSync(resolve(root, 'src/tokens.css'), resolve(root, 'dist/tokens.css'));
writeFileSync(resolve(root, 'dist/components.css'), ['sizing.css', 'components.css', 'primitives.css', 'fields.css', 'overlays.css', 'display.css'].map(name => readFileSync(resolve(root, 'src', name), 'utf8').trimEnd()).join('\n\n') + '\n');

const catalog = buildCatalog(root);
writeFileSync(resolve(root, 'dist/catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
writeFileSync(resolve(root, 'llms.txt'), renderIndex(catalog));
writeFileSync(resolve(root, 'llms-full.txt'), renderFullReference(catalog));
