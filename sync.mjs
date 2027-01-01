// Copies the Starlight wiki from ../View-Assist-wiki/wiki-starlight and turns it into the preview.
// Usage: node sync.mjs   then commit and push. Edit the wiki there, not here: this overwrites src, public and scripts.
import fs from 'node:fs';
const from = '../View-Assist-wiki/wiki-starlight/', NAME = 'View-Assist-Preview';
for (const d of ['src', 'public', 'scripts']) {
  fs.rmSync(d, {recursive: true, force: true});
  fs.cpSync(from + d, d, {recursive: true});
}
for (const f of ['package.json', 'package-lock.json', '.gitignore']) fs.copyFileSync(from + f, f);

let c = fs.readFileSync(from + 'astro.config.mjs', 'utf8');
const swap = (a, b) => { if (c.split(a).length !== 2) throw Error('Expected exactly one: ' + a); c = c.replace(a, () => b); };
swap("const base = '/View-Assist';", `const base = '/${NAME}';`);
swap("      head: [\n", "      head: [\n        {tag: 'meta', attrs: {name: 'robots', content: 'noindex'}}, // preview only: keep it out of search engines\n");
swap("      components: {\n", "      components: {\n        Banner: './src/components/PreviewBanner.astro', // preview only\n");
fs.writeFileSync('astro.config.mjs', c);

fs.writeFileSync('src/components/PreviewBanner.astro', `---
import Default from '@astrojs/starlight/components/Banner.astro';
---

<div class="preview">This is a preview of the new View Assist wiki. <a href="https://dinki.github.io/View-Assist/">Go to the current wiki</a></div>
<Default />

<style>
  .preview { padding: 0.6rem 1rem; text-align: center; font-size: var(--sl-text-sm); background: #ffd166; color: #10212b; }
  .preview a { color: inherit; font-weight: 700; }
</style>
`);
console.log('Preview updated.');
