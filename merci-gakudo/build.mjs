// SSI（<!--#include virtual="..." -->）を展開して dist/ に静的 HTML を出力する
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = '.';
const OUT = 'dist';
const PARTS = /^(header|footer|meta|svg-icons)\.shtml$/;
const INC = /<!--#include\s+virtual="([^"]+)"\s*-->/g;
// 公開しないもの
const EXCLUDE = new Set(['dist', 'logs', 'node_modules', '.git', '.htaccess', '.htpasswd', 'build.mjs', 'CLOUDFLARE.md']);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const name of readdirSync(SRC)) {
  if (EXCLUDE.has(name) || name.startsWith('public_html') || name.endsWith('.shtml')) continue;
  cpSync(join(SRC, name), join(OUT, name), { recursive: true });
}

const expand = (file, depth = 0) => {
  if (depth > 5) throw new Error(`include が深すぎます: ${file}`);
  return readFileSync(join(SRC, file), 'utf8').replace(INC, (_, p) => expand(p.replace(/^\//, ''), depth + 1));
};

for (const f of readdirSync(SRC).filter((n) => n.endsWith('.shtml') && !PARTS.test(n))) {
  writeFileSync(join(OUT, f.replace(/\.shtml$/, '.html')), expand(f));
}
console.log('built ->', OUT);
