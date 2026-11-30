---
pageType: home

hero:
  name: BMG Docs
  eyebrow: Dokumentasi Proyek
  text: "Empat bagian, masing-masing ditulis untuk pembaca yang berbeda: publik, pengembang, maintainer halaman, dan orang yang memantau perubahan."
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
  - title: Dokumentasi
    details: Persiapan, arsitektur, konfigurasi, gaya visual, deployment, dan pemecahan masalah untuk yang mengerjakan kode.
    link: /docs/
  - title: Halaman
    details: Satu catatan per rute website, lengkap dengan naskah, data, dan detail SEO untuk maintainer.
    link: /pages/
index:
  eyebrow: Pilih jalur Anda
  title: Empat bagian. Satu tugas yang jelas.
specs:
  eyebrow: Di balik layar
  title: Tumpukan teknologi di balik situs ini.
  note: Fakta diverifikasi dari package.json, vite.config.js, rspress.config.ts, dan workflow deploy.
  groups:
    - label: Aplikasi
      items:
        - term: UI
          value: React 19 + React Router 7
          url: https://react.dev/
        - term: Build
          value: Vite 8 + Rolldown
          url: https://vite.dev/
        - term: Gaya visual
          value: Tailwind CSS 4
          url: https://tailwindcss.com/
        - term: Bahasa
          value: id / en / zh
    - label: Dokumentasi
      items:
        - term: Alat
          value: Rspress 2.1.5
          url: https://rspress.dev/
        - term: Lokal
          value: id + en
        - term: Diagram
          value: Mermaid
          url: https://mermaid.js.org/
        - term: Hasil build
          value: doc_build/
  action:
    text: Tinjau konfigurasi
    link: /docs/configuration
highlights:
  eyebrow: Dalam angka
  title: Yang dibawa BMG ke sebuah acara.
  note: Angka dari katalog layanan dan acara di src/data/, ditampilkan dalam tiga bahasa di situs.
  items:
    - value: "06"
      label: Layanan
      detail: Dari konsep hingga promosi — dipakai sebagai satu paket atau dipilih satu per satu.
      link: /pages/services
    - value: "15"
      label: Acara
      detail: Arsip berdasarkan tanggal, lengkap dengan kategori, lokasi, dan proyek terkait.
      link: /pages/event
    - value: "03"
      label: Bahasa
      detail: Bahasa Indonesia, Inggris, dan Mandarin di setiap halaman.
      link: /docs/multilanguage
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

:::info
Dokumentasi ini sendiri dibangun dengan Rspress dan ditulis dalam dua bahasa: Bahasa Indonesia di `/` dan Inggris di `/en/`. Dokumentasi tidak dipublikasikan ke GitHub Pages; yang di-deploy hanya build aplikasi di `dist/`.
:::
