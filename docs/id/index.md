---
pageType: home
hero:
  name: BMG Docs
  text: Dokumentasi Proyek Berkah Media Gemilang
  tagline: Website company profile event planner dan creative agency asal Bandung, dalam tiga bahasa.
  actions:
    - theme: brand
      text: Mulai dari sini
      link: /getting-started
    - theme: alt
      text: Pengenalan proyek
      link: /introduction
features:
  - title: Tiga bahasa, satu codebase
    details: Bahasa Indonesia, Inggris, dan Mandarin memakai bundle teks per halaman. Preferensi disimpan di localStorage.
  - title: Rute lazy dan arsip acara
    details: Setiap halaman dikirim sebagai chunk tersendiri, dengan katalog 15 acara dan enam layanan bersama.
  - title: React 19, Vite 8, Tailwind 4
    details: React Router 7 untuk navigasi, Tailwind CSS 4 lewat plugin Vite, serta Rspress untuk dokumentasi.
---

# Dokumentasi BMG

Dokumentasi ini menjelaskan kondisi website **Berkah Media Gemilang (BMG)** saat ini: cara menjalankan proyek, struktur kode, arsitektur aplikasi, konfigurasi, setiap halaman, fitur, dan proses deploy ke GitHub Pages.

Repositori：`berkahmediagemilang/berkahmediagemilang.github.io`. Situs produksinya tersedia di `https://berkahmediagemilang.github.io/`.

## Mulai dari mana

| Topik | Isi |
| --- | --- |
| [Pengenalan](/introduction) | Gambaran proyek, teknologi, dan alur kerja umum |
| [Memulai](/getting-started) | Prasyarat, instalasi, dan daftar script npm |
| [Struktur proyek](/project-structure) | Peta folder `src/`, `docs/`, dan arsip `classic/` |
| [Arsitektur](/architecture) | Router lazy, layout, i18n, dan animasi |
| [Konfigurasi](/configuration) | Script, dependensi, Vite, `index.html`, dan Rspress |
| [Styling](/styling) | Token desain, lapisan CSS, dan komponen bersama |
| [Deployment](/deployment) | Workflow GitHub Actions dan build dokumentasi |

Halaman dan fitur aplikasi dijelaskan satu per satu di bawah [Halaman](/pages/home) dan [Fitur](/features/multilanguage).

:::info
Dokumentasi dibangun dengan Rspress. Versi bahasa Indonesia berada di `docs/id/` dan dilayani tanpa prefiks; versi Inggris berada di `docs/en/` dan dilayani di `/en/`.
:::
