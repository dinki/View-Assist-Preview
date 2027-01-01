import fs from 'node:fs';
import path from 'node:path';

export const CONTENT = path.resolve('src/content/docs');

const unquote = (s) => s?.trim().replace(/^(["'])(.*)\1$/, '$2');

/** Title, menu label and menu position of a page. A page without a title uses its first "# Heading", or else its file name. */
export function pageInfo(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const head = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const body = text.slice(head ? head.length + 8 : 0).trimStart();
  const name = path.basename(file).replace(/\.mdx?$/, '');
  const fallback = (name === 'index' ? path.basename(path.dirname(file)) : name).replace(/[-_]/g, ' ');
  const title = unquote(head.match(/^title:(.+)$/m)?.[1]) || body.match(/^# (.+)/)?.[1].trim() || fallback[0].toUpperCase() + fallback.slice(1);
  const sidebar = head.match(/^sidebar:\n((?:[ \t]+.*\n?)+)/m)?.[1] ?? '';
  return {
    title,
    label: unquote(sidebar.match(/^\s+label:(.+)$/m)?.[1]) || title,
    order: Number(sidebar.match(/^\s+order:(.+)$/m)?.[1] ?? Infinity),
    hidden: /^\s+hidden:\s*true/m.test(sidebar),
  };
}
