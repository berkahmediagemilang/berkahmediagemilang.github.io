# Kontribusi

Ini adalah daftar serah terima pekerjaan untuk mengubah website BMG. Diandaikan Anda sudah membaca [Mulai cepat](/docs/quick-start) dan halaman yang relevan di [Halaman](/pages/).

## Sebelum mulai

| Perubahan | Baca dulu |
| --- | --- |
| Rute atau navigasi | [Arsitektur](/docs/architecture) |
| Layanan atau acara baru | [Tugas umum](/docs/how-to) |
| Naskah terjemahan | [Multibahasa](/docs/multilanguage) |
| Perubahan visual atau jarak | [Sistem desain](/docs/design-system) |
| Perubahan build atau deploy | [Konfigurasi](/docs/configuration) · [Deployment](/docs/deployment) |

## Daftar perubahan

- Jaga naskah halaman tetap sejalan di `id`, `en`, dan `zh`; `useStrings()` dan `localized()` jatuh ke Bahasa Indonesia.
- Perbarui catatan yang sesuai di [Halaman](/pages/) saat sebuah rute, sumber naskahnya, atau sumber datanya berubah.
- Tautan docs Indonesia memakai jalur tanpa prefiks; prefiks `/en/` dipakai untuk versi Inggris.
- Jangan masukkan `dist/` dan `docs/.vitepress/dist/` ke commit — keduanya artefak build.
- Ganti data tamu dan mitra placeholder pada data acara hanya dengan informasi yang terverifikasi.

## Verifikasi lokal

```bash
npm run lint
npm run build
npm run docs:build
```

Build menyerupai produksi bisa dicek dengan `BASE_PATH=/bmg/ npm run build` lalu `npm run preview`. Lihat [Persiapan lokal](/docs/guide-setup) untuk daftar perintah lengkap.

## Setelah perubahan

Push ke `main` memicu workflow Pages. Dokumentasi tidak di-deploy oleh workflow itu. Commit terbaru dicatat di [Riwayat](/changelog/).

:::warning
Jangan commit arsip `classic/` yang masuk gitignore maupun hasil build. Workflow deploy hanya membangun `classic/` saat folder itu ada di lokal.
:::
