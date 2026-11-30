# Pengenalan

BMG (Berkah Media Gemilang) adalah event planner dan creative agency di Bandung. Website ini berfungsi sebagai company profile yang menampilkan layanan, portofolio acara, tim, serta informasi kontak, dan tersedia dalam tiga bahasa: Bahasa Indonesia, Inggris, dan Mandarin.

## Ringkasan teknis

| Aspek | Pilihan yang dipakai |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 8 dengan plugin React dan Tailwind CSS |
| Styling | Tailwind CSS 4, tanpa berkas konfigurasi PostCSS |
| Animasi | `motion/react`, `react-countup`, `react-fast-marquee` |
| Dokumentasi | Rspress 2, sumber di `docs/`, hasil build di `doc_build/` |
| Deploy | GitHub Pages lewat GitHub Actions |

Versi yang terpasang secara lokal: Node v22.20.0 dan npm 10.9.3. Untuk Rspress, rentang Node yang didukung adalah `^20.19 || >=22.12`.

## Gambaran aplikasi

Entri aplikasi ada di `src/main.jsx`. Komponen ini merender `LanguageProvider` dan `RouterProvider` di dalam `StrictMode`. `LanguageProvider` mengelola bahasa aktif, sementara router menentukan halaman mana yang ditampilkan.

Rute dibuat dengan `createBrowserRouter` di `src/app/router.jsx` dan menggunakan `basename` dari `import.meta.env.BASE_URL`. Nilainya `/` saat pengembangan lokal dan `/<nama-repo>/` saat dipublish sebagai project site GitHub Pages. Setiap halaman dimuat secara lazy sehingga konten dan terjemahannya masuk ke chunk masing-masing.

## Sumber konten

- Katalog layanan di `src/data/services.js` berisi enam layanan.
- Katalog acara di `src/data/events.js` berisi 15 acara beserta kategori, tanggal, dan lokasi.
- Teks antarmuka berada di 15 bundle per bahasa di `src/i18n/locale/{id,en,zh}/`.
- Field katalog yang berbentuk objek `{ id, en, zh }` dipilih dengan helper `localized()` dari `src/data/localized.js`.

## Arsip desain lama

Folder `classic/` berisi situs sebelum redesign dan sengaja tidak ikut masuk repositori (gitignored). Folder ini hanya dibangun dalam CI apabila tersedia. Halaman [perbandingan](/pages/compare) di aplikasi menampilkan versi lama dan versi saat ini berdampingan melalui iframe.

## Panduan dokumentasi

Halaman dokumentasi ditulis dalam Markdown Rspress. Tautan internal memakai jalur relatif dari akar dokumentasi tanpa awalan `/id`, misalnya `/introduction` atau `/pages/event`. Lihat [Memulai](/getting-started) untuk perintah yang tersedia.
