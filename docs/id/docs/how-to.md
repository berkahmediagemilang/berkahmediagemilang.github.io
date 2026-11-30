# Tugas umum

Resep singkat untuk suntingan yang paling sering muncul. Setiap baris menunjuk ke file atau sistem yang menjadi pemilik perubahan itu.

## Saya ingin…

| Tujuan | Buka | Catatan |
| --- | --- | --- |
| Menjalankan aplikasi atau docs | [Mulai cepat](/docs/quick-start) | Dua perintah untuk masing-masing |
| Menambah rute | `src/app/router.jsx` | Impor lazy + catatan di [Halaman](/pages/) |
| Menambah layanan | `src/data/services.js` | Tambah field `{ id, en, zh }` dan slug unik |
| Menambah acara | `src/data/events.js` | Tambah slug, tanggal, kategori, dan field terlokalisasi |
| Menyunting naskah halaman | `src/i18n/locale/{id,en,zh}/` | Jaga ketiga bundle tetap sejalan |
| Mengubah warna atau font | `src/assets/css/tokens.css` | Nilai ada di blok `@theme` |
| Mengubah layout bersama | `src/layouts/MainLayout.jsx` | Header, outlet `Suspense`, footer |
| Mendiagnosis build yang rusak | [Pemecahan masalah](/docs/troubleshooting) | Base path dan fallback adalah penyebab umum |

## Menyunting satu data katalog

```js
{
  slug: 'event-planning',
  number: '01',
  category: { id, en, zh },
  title: { id, en, zh },
  text: { id, en, zh },
}
```

`localized(field, language)` memilih bahasa aktif dan jatuh ke Bahasa Indonesia jika tidak ada. Halaman detail mencari data berdasarkan `slug`; slug yang tidak dikenal menampilkan halaman Not Found. Lihat [Multibahasa](/docs/multilanguage).

## Periksa sebelum selesai

```bash
npm run lint
npm run build
npm run docs:build
```

:::tip
Tidak ada script test yang dikonfigurasi di `package.json`. Pemeriksaan di atas adalah alur verifikasi lokal, dilanjutkan oleh workflow Pages saat push ke `main`.
:::

## Langkah berikutnya

- [Arsitektur](/docs/architecture) — bagaimana rute, layout, dan data terhubung.
- [Kontribusi](/docs/guide-contributing) — daftar serah terima pekerjaan.
