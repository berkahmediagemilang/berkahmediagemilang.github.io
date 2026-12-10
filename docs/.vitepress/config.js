import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// Same BASE_PATH convention as vite.config.js and the deploy workflow.
// VitePress expects a leading and trailing slash.
const base = process.env.BASE_PATH || '/'

const GH = 'https://github.com/berkahmediagemilang/berkahmediagemilang.github.io'

const head = [
  ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
  ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
  [
    'link',
    {
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap',
      rel: 'stylesheet',
    },
  ],
]

const idNav = [
  { text: 'Untuk Semua', link: '/for-everyone/', activeMatch: '^/for-everyone/' },
  { text: 'Dokumentasi', link: '/docs/', activeMatch: '^/docs/' },
  { text: 'Halaman', link: '/pages/', activeMatch: '^/pages/' },
  { text: 'Riwayat', link: '/changelog/', activeMatch: '^/changelog/' },
]

const enNav = [
  { text: 'For Everyone', link: '/en/for-everyone/', activeMatch: '^/en/for-everyone/' },
  { text: 'Docs', link: '/en/docs/', activeMatch: '^/en/docs/' },
  { text: 'Pages', link: '/en/pages/', activeMatch: '^/en/pages/' },
  { text: 'Changelog', link: '/en/changelog/', activeMatch: '^/en/changelog/' },
]

const idDocsSidebar = [
  {
    text: 'Dokumentasi',
    items: [
      { text: 'Ringkasan', link: '/docs/' },
      { text: 'Mulai cepat', link: '/docs/quick-start' },
      { text: 'Peta panduan', link: '/docs/guide-overview' },
    ],
  },
  {
    text: 'Membangun & memelihara',
    items: [
      { text: 'Persiapan lokal', link: '/docs/guide-setup' },
      { text: 'Tugas umum', link: '/docs/how-to' },
      { text: 'Arsitektur', link: '/docs/architecture' },
      { text: 'Struktur proyek', link: '/docs/project-structure' },
      { text: 'Konfigurasi', link: '/docs/configuration' },
      { text: 'Sistem desain', link: '/docs/design-system' },
    ],
  },
  {
    text: 'Referensi',
    items: [
      { text: 'Multibahasa', link: '/docs/multilanguage' },
      { text: 'Animasi', link: '/docs/motion' },
      { text: 'Pemecahan masalah', link: '/docs/troubleshooting' },
      { text: 'Deployment', link: '/docs/deployment' },
      { text: 'Kontribusi', link: '/docs/guide-contributing' },
    ],
  },
  {
    text: 'Tautan terkait',
    items: [
      { text: 'Referensi halaman', link: '/pages/' },
      { text: 'Riwayat perubahan', link: '/changelog/' },
    ],
  },
]

const idPagesSidebar = [
  { text: 'Halaman', items: [{ text: 'Mulai dari sini', link: '/pages/' }] },
  {
    text: 'Perusahaan',
    items: [
      { text: 'Beranda', link: '/pages/home' },
      { text: 'Tentang kami', link: '/pages/about-us' },
      { text: 'Tim kami', link: '/pages/our-team' },
    ],
  },
  {
    text: 'Layanan & acara',
    items: [
      { text: 'Layanan', link: '/pages/services' },
      { text: 'Detail layanan', link: '/pages/service-detail' },
      { text: 'Acara', link: '/pages/event' },
      { text: 'Detail acara', link: '/pages/event-detail' },
      { text: 'Bandingkan', link: '/pages/compare' },
    ],
  },
  {
    text: 'Kontak & dukungan',
    items: [
      { text: 'Kontak', link: '/pages/contact' },
      { text: 'Bantuan', link: '/pages/help' },
      { text: 'Tanya jawab', link: '/pages/faq' },
      { text: 'Privasi', link: '/pages/privacy' },
      { text: 'Syarat', link: '/pages/terms' },
    ],
  },
  {
    text: 'Tautan terkait',
    items: [
      { text: 'Peta rute pengembang', link: '/docs/architecture' },
      { text: 'Perubahan terbaru', link: '/changelog/' },
    ],
  },
]

const idForEveryoneSidebar = [
  {
    text: 'Untuk Semua',
    items: [
      { text: 'Mulai dari sini', link: '/for-everyone/' },
      { text: 'Tentang BMG', link: '/for-everyone/about-bmg' },
      { text: 'Layanan kami', link: '/for-everyone/services' },
    ],
  },
  {
    text: 'Bekerja bersama',
    items: [
      { text: 'Bekerja dengan kami', link: '/for-everyone/working-with-us' },
      { text: 'Kontak & bantuan', link: '/for-everyone/contact-and-help' },
      { text: 'Hukum & privasi', link: '/for-everyone/legal-and-privacy' },
    ],
  },
  {
    text: 'Tautan terkait',
    items: [
      { text: 'Panduan per halaman', link: '/pages/' },
      { text: 'Dokumentasi pengembang', link: '/docs/' },
    ],
  },
]

const idChangelogSidebar = [
  {
    text: 'Riwayat',
    items: [{ text: 'Pekerjaan terbaru', link: '/changelog/' }],
  },
  {
    text: 'Tautan terkait',
    items: [
      { text: 'Beranda docs', link: '/' },
      { text: 'Dokumentasi pengembang', link: '/docs/' },
    ],
  },
]

