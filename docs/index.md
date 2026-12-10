---
layout: home
pageClass: docs-home

hero:
  name: Dokumentasi Proyek
  text: BMG Docs
  tagline: Website Berkah Media Gemilang, dijelaskan tanpa menebak-nebak.
  actions:
    - theme: brand
      text: Baca Dokumentasi
      link: /docs/quick-start
    - theme: alt
      text: Untuk Semua
      link: /for-everyone/

features:
  - title: Untuk Semua
    details: Perusahaan, layanan, cara kami bekerja, catatan hukum, dan kontak. Tanpa kode, tanpa nama file.
    link: /for-everyone/
    linkText: Mulai di sini
  - title: Dokumentasi
    details: Persiapan, arsitektur, konfigurasi, gaya visual, deployment, dan pemecahan masalah untuk yang mengerjakan kode.
    link: /docs/
    linkText: Mulai di sini
  - title: Halaman
    details: Satu catatan per rute website, lengkap dengan naskah, data, dan detail SEO untuk maintainer.
    link: /pages/
    linkText: Mulai di sini
---

# Dokumentasi BMG

Berkah Media Gemilang (BMG) adalah agen perencana acara dan mitra kreatif yang berbasis di Bandung, Indonesia. Situs ini adalah profil perusahaan dalam tiga bahasa, dipublikasikan di [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/).

Dokumentasi lama mencampurkan informasi publik dan catatan pengembang di halaman yang sama. Versi ini memisahkannya: pilih bagian yang sesuai dengan alasan Anda membuka halaman ini.

## Sekilas

| Bagian | Untuk siapa | Isinya |
| --- | --- | --- |
| [Untuk Semua](/for-everyone/) | Klien, pengunjung, pembaca umum | Fakta tentang BMG dan cara menghubunginya dalam bahasa sehari-hari |
| [Dokumentasi](/docs/) | Pengembang dan maintainer | Persiapan, struktur kode, sistem, dan deployment |
| [Halaman](/pages/) | Siapa pun yang mengubah halaman website | Satu catatan per rute, plus detail untuk maintainer |
| [Riwayat](/changelog/) | Maintainer | Pekerjaan terbaru, paling baru lebih dulu |

## Saya ingin…

| Tujuan | Buka |
| --- | --- |
| Tahu apa yang dilakukan BMG | [Tentang BMG](/for-everyone/about-bmg) |
| Melihat enam layanan kami | [Layanan](/for-everyone/services) |
| Memulai proyek bersama BMG | [Bekerja dengan kami](/for-everyone/working-with-us) |
| Menjalankan aplikasi secara lokal | [Mulai cepat](/docs/quick-start) |
| Memahami satu layar tertentu | [Halaman](/pages/) |
| Melihat perubahan terbaru | [Riwayat](/changelog/) |

::: info
Dokumentasi ini sendiri dibangun dengan [VitePress 1.6.4](https://vitepress.dev/) dan ditulis dalam dua bahasa: Bahasa Indonesia di `/` dan Inggris di `/en/`. Dokumentasi tidak dipublikasikan ke GitHub Pages; yang di-deploy hanya build aplikasi di `dist/`.
:::

## Pilih jalur Anda {#bmg-index}

Empat bagian. Satu tugas yang jelas.

| # | Bagian | Untuk siapa | Isinya |
| --- | --- | --- | --- |
| 01 | [Untuk Semua](/for-everyone/) | Klien, pengunjung, pembaca umum | Fakta tentang BMG dan cara menghubunginya dalam bahasa sehari-hari |
| 02 | [Dokumentasi](/docs/) | Pengembang dan maintainer | Persiapan, struktur kode, sistem, dan deployment |
| 03 | [Halaman](/pages/) | Siapa pun yang mengubah halaman website | Satu catatan per rute, plus detail untuk maintainer |
| 04 | [Riwayat](/changelog/) | Maintainer | Pekerjaan terbaru, paling baru lebih dulu |

## Di balik layar {#bmg-specs}

Tumpukan teknologi di balik situs ini.

Fakta diverifikasi dari package.json, vite.config.js, `docs/.vitepress/config.js`, dan workflow deploy.

### Aplikasi

| Komponen | Detail |
| --- | --- |
| UI | [React 19 + React Router 7](https://react.dev/) |
| Build | [Vite 8 + Rolldown](https://vite.dev/) |
| Gaya visual | [Tailwind CSS 4](https://tailwindcss.com/) |
| Bahasa | id / en / zh |

### Dokumentasi

| Komponen | Detail |
| --- | --- |
| Alat | VitePress 1.6.4 |
| Lokal | id + en |
| Diagram | [Mermaid](https://mermaid.js.org/) |
| Hasil build | `docs/.vitepress/dist/` |

[Tinjau konfigurasi](/docs/configuration)

## Dalam angka {#bmg-highlights}

Yang dibawa BMG ke sebuah acara.

Angka dari katalog layanan dan acara di `src/data/`, ditampilkan dalam tiga bahasa di situs.

| Angka | Fokus | Catatan |
| --- | --- | --- |
| **[06](/pages/services)** | Layanan | Dari konsep hingga promosi — dipakai sebagai satu paket atau dipilih satu per satu. |
| **[15](/pages/event)** | Acara | Arsip berdasarkan tanggal, lengkap dengan kategori, lokasi, dan proyek terkait. |
| **[03](/docs/multilanguage)** | Bahasa | Bahasa Indonesia, Inggris, dan Mandarin di setiap halaman. |
