# Multi-bahasa

Website BMG tersedia dalam Bahasa Indonesia, Inggris, dan Mandarin. Kode bahasa yang dipakai adalah `id`, `en`, dan `zh`; default-nya adalah `id`.

## State bahasa

`src/i18n/language.js` mengekspor `LanguageContext` dan hook `useLanguage()`. `LanguageProvider.jsx` membungkus seluruh aplikasi dan menginisialisasi state dari `localStorage` pada kunci `bmg-language`:

| Nilai tersimpan | Hasil |
| --- | --- |
| `en` | Inggris |
| `zh` | Mandarin |
| `id` atau nilai lain | Bahasa Indonesia |

Setiap perubahan bahasa ditulis kembali ke `localStorage` dan ke `document.documentElement.lang`.

## Bundle teks

Terdapat 15 bundle per bahasa di `src/i18n/locale/{id,en,zh}/`: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, dan terms.

Halaman mengimpor ketiga versi bundle, lalu memanggil:

```js
const t = useStrings({ id, en, zh })
```

`useStrings()` mengembalikan `bundle[language] ?? bundle.id`. Fallback ke `id` memastikan tidak ada teks kosong meski terjemahan belum lengkap. Karena bundle diimpor oleh masing-masing halaman yang dimuat lazy, string ikut masuk ke chunk halaman dan tidak membengkakkan bundle awal.

## Data katalog

Field pada `src/data/services.js` dan `src/data/events.js` berbentuk objek `{ id, en, zh }`. Helper `localized(field, language)` memilih bahasa aktif dengan fallback ke `id`. Format tanggal acara memakai `formatEventDate(date, language)`, yang menampilkan nama bulan Indonesia atau Inggris serta pola tahun-bulan-tanggal untuk Mandarin.

## Pemilih bahasa

`src/i18n/LanguageSwitcher.jsx` adalah dropdown kustom di header. Tombol menampilkan ikon Globe, singkatan bahasa aktif, dan chevron yang berputar saat menu terbuka. Menu memakai `AnimatePresence` dan `motion.div` untuk transisi masuk/keluar, dengan ikon `Check` pada pilihan aktif. Pilihannya adalah Bahasa Indonesia / ID, English / EN, dan 中文 / ZH. Klik di luar dropdown menutup menu.

## Dokumentasi

Sisi dokumentasi memakai dua lokal Rspress. Berkas `docs/id/` dilayani tanpa prefiks, sementara `docs/en/` berada di `/en/`. Tautan internal dari halaman bahasa Indonesia memakai jalur seperti `/introduction`, tanpa awalan `/id`.
