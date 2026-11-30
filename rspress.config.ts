import path from 'node:path'
import { defineConfig } from '@rspress/core'
import rspressPluginMermaid from 'rspress-plugin-mermaid'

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
  // Same mark and font pairing as the main site; the docs theme overrides in
  // docs/theme.css map the app's brand tokens onto Rspress variables.
  // Square PNG rasterised from public/favicon.svg with headless Chrome
  // (ffmpeg builds here lack librsvg); no aspect-ratio distortion.
  logo: { light: '/logo.png', dark: '/logo.png', width: 28, height: 28 },
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap',
        rel: 'stylesheet',
      },
    ],
  ],
  globalStyles: path.resolve('docs/theme.css'),
  plugins: [rspressPluginMermaid()],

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
