// Pre-deploy checks: every local file referenced by the HTML pages exists,
// every JavaScript file parses, and no NDA client name or link slips back in.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

let failed = false;
const fail = (msg) => { console.error('✗ ' + msg); failed = true; };
const ok = (msg) => console.log('✓ ' + msg);

for (const page of ['index.html', '404.html']) {
  const html = readFileSync(page, 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!existsSync('.' + ref)) fail(`${page} references missing file ${ref}`);
  }
  ok(`${page}: ${refs.length} local references checked`);
}

for (const file of readdirSync('js').filter((f) => f.endsWith('.js'))) {
  try { execFileSync(process.execPath, ['--check', 'js/' + file]); ok(`js/${file} parses`); }
  catch (e) { fail(`js/${file} has a syntax error\n${e.stderr}`); }
}

const blocked = [/gargi/i, /gargibypng/i];
for (const file of ['index.html', ...readdirSync('js').map((f) => 'js/' + f)]) {
  const text = readFileSync(file, 'utf8');
  for (const re of blocked) if (re.test(text)) fail(`${file} mentions an NDA client (${re})`);
}
ok('no NDA client names found');

if (failed) process.exit(1);
console.log('All checks passed.');
