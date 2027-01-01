import {defineCollection} from 'astro:content';
import {docsLoader} from '@astrojs/starlight/loaders';
import {docsSchema} from '@astrojs/starlight/schema';
import {pageInfo} from './lib/pages.mjs';

// Starlight normally refuses to build if a page has no title. This fills one in instead.
const loader = docsLoader();
const forgivingLoader = {
  ...loader,
  load: (context) => loader.load({
    ...context,
    parseData: (page) => context.parseData(page.data.title || !page.filePath ? page : {...page, data: {...page.data, title: pageInfo(page.filePath).title}}),
  }),
};

export const collections = {
  docs: defineCollection({loader: forgivingLoader, schema: docsSchema()}),
};
