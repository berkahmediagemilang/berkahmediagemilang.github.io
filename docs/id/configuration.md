# Konfigurasi

## Script dan dependensi

`package.json` memuat script pengembangan (`dev`, `dev:classic`, `tunnel`), build (`build`, `build:classic`, `build:all`), `preview`, `lint`, serta tiga script dokumentasi (`docs:dev`, `docs:build`, `docs:preview`). Daftar lengkap dan cara pakainya ada di [Memulai](/getting-started).

Dependensi utama: `react` dan `react-dom` `^19.2.8` (teresolusi 19.3.0), `react-router-dom` `^7.18.5`, `vite` `^8.3.0` (teresolusi 8.3.4), `tailwindcss` dan `@tailwindcss/vite` `^4.3.5`, `oxlint` `^1.81.0` (teresolusi 1.87.0), `lucide-react`, `motion`, `simple-icons`, `react-phone-number-input`, `react-countup`, dan `react-fast-marquee`.

Paket `postcss` `^8.5.32` dan `autoprefixer` `^10.6.2` memang terpasang, tetapi **tidak dipakai**: tidak ada berkas konfigurasi PostCSS. Pemrosesan CSS sepenuhnya ditangani plugin Tailwind untuk Vite.

## Vite

`vite.config.js` mengatur:

| Bagian | Nilai |
| --- | --- |
| `base` | `process.env.BASE_PATH || '/'`; workflow Pages mengirim `/` untuk situs `.github.io` atau `/<repo>/` untuk project site |
| `plugins` | `react()` dan `tailwindcss()` |
| `resolve.alias` | `@` menunjuk ke `./src` |
| `build.rolldownOptions.output.codeSplitting.groups` | enam grup vendor: react (prioritas 40), phone (37), motion (30), widgets (25), icons (20), shared (10) |
| `server.allowedHosts` / `preview.allowedHosts` | domain ngrok: `.ngrok-free.app`, `.ngrok-free.dev`, `.ngrok.app`, `.ngrok.dev`, `.ngrok.io` |

Penulisan titik di awal domain mengizinkan domain itu beserta subdomainnya. Nama grup pada `codeSplitting` berupa jalur, sehingga setiap pustaka masuk ke direktori `vendor/` tersendiri. Chunk halaman hasil `React.lazy()` sengaja tidak digabungkan.

## Metadata HTML

`index.html` memakai `<html lang="id" data-type="service">` dan menetapkan:

- favicon `/favicon.ico` dengan `type="image/x-icon"` dan `theme-color` `#0b1220`;
- meta `page-type=service` serta `site-kind=other`;
- judul `BMG | Berkah Media Gemilang` dan deskripsi layanan di Bandung;
- tag Open Graph dengan gambar dari Unsplash serta `twitter:card` berupa `summary_large_image`;
- font Google Fonts Inter (400/500/600/700) dan Sora (600/700/800).

Nilai `lang` di sini adalah nilai awal; `LanguageProvider` memperbaruinya saat pengguna mengganti bahasa.

## Rspress

Konfigurasi dokumentasi berada di `rspress.config.ts` di akar proyek dan dipanggil oleh `rspress dev/build docs`. Lokale default adalah `id`, dengan berkas di `docs/id/` yang dilayani tanpa prefiks. Lokale `en` berada di `docs/en/` dan dilayani pada `/en/`. Hasil build ditulis ke `doc_build/`.

Semua halaman dokumentasi memakai Markdown biasa. Halaman beranda dokumentasi memakai frontmatter `pageType: home` beserta blok `hero` dan `features`; penulisan lama `layout: home` tidak dipakai lagi. Lihat [beranda dokumentasi](/).
