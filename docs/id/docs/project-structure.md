# Struktur proyek

Halaman ini membantu menemukan file. Hanya pohon sumber yang tersimpan di git yang dijelaskan; situs arsip `classic/` masuk gitignore.

## Sekilas

```text
.
├── src/                     Sumber aplikasi
│   ├── app/router.jsx       Definisi rute
│   ├── layouts/             MainLayout (header, outlet, footer)
│   ├── pages/               Satu komponen per rute
│   ├── components/          UI dan elemen bersama
│   ├── data/                Katalog dan helper lokalisasi
│   ├── i18n/                Provider, switcher, hook, 15 bundle per lokal
│   ├── assets/css/          Token dan stylesheet per domain
│   ├── index.css            Entry Tailwind dan urutan impor
│   └── main.jsx             Root React
├── public/                  File statis (logo, favicon, HTML lama)
├── docs/id/                 Docs Indonesia, dilayani di /
├── docs/en/                 Docs Inggris, dilayani di /en/
├── rspress.config.ts        Konfigurasi dokumentasi
├── vite.config.js           Konfigurasi aplikasi
└── .github/workflows/       Workflow deployment Pages
```

## Folder sumber

| Folder | Isi |
| --- | --- |
| `src/app/` | `router.jsx`, berisi semua rute dan impor lazy-nya |
| `src/layouts/` | `MainLayout.jsx`: tautan skip, header, outlet `Suspense`, footer, pengaturan scroll |
| `src/pages/` | Home, AboutUs, OurTeam, Services, ServiceDetail, Event, EventDetail, Compare, Contact, Help, FAQ, PrivacyPolicy, TermsCondition, NotFound |
| `src/components/` | `ui.jsx`, `SiteChrome.jsx`, `Footer.jsx`, `AnimatedCounter.jsx`, `ProcessStepper.jsx`, `RouteFallback.jsx` |
| `src/data/` | `services.js`, `events.js`, `localized.js`; folder `event/` hanya berisi `.gitkeep` |
| `src/i18n/` | `language.js`, `LanguageProvider.jsx`, `LanguageSwitcher.jsx`, `useStrings.js`, `locale/{id,en,zh}/` |
| `src/assets/css/` | Token, base, layout, typography, controls, surfaces, fallback, process, motion, docs, help, faq, chrome, animations |

Tiap folder lokal punya 15 bundle: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, dan terms.

## Tata letak dokumentasi

| Folder | Pembaca |
| --- | --- |
| `docs/id/for-everyone/` | Pembaca umum; tanpa kode |
| `docs/id/docs/` | Pengembang yang mengerjakan kode |
| `docs/id/pages/` | Satu catatan per rute aplikasi |
| `docs/id/changelog/` | Pekerjaan pengembangan terbaru |

`docs/en/` mencerminkan struktur yang sama. Bahasa Indonesia dilayani tanpa prefiks dan Inggris di `/en/`; lihat [Konfigurasi](/docs/configuration).

:::info
Arsip `classic/` memang sengaja masuk gitignore. Workflow deploy hanya membangunnya jika folder itu ada di lokal, dan halaman [Bandingkan](/pages/compare) menampilkannya berdampingan dengan situs saat ini.
:::

## Menemukan sebuah halaman

Mulai dari tabel rute di [Arsitektur](/docs/architecture), lalu buka file di `src/pages/`. Untuk kepemilikan naskah dan data, gunakan catatan yang sesuai di [Halaman](/pages/).
