# Layanan (`/services`)

Katalog layanan. Menampilkan enam layanan bersama dan menjelaskan cara kerja sebagai linimasa bergantian. Halaman dibuka dengan `PageHero` breadcrumb Beranda → Layanan.

## Yang bisa ditemukan

| # | Slug | Kategori |
| --- | --- | --- |
| 01 | `event-planning` | Planning |
| 02 | `event-production-logistics` | Production |
| 03 | `media-buying` | Media |
| 04 | `digital-social-media-amplification` | Digital |
| 05 | `brand-activation` | Activation |
| 06 | `talent-entertainment-management` | Talent |

Tiap kartu menampilkan gambar, chip kategori, nomor, judul dan deskripsi terlokalisasi, serta petunjuk "Selengkapnya". Bagian pendekatan menampilkan enam langkah bernomor yang muncul dengan `useInView`, dan melewati efek itu bagi pengunjung dengan reduced-motion.

## Tautan ke mana

- [Detail layanan](/pages/service-detail) dari setiap kartu.
- [Kontak](/pages/contact) dari CTA penutup.
- [Beranda](/pages/home) lewat breadcrumb.

## Draf atau batasan

Ikon linimasa ditentukan berdasarkan indeks di komponen; lokal hanya memiliki kalimatnya. Field katalog berupa objek `{ id, en, zh }` yang diselesaikan saat render.

**Untuk maintainer**

- **Route:** `/services` → `src/pages/Services.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `services` via `useStrings({ id, en, zh })`.
- **Data:** array `services` dari `src/data/services.js`, diselesaikan dengan `localized(field, language)`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
