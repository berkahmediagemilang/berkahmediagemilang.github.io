# Styling

## Tailwind CSS 4

Styling memakai Tailwind CSS 4 melalui plugin `@tailwindcss/vite` yang terdaftar di `vite.config.js`. Berkas utama `src/index.css` diawali `@import "tailwindcss";`. Tidak ada `tailwind.config.*` maupun konfigurasi PostCSS dalam proyek ini.

## Urutan impor CSS

`src/index.css` mengimpor berkas di `src/assets/css/` dengan urutan berikut:

| Urutan | Berkas | Peran |
| --- | --- | --- |
| 1 | `tokens.css` | Variabel tema, warna, tipografi, radius, bayangan |
| 2 | `base.css` | Reset dan gaya dasar elemen |
| 3 | `layout.css`, `typography.css` | Kerangka halaman dan skala teks |
| 4 | `controls.css`, `surfaces.css` | Tombol, input, kartu, permukaan |
| 5 | `fallback.css`, `process.css`, `motion.css` | Fallback, stepper proses, animasi modal dan 404 |
| 6 | `docs.css`, `help.css`, `faq.css` | Halaman bantuan, kartu bantuan, akordeon FAQ |
| 7 | `chrome.css`, `animations.css` | Header/footer dan keyframes, sengaja tanpa lapisan |

Sebagian besar berkas komponen membuka blok `@layer components` sendiri. Aturan utilitas Tailwind tetap menang atas gaya di lapisan tersebut. `chrome.css` dan `animations.css` sengaja dibiarkan tanpa lapisan agar berada di atas komponen.

## Token desain

`tokens.css` mendefinisikan token warna dan ukuran di dalam blok `@theme`. Nilai yang paling sering dipakai:

| Token | Nilai |
| --- | --- |
| `--color-ink-950` | `#060b17` |
| `--color-ink-900` | `#0b1220` |
| `--color-paper` | `#f7f8fa` |
| `--color-brand-500` | `#2e6bec` |
| `--color-accent-500` | `#3b82f6` |
| `--color-accent-600` | `#1f5fe0` |

Skala tipografi memakai `clamp()` (`--text-display`, `--text-h1`, `--text-h2`, `--text-h3`, `--text-lead`), demikian pula `--gutter` dan `--section-y` untuk jarak. Font utama adalah Inter untuk teks dan Sora untuk judul, keduanya dimuat dari Google Fonts di `index.html`.

## Komponen bersama

`src/components/ui.jsx` menyediakan `Wrap`, `Eyebrow`, `ButtonLink`, `SectionHead`, `PageHero`, dan `Logo`. Kelas yang dipakai berulang antara lain `.wrap`, `.section-head`, `.page-hero`, `.breadcrumb`, `.display-2`, `.h2`, dan `.lead`. `Logo` menampilkan berkas `/bmg-logo.jpg` dari folder `public/`.

Halaman dalam memakai `PageHero` agar judul, breadcrumb, dan foto sampul konsisten. Bagian gelap memakai varian `section--dark`, sementara tombol memakai varian `primary`, `accent`, `outline`, dan `outlineLight`.

## Gerak dan aksesibilitas

`animations.css` berisi keyframes `rise`, `page-enter`, `menu-in`, dan `loader-spin`. Blok `@media (prefers-reduced-motion: reduce)` mematikan hampir seluruh animasi dan transisi ketika pengguna meminta pengurangan gerak. Komponen React juga memeriksa `useReducedMotion()` sebelum menjalankan animasi; lihat [Fitur: animasi](/features/motion).
