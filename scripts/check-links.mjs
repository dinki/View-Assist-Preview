// Runs after every build. Lists broken links and missing pictures, but never stops the build.
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve('dist');
const base = fs.readFileSync('astro.config.mjs', 'utf8').match(/^const base = '(.*?)\/?';/m)[1];
const pages = fs.readdirSync(dist, {recursive: true}).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((p) => [path.join(dist, p), fs.readFileSync(path.join(dist, p), 'utf8')]));
const ids = new Map([...html].map(([f, h]) => [f, new Set([...h.matchAll(/\sid=(?:"([^"]*)"|([^\s>]+))/g)].map((m) => m[1] ?? m[2]))]));
const problems = new Set();
let checked = 0;
for (const [file, h] of html) {
  const page = '/' + path.relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  for (const m of h.matchAll(/<(a|img)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    const url = m[2].replace(/&amp;/g, '&').replace(/&#38;/g, '&');
    if (/^([a-z][a-z+.-]*:|\/\/)/i.test(url)) continue;
    checked++;
    const u = new URL(url, 'http://x' + base + page), at = decodeURIComponent(u.pathname);
    if (!at.startsWith(base + '/') && at !== base) { problems.add(`${page} -> ${url} (outside the wiki)`); continue; }
    const t = path.join(dist, at.slice(base.length));
    const target = [t, path.join(t, 'index.html'), t + '.html'].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    if (!target) problems.add(`${page} -> ${url}`);
    else if (u.hash.length > 1 && ids.has(target) && !ids.get(target).has(decodeURIComponent(u.hash.slice(1)))) problems.add(`${page} -> ${url} (no such heading)`);
  }
}
console.log(`\nChecked ${checked} links and pictures on ${pages.length} pages: ${problems.size ? problems.size + ' to fix' : 'all good'}`);
for (const p of problems) console.log('  ' + p);
