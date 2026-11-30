# Struktur proyek

Peta singkat direktori yang dipakai aplikasi dan dokumentasi:

```text
project_BMG/
├── index.html                 metadata dasar halaman dan font
├── vite.config.js             base path, plugin, alias, chunking, allowedHosts
├── rspress.config.ts          konfigurasi dokumentasi Rspress
├── package.json               script dan dependensi
├── public/                    aset statis (favicon, logo, halaman lama)
├── src/
│   ├── main.jsx               entri React: StrictMode + provider + router
│   ├── index.css              titik impor seluruh CSS aplikasi
│   ├── app/
│   │   └── router.jsx         createBrowserRouter dan daftar rute lazy
│   ├── layouts/
│   │   └── MainLayout.jsx     skip link, header, Suspense, footer, scroll
│   ├── pages/                 satu komponen per halaman
│   ├── components/            UI bersama, chrome, animasi, fallback
│   ├── data/                  katalog layanan, acara, dan helper lokalisasi
│   ├── i18n/                  provider, hook, switcher, bundle bahasa
│   └── assets/css/            token, base, layout, komponen, animasi
├── docs/
│   ├── id/                    dokumentasi Bahasa Indonesia (tanpa prefiks)
│   └── en/                    dokumentasi Inggris (dilayani di /en/)
├── .github/workflows/
│   └── deploy.yml             build dan deploy ke GitHub Pages
└── classic/                   arsip pra-redesign, gitignored
```

## Kode aplikasi

| Folder | Isi utama |
| --- | --- |
| `src/app/` | Definisi rute. Setiap halaman memakai `lazy(() => import('@/pages/...'))`, kecuali redirect `/portfolio`. |
| `src/layouts/` | `MainLayout` yang membungkus semua halaman: tautan lompat, `SiteHeader`, `Suspense`, `Outlet`, dan `Footer`. |
| `src/pages/` | `Home`, `AboutUs`, `OurTeam`, `Services`, `ServiceDetail`, `Event`, `EventDetail`, `Compare`, `Contact`, `Help`, `FAQ`, `PrivacyPolicy`, `TermsCondition`, dan `NotFound`. |
| `src/components/` | `ui.jsx` (Wrap, Eyebrow, ButtonLink, SectionHead, PageHero, Logo), `SiteChrome.jsx`, `Footer.jsx`, `AnimatedCounter.jsx`, `ProcessStepper.jsx`, dan `RouteFallback.jsx`. |
| `src/data/` | `services.js` (enam layanan), `events.js` (15 acara), dan `localized.js` (pemilih field `{ id, en, zh }`). |
| `src/i18n/` | `language.js`, `LanguageProvider.jsx`, `LanguageSwitcher.jsx`, `useStrings.js`, serta bundle di `locale/id`, `locale/en`, `locale/zh`. |
| `src/assets/css/` | `tokens.css`, `base.css`, `layout.css`, `typography.css`, `controls.css`, `surfaces.css`, `fallback.css`, `process.css`, `motion.css`, `docs.css`, `help.css`, `faq.css`, `chrome.css`, dan `animations.css`. |

Alias `@` pada Vite dan Rspress menunjuk ke `src/`, sehingga impor seperti `@/pages/Home.jsx` dapat dipakai konsisten.

## Dokumentasi dan arsip

`docs/id/` adalah sumber dokumentasi bahasa Indonesia dan dilayani tanpa prefiks URL. `docs/en/` berisi padanan bahasa Inggris pada `/en/`. Hasil build dokumentasi berada di `doc_build/`, terpisah dari hasil build aplikasi di `dist/`.

Folder `classic/` adalah arsip situs lama yang tidak di-commit. Jika tersedia, folder itu dibangun terpisah dan dibuka oleh halaman [perbandingan](/pages/compare) pada jalur `/classic/#/<route>`.
