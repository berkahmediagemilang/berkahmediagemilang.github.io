# Beranda (`/`)

Halaman beranda dirender oleh `src/pages/Home.jsx` dan dimuat sebagai chunk tersendiri melalui `lazy()` pada router. Beranda tidak memakai `PageHero`; bagian hero dibangun langsung di dalam komponen.

## Bagian halaman

| Bagian | Isi |
| --- | --- |
| Hero | Judul besar dengan aksen warna, tombol ke `/event` dan `/contact`, serta tiga angka ringkas dari `t.stats` |
| Tentang | Narasi singkat dan empat statistik yang dianimasikan dengan `AnimatedCounter` |
| Layanan | Kartu layanan yang memetakan judul lokal ke slug di `/services/:slug`, plus tautan ke `/services` |
| Karya | Karousel kartu proyek dengan tombol geser kiri/kanan dan tautan ke `/event` |
| Klien | Dua baris logo yang bergerak memakai `react-fast-marquee`, arahnya berlawanan |
| Mengapa BMG | Lima kartu alasan dengan ikon dari `lucide-react` |
| Proses | Enam langkah yang ditampilkan `ProcessStepper`: Discover, Strategize, Create, Produce, Execute, Amplify |
| Cerita lapangan | Karousel tiga foto dengan tombol navigasi |
| Arsip acara | Linimasa per tahun dari katalog `events.js`, dengan garis progress mengikuti scroll |
| CTA | Ajakan berkata akhir dengan tombol ke `/about-us` |

## Sumber data

Seluruh teks antarmuka berasal dari bundle `id`/`en`/`zh/home.js` melalui `useStrings`. Judul dan deskripsi layanan tidak duplikat: `serviceSlugByTitle` memetakan setiap variasi judul dari bundle ke `slug` di `src/data/services.js`, sehingga kartu tetap mengarah ke halaman detail yang benar dalam bahasa apa pun.

Acara terbaru diambil dari `sortEventsByDateDesc(events)` lalu dikelompokkan menurut `date.year`. Judul acara dipilih dengan `localized(item.title, language)`. `IntersectionObserver` menambah jumlah grup yang terlihat saat pengguna menggulir, sementara handler `scroll` memperbarui tinggi garis waktu.

## Catatan

Gambar hero dan foto lainnya menggunakan URL Unsplash. Dua baris klien memakai daftar `clients` dan `clientsSmall` yang didefinisikan di dalam komponen, bukan dari berkas data terpisah.
