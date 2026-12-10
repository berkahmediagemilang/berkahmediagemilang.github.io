# Persiapan lokal

Panduan lengkap untuk menyiapkan pengembangan aplikasi dan dokumentasinya. Jika Anda hanya butuh dua perintah utama, gunakan [Mulai cepat](/docs/quick-start).

## Sekilas

| Kebutuhan | Perintah atau pengaturan |
| --- | --- |
| Node | 22 di CI; VitePress dan Vite 8 memerlukan `^20.19 || >=22.12` |
| Pasang dependensi | `npm ci` |
| Aplikasi | `npm run dev` |
| Dokumentasi | `npm run docs:dev` |
| Pemeriksaan mutu | `npm run lint`, `npm run build`, `npm run docs:build` |

## 1. Pasang dependensi

```bash
npm ci
```

`npm ci` adalah perintah CI dan menjaga `package-lock.json` tetap menjadi sumber kebenaran. Beralih ke `npm install` hanya saat menambah atau memperbarui paket.

## 2. Jalankan aplikasi

```bash
npm run dev
```

Vite melayani di port 5173 dengan alias `@` yang menunjuk ke `src/`. Untuk membagikan server lokal, jalankan `npm run tunnel` di terminal kedua; perintah ini memulai `ngrok http 5173`. Konfigurasi Vite mengizinkan domain ngrok standar lewat `allowedHosts`.

## 3. Jalankan dokumentasi

```bash
npm run docs:dev
```

VitePress membaca `docs/`, melayani Bahasa Indonesia di `/` dan Inggris di `/en/`, serta menulis build statis ke `docs/.vitepress/dist/`. Hasil ini adalah artefak build dan masuk gitignore.

## 4. Verifikasi perubahan

```bash
npm run lint
npm run build
npm run docs:build
```

Untuk meniru jalur GitHub Pages secara lokal, bangun dengan garis miring di akhir:

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

:::warning
Situs arsip `classic/` masuk gitignore dan bersifat opsional. `npm run dev:classic`, `npm run build:classic`, dan `npm run build:all` hanya bekerja jika folder itu ada di lokal Anda.
:::

## Langkah berikutnya

- [Tugas umum](/docs/how-to)
- [Kontribusi](/docs/guide-contributing)
