# Pemecahan masalah

Panduan singkat untuk kegagalan yang muncul di repositori ini. Periksa pengaturan build sebelum mengubah kode aplikasi.

## Sekilas

| Gejala | Penyebab mungkin | Pemeriksaan pertama |
| --- | --- | --- |
| Tautan dalam menampilkan 404 di Pages | Fallback SPA tidak ada | Workflow harus menyalin `index.html` ke `404.html` |
| Aset dimuat dari jalur yang salah | `BASE_PATH` keliru | Nama repo menentukan `/` atau `/<repo>/` |
| Pilihan bahasa tidak bertahan | Nilai tersimpan ditolak | Hanya `en` dan `zh` yang diterima; selain itu jadi `id` |
| Sebagian teks tetap bahasa Indonesia | Terjemahan belum ada | `useStrings()` dan `localized()` jatuh ke `id` |
| Bingkai Bandingkan menampilkan 404 | `classic/` masuk gitignore | Arsip tidak dibangun di CI |
| Tautan docs berujung 404 | Tautan lama sebelum restrukturisasi | Tautan internal Indonesia memakai jalur tanpa prefiks |
| Lint atau build gagal di lokal | Lingkungan berbeda | `npm ci`, lalu `npm run lint` dan `npm run build` |

## Base path dan tautan dalam

`vite.config.js` memakai `process.env.BASE_PATH || '/'`. Workflow menurunkannya dari nama repositori, dan router membuang garis miring di akhir sebelum memakainya sebagai `basename`. Tirukan build project-site dengan:

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

Untuk 404 pada tautan dalam di situs live, pastikan langkah workflow `cp dist/index.html dist/404.html` berjalan dan `dist/` adalah artefak yang diunggah. Lihat [Deployment](/docs/deployment).

## Bahasa dan naskah

`LanguageProvider` membaca kunci `bmg-language` dari localStorage saat mount. Hanya `en` dan `zh` yang diterima; nilai lain menjadi `id`. Efek menulis kode bahasa aktif ke `document.documentElement.lang` dan menyimpannya kembali. Jika sebuah halaman masih menampilkan bahasa Indonesia, bundle bahasa aktif mungkin belum punya kunci itu — `useStrings()` dan `localized()` sama-sama mengembalikan nilai Indonesia sebagai fallback. Tambahkan kunci ke ketiga folder lokal. Lihat [Multibahasa](/docs/multilanguage).

## Pemuatan dan arsip

Halaman adalah chunk lazy, jadi tampilan pemuat singkat saat berpindah halaman adalah hal wajar; `MainLayout` membungkus outlet dengan `Suspense`. Halaman [Bandingkan](/pages/compare) memerlukan arsip `classic/` yang sudah dibangun. Karena folder itu masuk gitignore, bingkainya biasanya menampilkan respons 404 Pages di produksi.

:::info
Tidak ada script `test` di `package.json`. Verifikasi lokal adalah `npm run lint`, `npm run build`, dan `npm run docs:build`; CI menambahkan pemeriksaan deployment Pages saat push ke `main`.
:::
