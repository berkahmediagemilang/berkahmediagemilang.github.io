# Acara (`/event`)

Halaman ini dirender oleh `src/pages/Event.jsx` dan kini menjadi tujuan utama portofolio BMG. Rute lama `/portfolio` hanya melakukan redirect ke `/event` memakai `<Navigate replace />`.

## Filter dan pagination

Enam filter tersedia: All Events, Mice & Professional, Public & Community, Corporate, Gathering & Team Building, dan Sport Events. Labelnya diterjemahkan dari bundle `event`, sementara pencocokan filter memakai field `category` dan `gathering` pada data acara:

| Filter | Aturan |
| --- | --- |
| Mice & Professional | `mice` atau `hybrid` |
| Public & Community | `public` atau `tenant` |
| Gathering & Team Building | `gathering === true` |
| Sport Events | `sport` |
| Corporate | `corporate` |

Hasil dibagi menjadi enam kartu per halaman. Tombol filter mengubah state `filter` dan mengembalikan halaman ke 1. Perpindahan filter dan halaman dibungkus `AnimatePresence` dengan transisi singkat.

## Arsip

Bagian gelap menampilkan linimasa dari `sortEventsByDateDesc(events)`, dikelompokkan per tahun dan dibatasi tiga grup teratas (2026, 2025, 2024 menurut data saat ini). Setiap grup menampilkan maksimal tiga acara dengan penanda `+N` untuk sisanya.

`IntersectionObserver` mengungkap grup satu per satu saat menggulir; listener `scroll` memperbarui tinggi garis vertikal. Judul acara memakai `localized()`, sedangkan tanggal diformat dengan `formatEventDate(date, language)`.

## Data acara

Katalog `src/data/events.js` berisi 15 acara. Setiap entri memiliki `slug`, kategori, tanggal, lokasi, gambar, ringkasan, dan ruang lingkup. Entri `guestStars` serta `support` pada data bersifat placeholder dan perlu diganti dengan nama, peran, dan foto asli. Buka [detail acara](/pages/event-detail) untuk rincian satu acara.
