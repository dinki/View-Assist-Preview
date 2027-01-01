import fs from 'node:fs';
import path from 'node:path';
import {CONTENT} from './pages.mjs';

const isPage = (f) => ['.md', '.mdx'].find((x) => fs.existsSync(f + x)) || ['index.md', 'index.mdx'].find((x) => fs.existsSync(path.join(f, x)));

// Lets pages link to each other by file name (./timers.md), adds the site's base address to links
// that start with "/", and turns a missing picture into a warning instead of a failed build.
export function forgivingMarkdown({base}) {
  return (tree, file) => {
    const from = file.path && path.resolve(file.path);
    if (!from) return;
    const warn = (msg) => console.warn(`\x1b[33m[wiki] ${path.relative(CONTENT, from).replace(/\\/g, '/')}: ${msg}\x1b[0m`);

    const link = (url) => {
      if (/^([a-z][a-z+.-]*:|\/\/|#)/i.test(url) || !url) return url;
      const [, target, rest] = url.match(/^([^?#]*)(.*)$/);
      if (target.startsWith('/')) return base + (/\.\w+$|\/$/.test(target) ? target : `${target}/`) + rest;
      const bare = decodeURI(target).replace(/\.mdx?$/, '').replace(/\/$/, '');
      const here = path.dirname(from);
      // Links without .md were written relative to the page's web address, which for an index page is one folder up
      const found = [path.resolve(here, bare), path.resolve(here, '..', bare)].find(isPage);
      if (!found) { warn(`link to a page that doesn't exist: ${url}`); return url; }
      const slug = path.relative(CONTENT, found).replace(/\\/g, '/').replace(/(^|\/)index$/, '').toLowerCase();
      return `${base}/${slug}/${rest}`;
    };

    // A "# Heading" at the very top is the page title, which Starlight already shows
    const first = tree.children.findIndex((n) => n.type !== 'yaml' && n.type !== 'mdxjsEsm');
    if (tree.children[first]?.type === 'heading' && tree.children[first].depth === 1) tree.children.splice(first, 1);

    const walk = (node) => {
      if (node.type === 'link' || node.type === 'definition') node.url = link(node.url);
      if (node.type === 'image') {
        if (node.url.startsWith('/') && !node.url.startsWith('//')) node.url = base + node.url;
        else if (!/^([a-z]+:|\/\/)/i.test(node.url) && !fs.existsSync(path.resolve(path.dirname(from), decodeURI(node.url)))) {
          warn(`missing picture: ${node.url}`);
          Object.assign(node, {type: 'text', value: `[missing picture: ${node.alt || node.url}]`});
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
