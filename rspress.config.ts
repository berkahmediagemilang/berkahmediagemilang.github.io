import { defineConfig } from '@rspress/core'

// Match the BASE_PATH convention used by vite.config.js and the deploy
// workflow. Rspress requires both a leading and a trailing slash.
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  // Indonesian is the default locale: its files live in docs/id/ but are
  // served without an /id prefix. English lives in docs/en/ at /en/.
  root: 'docs',
  base,
  lang: 'id',
  outDir: 'doc_build',
  siteOrigin: 'https://berkahmediagemilang.github.io',

  title: 'BMG Docs',
  description: 'Dokumentasi proyek website Berkah Media Gemilang (BMG)',
  locales: [
    {
      lang: 'id',
      label: 'Bahasa Indonesia',
      title: 'BMG Docs',
      description: 'Dokumentasi proyek website Berkah Media Gemilang (BMG)',
    },
    {
      lang: 'en',
      label: 'English',
      title: 'BMG Docs',
      description: 'Documentation for the Berkah Media Gemilang (BMG) website project',
    },
  ],

  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/berkahmediagemilang/berkahmediagemilang.github.io',
      },
    ],
  },
})
