# Layanan (`/services`)

Halaman ini dirender oleh `src/pages/Services.jsx` dan memakai `PageHero` dengan foto sampul serta breadcrumb Beranda › Layanan.

## Katalog layanan

Data berasal dari `src/data/services.js`. Setiap entri memiliki `slug`, `number`, `image`, serta field terlokalisasi `category`, `title`, `text`, `overview`, dan `deliverables`. Halaman menampilkan kartu dalam grid dua kolom pada layar sedang dan tiga kolom pada layar besar; setiap kartu mengarah ke `/services/:slug`.

| Slug | Layanan |
| --- | --- |
| `event-planning` | Event Planning |
| `event-production-logistics` | Event Production & Logistics |
| `media-buying` | Media Buying |
| `digital-social-media-amplification` | Digital & Social Media Amplification |
| `brand-activation` | Brand Activation |
| `talent-entertainment-management` | Talent & Entertainment Management |

Judul kartu dan kategori dipilih dengan `localized(field, language)`, sedangkan label tombol berasal dari bundle `services`. Karena katalog dipakai ulang oleh footer dan halaman beranda, perubahan slug atau judul akan terlihat di beberapa tempat sekaligus.

## Pendekatan kerja

Bagian gelap berisi linimasa enam langkah dengan ikon `Search`, `Target`, `Lightbulb`, `Settings`, `Play`, dan `TrendingUp`. Kelas `timeline--reveal` ditambah `is-visible` ketika `useInView` bernilai benar, atau langsung ditampilkan bila `useReducedMotion()` aktif.

## CTA

Penutup halaman mengarah ke [Kontak](/pages/contact). Untuk penjelasan satu layanan, lihat [Detail layanan](/pages/service-detail).
