# Multibahasa

Aplikasi mendukung Bahasa Indonesia (`id`), Inggris (`en`), dan Mandarin (`zh`), dengan Bahasa Indonesia sebagai default. Dokumentasinya sendiri ditulis dalam dua bahasa: Indonesia di `/` dan Inggris di `/en/`.

## Sekilas

| File | Peran |
| --- | --- |
| `src/i18n/language.js` | `LanguageContext` dan `useLanguage()` |
| `src/i18n/LanguageProvider.jsx` | Menyimpan pilihan dan menetapkan bahasa dokumen |
| `src/i18n/LanguageSwitcher.jsx` | Dropdown kustom di header situs |
| `src/i18n/useStrings.js` | Memilih naskah dari bundle lokal halaman |
| `src/i18n/locale/{id,en,zh}/` | 15 bundle per bahasa |
| `src/data/localized.js` | `localized(field, language)` untuk data katalog |

## Pilihan bahasa

`LanguageProvider` membaca kunci localStorage `bmg-language` saat mount. Hanya `en` dan `zh` yang diterima dari penyimpanan; nilai lain jatuh ke `id`. Sebuah efek menulis kode aktif ke `document.documentElement.lang` dan menyimpannya kembali ke localStorage. `src/main.jsx` membungkus router dengan provider ini.

## Naskah halaman

Tiap halaman mengimpor tiga bundlenya sendiri dan memanggil:

```js
const t = useStrings({ id, en, zh })
```

`useStrings` mengembalikan `bundle[language] ?? bundle.id`. Karena impornya ada di modul halaman, naskah terjemahan masuk ke chunk lazy halaman itu, bukan ke bundle entry.

Ke-15 bundle adalah: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, dan terms. Naskah header dan footer berasal dari `common`.

## Data katalog

Field layanan dan acara adalah objek `{ id, en, zh }` yang diselesaikan dengan `localized(field, language)`, dengan fallback ke Bahasa Indonesia. Tanggal acara memakai `formatEventDate(date, language)`: bentuk nama bulan untuk Indonesia dan Inggris, serta bentuk tahun/bulan/hari untuk Mandarin.

## Switcher dan lokal docs

`LanguageSwitcher.jsx` adalah dropdown kustom memakai `AnimatePresence` dan `motion.div`, bukan `<select>` native. Pilihannya Bahasa Indonesia / ID, English / EN, dan 中文 / ZH; listener di level dokumen menutup menu saat klik di luar.

Untuk dokumentasi, Rspress melayani `docs/id/` tanpa prefiks dan `docs/en/` di `/en/`. Lihat [Konfigurasi](/docs/configuration) dan [Animasi](/docs/motion).
