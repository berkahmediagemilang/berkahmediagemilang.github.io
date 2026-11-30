# Memulai

## Prasyarat

- Node.js 22 — versi lokal yang dipakai adalah v22.20.0. Rspress mensyaratkan `^20.19 || >=22.12`.
- npm 10.9.3 — versi lokal yang dipakai untuk mengelola dependensi.
- Git untuk mengambil repositori `berkahmediagemilang/berkahmediagemilang.github.io`.

## Instalasi

```bash
git clone https://github.com/berkahmediagemilang/berkahmediagemilang.github.io.git
cd berkahmediagemilang.github.io
npm ci
npm run dev
```

Gunakan `npm ci` untuk instalasi bersih sesuai `package-lock.json`. Perintah `npm install` hanya perlu dipakai saat sengaja mengubah dependensi atau memperbarui lockfile.

Server pengembangan Vite berjalan di `http://localhost:5173` dengan `BASE_PATH` default `/`.

## Script yang tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan situs utama dengan Vite dan HMR |
| `npm run dev:classic` | Menjalankan arsip `classic/` memakai `classic/vite.config.js` |
| `npm run tunnel` | Membuka tunnel ngrok ke port 5173 |
| `npm run build` | Membangun situs utama ke `dist/` |
| `npm run build:classic` | Membangun arsip klasik ke subpath `classic/` |
| `npm run build:all` | Membangun arsip klasik, lalu situs utama |
| `npm run preview` | Melayani hasil build `dist/` secara lokal |
| `npm run lint` | Menjalankan oxlint |
| `npm run docs:dev` | Menjalankan server pengembangan dokumentasi Rspress |
| `npm run docs:build` | Membangun dokumentasi ke `doc_build/` |
| `npm run docs:preview` | Melayani hasil build dokumentasi |

Script `dev:classic` dan `build:classic` hanya berguna jika folder `classic/` tersedia secara lokal. Folder ini tidak ikut ter-commit di repositori.

## Tunnel ngrok

Vite secara default menolak host yang tidak dikenal. `vite.config.js` sudah mengizinkan domain ngrok berikut beserta subdomainnya: `.ngrok-free.app`, `.ngrok-free.dev`, `.ngrok.app`, `.ngrok.dev`, dan `.ngrok.io`. Jalankan `npm run tunnel` di terminal terpisah saat server `npm run dev` sudah aktif, lalu gunakan URL publik yang muncul.

Jika memakai domain ngrok cadangan sendiri, tambahkan domain tersebut ke daftar `allowedHosts` di `vite.config.js`.

## Dokumentasi

```bash
npm run docs:dev      # membaca docs/id/ dan docs/en/
npm run docs:build    # menghasilkan doc_build/
npm run docs:preview  # melihat hasil build
```

Halaman dokumentasi ditulis dengan Markdown Rspress, bukan JSX. Tautan internal ke halaman lain memakai jalur seperti `/introduction` dan `/pages/event`.

:::tip
Jalankan `npm run lint` dan `npm run build` sebelum mengirim perubahan, karena keduanya menjadi pemeriksaan dasar sebelum workflow deploy berjalan.
:::
