import fs from 'node:fs';
import path from 'node:path';
import {CONTENT, pageInfo} from './pages.mjs';

// Builds the left hand menu from the folders, so a new page shows up by itself.
// A folder takes its name and position from its index.md.
export function buildSidebar(dir) {
  const items = [];
  for (const entry of fs.readdirSync(path.join(CONTENT, dir), {withFileTypes: true})) {
    const rel = `${dir}/${entry.name}`, full = path.join(CONTENT, rel);
    if (entry.isDirectory()) {
      const inside = buildSidebar(rel);
      const index = ['index.md', 'index.mdx'].map((n) => path.join(full, n)).find((f) => fs.existsSync(f));
      const info = index ? pageInfo(index) : {label: entry.name.replace(/[-_]/g, ' '), order: Infinity};
      if (info.hidden) continue;
      const overview = index && {label: inside.length ? 'Overview' : info.label, slug: rel.toLowerCase()};
      if (inside.length) items.push({...info, name: entry.name, item: {label: info.label, collapsed: true, items: [overview, ...inside].filter(Boolean)}});
      else if (index) items.push({...info, name: entry.name, item: overview});
    } else if (/\.mdx?$/.test(entry.name) && !/^index\./.test(entry.name)) {
      const info = pageInfo(full);
      if (!info.hidden) items.push({...info, name: entry.name, item: {label: info.label, slug: rel.replace(/\.mdx?$/, '').toLowerCase()}});
    }
  }
  return items
    .sort((a, b) => (a.order === b.order ? a.name.localeCompare(b.name) : a.order - b.order))
    .map((i) => i.item);
}
