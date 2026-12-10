# Mulai cepat

Jalur terpendek dari klon baru ke situs yang berjalan dan situs dokumentasi yang berjalan. Untuk penjelasan lebih lengkap tiap perintah, lihat [Persiapan lokal](/docs/guide-setup).

## Sekilas

| Item | Nilai |
| --- | --- |
| Runtime | Node 22 (CI memakai Node 22) |
| URL aplikasi | `http://localhost:5173` |
| URL dokumentasi | Server dev VitePress, dijalankan oleh `npm run docs:dev` |
| Hasil build | `dist/` untuk aplikasi, `docs/.vitepress/dist/` untuk dokumentasi |

## Pasang dan jalankan

```bash
npm ci
npm run dev
```

Jalankan `npm ci` dari root repositori; perintah ini memasang dari `package-lock.json` dan sama seperti CI. Gunakan `npm install` hanya jika Anda memang ingin memperbarui lockfile.

## Jalankan dokumentasi

```bash
npm run docs:dev
npm run docs:build
npm run docs:preview
```

Konfigurasi VitePress ada di `docs/.vitepress/config.js`. Dokumentasi Bahasa Indonesia di `docs/` dilayani di `/`, dokumentasi Inggris di `docs/en/` di `/en/`.

## Semua perintah dalam satu tabel

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server dev Vite |
| `npm run build` | Membangun aplikasi ke `dist/` |
| `npm run lint` | Menjalankan Oxlint |
| `npm run preview` | Meninjau hasil build aplikasi |
| `npm run docs:dev` | Menjalankan server dev VitePress |
| `npm run docs:build` | Membangun dokumentasi ke `docs/.vitepress/dist/` |
| `npm run tunnel` | Membuka port 5173 lewat ngrok |
| `npm run dev:classic` / `npm run build:classic` | Situs arsip opsional di `classic/` |

:::tip
`classic/` masuk gitignore. Script classic dan langkah build di CI hanya berlaku jika folder itu ada secara lokal. Lihat [Deployment](/docs/deployment).
:::

## Langkah berikutnya

- [Struktur proyek](/docs/project-structure) — menemukan sebuah file.
- [Arsitektur](/docs/architecture) — pahami routing sebelum mengubahnya.
- [Tugas umum](/docs/how-to) — resep singkat untuk suntingan sehari-hari.
