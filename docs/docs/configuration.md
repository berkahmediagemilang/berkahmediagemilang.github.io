# Konfigurasi

Semua perintah aplikasi ada di `package.json`; pengaturan dokumentasi ada di `docs/.vitepress/config.js`. Halaman ini mencatat fungsi tiap pengaturan, bukan cara menjalankan perintah umum — untuk itu lihat [Mulai cepat](/docs/quick-start).

## Script

| Script | Perintah |
| --- | --- |
| `dev` | `vite` |
| `dev:classic` | `vite --config classic/vite.config.js` |
| `tunnel` | `ngrok http 5173` |
| `build` | `vite build` |
| `build:classic` | `vite build --config classic/vite.config.js` |
| `build:all` | `npm run build:classic && npm run build` |
| `lint` | `oxlint` |
| `preview` | `vite preview` |
| `docs:dev` / `docs:build` / `docs:preview` | `vitepress dev|build|preview docs` |

## Dependensi sekilas

| Paket | Versi dinyatakan |
| --- | --- |
| `react`, `react-dom` | `^19.2.8` |
| `react-router-dom` | `^7.18.5` |
| `vite` | `^8.3.0` |
| `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` |
| `@vitejs/plugin-react` | `^6.1.1` |
| `oxlint` | `^1.81.0` |
| `motion` | `^14.10.1` |
| `lucide-react`, `simple-icons` | `^1.70.0`, `^16.37.0` |
| `react-phone-number-input`, `react-countup`, `react-fast-marquee` | `^3.4.18`, `^6.5.3`, `^1.6.5` |
| `vitepress`, `vitepress-plugin-mermaid`, `mermaid` | `^1.6.4` |

`postcss` dan `autoprefixer` terpasang tetapi tidak dipakai: proyek ini tidak punya konfigurasi PostCSS.

## Vite

`vite.config.js` mengekspor `defineConfig` dengan `base: process.env.BASE_PATH || '/'`, plugin `react()` dan `tailwindcss()`, alias `@` ke `src/`, serta domain ngrok di `server.allowedHosts` dan `preview.allowedHosts`.

Pemecahan kode Rolldown menentukan enam grup vendor. Prioritas lebih tinggi menang saat aturan tumpang tindih; chunk `React.lazy()` per halaman tetap terpisah.

| Grup | Prioritas | Cocok dengan |
| --- | --- | --- |
| `vendor/react` | 40 | react, react-dom, react-router, react-router-dom, scheduler |
| `vendor/phone` | 37 | react-phone-number-input, libphonenumber-js, input-format, classnames |
| `vendor/motion` | 30 | motion, motion-dom, motion-utils, framer-motion |
| `vendor/widgets` | 25 | react-fast-marquee, react-countup |
| `vendor/icons` | 20 | lucide-react, simple-icons |
| `vendor/shared` | 10 | paket `node_modules` sisanya |

## Metadata HTML

`index.html` menetapkan `<html lang="id" data-type="service">`, judul `BMG | Berkah Media Gemilang`, deskripsi, warna tema `#0b1220`, favicon, gambar OG, dan kartu Twitter `summary_large_image`. Inter dan Sora dimuat dari Google Fonts. Tidak ada judul atau deskripsi per rute yang disuntikkan saat runtime.

## VitePress

`docs/.vitepress/config.js` mengarahkan VitePress ke `docs/`, dengan `lang: 'id'`, dua lokal (`id`, `en`), plugin Mermaid, dan hasil build di `docs/.vitepress/dist/`. Tautan internal Bahasa Indonesia memakai jalur tanpa prefiks. Dokumentasi tidak dipublikasikan oleh workflow Pages; lihat [Deployment](/docs/deployment).
