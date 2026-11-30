# Detail Acara (`/event/:slug`)

Halaman ini dirender oleh `src/pages/EventDetail.jsx`. `useParams()` memberikan `slug`, lalu `getEventBySlug()` mencarinya di `src/data/events.js`. Slug yang tidak ditemukan menampilkan komponen `NotFound`.

## Isi halaman

| Bagian | Keterangan |
| --- | --- |
| PageHero | Foto acara, breadcrumb Beranda › Acara › judul, kategori sebagai eyebrow |
| Ringkasan | Foto utama dan kartu berisi tanggal, lokasi, dan kategori |
| Ruang lingkup | Daftar `scope` berbahasa dengan ikon centang, plus tautan kembali ke `/event` |
| Bintang tamu | Kartu foto dan peran dari `guestStars` |
| Pendukung | Kartu mitra dari `support` pada latar gelap |
| Acara terkait | Tiga acara dari `getRelatedEvents(slug, 3)` |
| CTA | Tombol ke `/contact` |

`formatEventDate(date, language)` menghasilkan label tanggal sesuai bahasa: nama bulan Indonesia/Inggris atau pola `YYYY年M月D日` untuk Mandarin. Field lain memakai `localized()`.

## Acara terkait

`getRelatedEvents()` mengurutkan seluruh acara dari yang terbaru, lalu memilih jendela tiga entri yang bergeser satu posisi dari indeks acara saat ini. Acara yang sedang dibuka selalu dikecualikan, sehingga setiap halaman detail mendapat kombinasi yang berbeda secara deterministik.

:::warning
Data `guestStars` dan `support` pada katalog masih berupa contoh. Perbarui field tersebut sebelum memakai halaman ini sebagai materi publik resmi.
:::
