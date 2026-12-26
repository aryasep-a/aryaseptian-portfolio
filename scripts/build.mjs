import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'public');
const out = join(root, 'dist');

const errors = [];
const warnings = [];

if (!existsSync(src)) {
  console.error('build gagal: folder public/ tidak ada');
  process.exit(1);
}

// 1. Setiap referensi lokal di index.html harus punya file.
const html = readFileSync(join(src, 'index.html'), 'utf8');
const refs = new Set();
for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const v = m[1];
  if (/^(https?:)?\/\//.test(v) || v.startsWith('#') || v.startsWith('mailto:') || v.startsWith('data:')) continue;
  refs.add(v.split('?')[0].split('#')[0]);
}
for (const ref of [...refs].sort()) {
  if (ref === '/' ) continue;
  const p = join(src, ref);
  if (!existsSync(p)) errors.push(`aset lokal tidak ditemukan: ${ref}`);
}

// 2. CSS: cuma dua property yang butuh peringatan (url() tanpa file).
const css = readFileSync(join(src, 'styles.css'), 'utf8');
for (const m of css.matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/g)) {
  const u = m[1];
  if (/^(https?:)?\/\//.test(u) || u.startsWith('data:')) continue;
  if (!existsSync(join(src, u))) warnings.push(`url() di styles.css tidak ditemukan: ${u}`);
}

// 3. JS: cek sintaks dengan node --check.
const jsPath = join(src, 'script.js');
if (existsSync(jsPath)) {
  const { execSync } = await import('node:child_process');
  try {
    execSync(`node --check "${jsPath}"`, { stdio: 'pipe' });
  } catch {
    errors.push('script.js gagal parse (node --check)');
  }
} else {
  warnings.push('script.js tidak ada (site tetap jalan, tanpa interaksi)');
}

// 4. Build: bersihkan dist, salin public/.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true });

const files = readdirSync(out, { recursive: true }).filter((f) => statSync(join(out, f)).isFile());
const bytes = files.reduce((n, f) => n + statSync(join(out, f)).size, 0);

if (errors.length) {
  console.error('BUILD GAGAL:');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}

console.log(`build ok — ${files.length} file, ${(bytes / 1024).toFixed(1)} KB -> dist/`);
for (const w of warnings) console.warn('  peringatan: ' + w);