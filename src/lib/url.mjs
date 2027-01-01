// Adds the site's base address to a link within the wiki
export const url = (to) => {
  if (!to.startsWith('/')) return to;
  const [path, hash] = to.split('#');
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path + (/\.\w+$|\/$/.test(path) ? '' : '/') + (hash ? '#' + hash : '');
};