const enDocsSidebar = [
  {
    text: 'Docs',
    items: [
      { text: 'Overview', link: '/en/docs/' },
      { text: 'Quick start', link: '/en/docs/quick-start' },
      { text: 'Guide map', link: '/en/docs/guide-overview' },
    ],
  },
  {
    text: 'Build & maintain',
    items: [
      { text: 'Local setup', link: '/en/docs/guide-setup' },
      { text: 'Common tasks', link: '/en/docs/how-to' },
      { text: 'Architecture', link: '/en/docs/architecture' },
      { text: 'Project structure', link: '/en/docs/project-structure' },
      { text: 'Configuration', link: '/en/docs/configuration' },
      { text: 'Design system', link: '/en/docs/design-system' },
    ],
  },
  {
    text: 'Reference',
    items: [
      { text: 'Multilanguage', link: '/en/docs/multilanguage' },
      { text: 'Motion', link: '/en/docs/motion' },
      { text: 'Troubleshooting', link: '/en/docs/troubleshooting' },
      { text: 'Deployment', link: '/en/docs/deployment' },
      { text: 'Contributing', link: '/en/docs/guide-contributing' },
    ],
  },
  {
    text: 'Related',
    items: [
      { text: 'Pages reference', link: '/en/pages/' },
      { text: 'Changelog', link: '/en/changelog/' },
    ],
  },
]

const enPagesSidebar = [
  { text: 'Pages', items: [{ text: 'Start here', link: '/en/pages/' }] },
  {
    text: 'Company',
    items: [
      { text: 'Home', link: '/en/pages/home' },
      { text: 'About us', link: '/en/pages/about-us' },
      { text: 'Our team', link: '/en/pages/our-team' },
    ],
  },
  {
    text: 'Services & events',
    items: [
      { text: 'Services', link: '/en/pages/services' },
      { text: 'Service detail', link: '/en/pages/service-detail' },
      { text: 'Event', link: '/en/pages/event' },
      { text: 'Event detail', link: '/en/pages/event-detail' },
      { text: 'Compare', link: '/en/pages/compare' },
    ],
  },
  {
    text: 'Contact & support',
    items: [
      { text: 'Contact', link: '/en/pages/contact' },
      { text: 'Help', link: '/en/pages/help' },
      { text: 'FAQ', link: '/en/pages/faq' },
      { text: 'Privacy', link: '/en/pages/privacy' },
      { text: 'Terms', link: '/en/pages/terms' },
    ],
  },
  {
    text: 'Related',
    items: [
      { text: 'Developer route map', link: '/en/docs/architecture' },
      { text: 'Recent changes', link: '/en/changelog/' },
    ],
  },
]

const enForEveryoneSidebar = [
  {
    text: 'For Everyone',
    items: [
      { text: 'Start here', link: '/en/for-everyone/' },
      { text: 'About BMG', link: '/en/for-everyone/about-bmg' },
      { text: 'Our services', link: '/en/for-everyone/services' },
    ],
  },
  {
    text: 'Working together',
    items: [
      { text: 'Working with us', link: '/en/for-everyone/working-with-us' },
      { text: 'Contact & help', link: '/en/for-everyone/contact-and-help' },
      { text: 'Legal & privacy', link: '/en/for-everyone/legal-and-privacy' },
    ],
  },
  {
    text: 'Related',
    items: [
      { text: 'Page-by-page guide', link: '/en/pages/' },
      { text: 'Developer documentation', link: '/en/docs/' },
    ],
  },
]

const enChangelogSidebar = [
  {
    text: 'Changelog',
    items: [{ text: 'Recent work', link: '/en/changelog/' }],
  },
  {
    text: 'Related',
    items: [
      { text: 'Docs home', link: '/en/' },
      { text: 'Developer docs', link: '/en/docs/' },
    ],
  },
]

export default withMermaid(
  defineConfig({
    base,
    lang: 'id',
    title: 'BMG Docs',
    description: 'Dokumentasi proyek website Berkah Media Gemilang (BMG)',
    head,

    themeConfig: {
      logo: '/logo.png',
      siteTitle: 'BMG Docs',
      socialLinks: [{ icon: 'github', link: GH }],
    },

    markdown: {
      container: {
        infoLabel: 'Info',
        tipLabel: 'Tips',
        warningLabel: 'Peringatan',
        dangerLabel: 'Bahaya',
        detailsLabel: 'Detail',
      },
    },

    locales: {
      root: {
        lang: 'id',
        label: 'Bahasa Indonesia',
        title: 'BMG Docs',
        description: 'Dokumentasi proyek website Berkah Media Gemilang (BMG)',
        themeConfig: {
          nav: idNav,
          sidebar: {
            '/docs/': idDocsSidebar,
            '/pages/': idPagesSidebar,
            '/for-everyone/': idForEveryoneSidebar,
            '/changelog/': idChangelogSidebar,
          },
          docFooter: { prev: 'Sebelumnya', next: 'Selanjutnya' },
          outline: { label: 'Di halaman ini' },
          langMenuLabel: 'Ganti bahasa',
          sidebarMenuLabel: 'Menu',
          returnToTopLabel: 'Kembali ke atas',
        },
      },
      en: {
        lang: 'en',
        label: 'English',
        link: '/en/',
        title: 'BMG Docs',
        description: 'Documentation for the Berkah Media Gemilang (BMG) website project',
        themeConfig: {
          nav: enNav,
          sidebar: {
            '/en/docs/': enDocsSidebar,
            '/en/pages/': enPagesSidebar,
            '/en/for-everyone/': enForEveryoneSidebar,
            '/en/changelog/': enChangelogSidebar,
          },
          docFooter: { prev: 'Previous', next: 'Next' },
          outline: { label: 'On this page' },
        },
      },
    },
  }),
)
