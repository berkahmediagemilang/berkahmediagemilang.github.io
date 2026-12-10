# Sistem desain

Gaya visual memakai Tailwind CSS 4 lewat plugin `@tailwindcss/vite`, ditambah lapisan stylesheet yang ditulis manual di `src/assets/css/`. Tidak ada konfigurasi PostCSS. Lihat [Konfigurasi](/docs/configuration) untuk cara plugin didaftarkan.

## Sekilas

| Hal | Lokasi |
| --- | --- |
| Token | `src/assets/css/tokens.css` (`@theme`) |
| Titik masuk | `src/index.css` |
| Komponen bersama | `src/components/ui.jsx` |
| Font | Google Fonts di `index.html` |
| Gaya animasi | `src/assets/css/animations.css` |

## Urutan impor

```css
@import "tailwindcss";
```

`src/index.css` lalu mengimpor stylesheet dalam urutan tetap agar token dan aturan dasar ada sebelum dipakai komponen:

```text
tokens → base → layout → typography → controls → surfaces
       → fallback → process → motion → docs → help → faq → chrome → animations
```

File komponen memakai `@layer components`; `chrome.css` dan `animations.css` sengaja tanpa layer agar menang atas gaya komponen.

## Token

| Grup | Nilai |
| --- | --- |
| Tinta | `--color-ink-950` `#060b17` sampai `--color-ink-600` `#1f2f52` |
| Netral | `--color-paper` `#f7f8fa`, `--color-line` `#e4e8f0`, `--color-muted` `#4a5568` |
| Brand | `--color-brand-500` `#2e6bec`, dengan gradasi 50–900 |
| Aksen | `--color-accent-500` `#3b82f6`, `--color-accent-600` `#1f5fe0` |
| Tipografi | `--font-sans` (Inter), `--font-display` (Sora), ukuran fluid display/h1/h2/h3/lead |
| Bentuk & layout | `--radius-xs` 6px sampai `--radius-pill` 999px; `--gutter`, `--section-y`, `--header-h` 72px |

Biru aksen adalah warna interaktif utama; biru brand dipakai untuk tautan dan aksi pada permukaan terang.

## Bagian bersama

`src/components/ui.jsx` menyediakan `Wrap`, `Eyebrow`, `ButtonLink`, `SectionHead`, `PageHero`, dan `Logo`. Kelas yang sering diulang antara lain `.wrap`, `.page-hero`, `.breadcrumb`, `.card`, `.chip`, `.icon-badge`, `.stat__value`, `.timeline`, `.help-tile`, `.faq-item`, dan `.doc-layout`.

`animations.css` mendefinisikan `rise`, `page-enter`, `menu-in`, dan `loader-spin`, plus blok `prefers-reduced-motion` yang mempersingkat durasi. Efek yang digerakkan JavaScript dijelaskan di [Animasi](/docs/motion).
