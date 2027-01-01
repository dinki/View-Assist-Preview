import {defineConfig} from 'astro/config';
import starlight from '@astrojs/starlight';
import {unified} from '@astrojs/markdown-remark';
import {buildSidebar} from './src/lib/sidebar.mjs';
import {forgivingMarkdown} from './src/lib/forgiving-markdown.mjs';

// Where the wiki lives. When you move to your own domain, change these two lines:
//   const site = 'https://your-domain.com';
//   const base = '/';
const site = 'https://dinki.github.io';
const base = '/View-Assist-Preview';

// Pages that are gone, and where their links go now. Keeps links from videos and Discord working.
const moved = {
  'docs/community-contributions/full-night-mode': 'docs/community-contributions',
  'blog': 'docs/intro',
  'blog/april2024-update': 'docs/intro',
  'blog/august2024-update': 'docs/intro',
  'blog/december2024-update': 'docs/intro',
  'blog/july2024-update': 'docs/intro',
  'blog/june2024-update': 'docs/intro',
  'blog/may2024-update': 'docs/intro',
  'blog/november2024-update': 'docs/intro',
  'blog/october2024-update': 'docs/intro',
  'blog/september2024-update': 'docs/intro',
  'docs/community-contributions/cc-sentences': 'docs/community-contributions',
  'docs/community-contributions/cc-sentences/album-slideshow': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-sentences/ask-wolfram': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-sentences/avatar_prompt_responses': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-sentences/calculations': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-sentences/conversions': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-sentences/currency-convertor': 'docs/extend-functionality/plugins',
  'docs/community-contributions/cc-tipsandtricks': 'docs/community-contributions',
  'docs/community-contributions/cc-tipsandtricks/full-night-mode': 'docs/community-contributions',
  'docs/community-contributions/cc-tipsandtricks/immich_clock_background': 'docs/view-assist-configuration/backgrounds',
  'docs/community-contributions/cc-views': 'docs/community-contributions',
  'docs/community-contributions/cc-views/clock-with-movement': 'docs/community-contributions',
  'docs/community-contributions/cc-views/slideshow': 'docs/community-contributions',
  'docs/community-contributions/cc-views/weatherdynamic': 'docs/community-contributions',
  'docs/developer-resources/custom-elements': 'docs/developer-resources',
  'docs/extend-functionality/sentences': 'docs/extend-functionality',
  'docs/extend-functionality/sentences/device-alerts': 'docs/extend-functionality/alerts',
  'docs/extend-functionality/sentences/get-sports-scores': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/search-wikipedia': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/show-webpage': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/sound-machine': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/spell-a-word': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/tell-me-a-joke': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/thank-you': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/travel-times-by-waze': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/sentences/view-calendar': 'docs/extend-functionality/voice-commands/calendar',
  'docs/extend-functionality/views': 'docs/extend-functionality',
  'docs/extend-functionality/views/alarm': 'docs/extend-functionality/voice-commands/timers',
  'docs/extend-functionality/views/alert': 'docs/extend-functionality/alerts',
  'docs/extend-functionality/views/calendar': 'docs/extend-functionality/voice-commands/calendar',
  'docs/extend-functionality/views/camera': 'docs/extend-functionality/voice-commands/cameras',
  'docs/extend-functionality/views/clock': 'docs/view-assist-configuration/display',
  'docs/extend-functionality/views/info': 'docs/extend-functionality',
  'docs/extend-functionality/views/intent': 'docs/extend-functionality',
  'docs/extend-functionality/views/list': 'docs/extend-functionality/voice-commands/lists',
  'docs/extend-functionality/views/locate': 'docs/extend-functionality/voice-commands/locate',
  'docs/extend-functionality/views/music': 'docs/extend-functionality/voice-commands/music',
  'docs/extend-functionality/views/sports': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/views/thermostat': 'docs/extend-functionality/voice-commands/thermostats',
  'docs/extend-functionality/views/weather': 'docs/extend-functionality/voice-commands/weather',
  'docs/extend-functionality/views/webpage': 'docs/extend-functionality/plugins',
  'docs/extend-functionality/voice-commands/moving-from-blueprints': 'docs/viewassist-setup/upgrading',
  'docs/view-assist-configuration/masterconfig-configuration': 'docs/view-assist-configuration',
  'docs/view-assist-configuration/masterconfig-configuration/dashboard-options': 'docs/view-assist-configuration/display',
  'docs/view-assist-configuration/masterconfig-configuration/default-options': 'docs/view-assist-configuration/advanced',
  'docs/view-assist-configuration/masterconfig-configuration/developer-options': 'docs/view-assist-configuration/advanced',
  'docs/view-assist-configuration/masterconfig-configuration/integration-options': 'docs/view-assist-configuration/advanced',
  'docs/view-assist-configuration/masterconfig-configuration/menu': 'docs/view-assist-configuration/display',
  'docs/view-assist-configuration/satellite-creation': 'docs/viewassist-setup/add-a-satellite',
  'docs/viewassist-setup/microphone-devices/vaca': 'docs/viewassist-setup/display-devices/vaca',
  'docs/wishlist': 'docs/community-contributions',
};
const root = base.replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  redirects: Object.fromEntries(Object.entries(moved).map(([from, to]) => [`/${from}`, `${root}/${to}/`])),
  markdown: {
    processor: unified({smartypants: false, remarkPlugins: [[forgivingMarkdown, {base: root}]]}),
  },
  integrations: [
    starlight({
      title: 'View Assist',
      description: 'The visual voice assistant for Home Assistant. Ready-made voice commands, answers on screen, private and easy to install. Works on displays and voice-only speakers.',
      logo: {light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', alt: ''},
      favicon: '/favicon.png',
      social: [
        {icon: 'discord', label: 'Discord', href: 'https://discord.gg/3WXXfGAf8T'},
        {icon: 'github', label: 'GitHub', href: 'https://github.com/dinki/View-Assist'},
      ],
      head: [
        {tag: 'meta', attrs: {name: 'robots', content: 'noindex'}}, // preview only: keep it out of search engines
        {tag: 'meta', attrs: {property: 'og:image', content: `${site}${root}/img/ViewAssist-social-card.png`}},
      ],
      customCss: ['@fontsource-variable/figtree', '@fontsource-variable/instrument-sans', './src/styles/custom.css'],
      components: {
        Banner: './src/components/PreviewBanner.astro', // preview only
        Hero: './src/components/Hero.astro',
        Footer: './src/components/Footer.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      sidebar: buildSidebar('docs'),
      credits: false,
    }),
  ],
});
