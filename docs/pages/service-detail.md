# Detail layanan (`/services/:slug`)

Satu data layanan yang dirender dari katalog bersama. Slug berasal dari URL; slug yang tidak dikenal menampilkan halaman Not Found, bukan layar error.

## Yang bisa ditemukan

- `PageHero` dengan gambar layanan, breadcrumb Beranda → Layanan → judul, eyebrow "Layanan `<nomor>`", dan deskripsi singkat.
- Bagian ringkasan dengan foto potret, chip kategori, teks panjang, dan daftar hasil kerja.
- Tautan kembali "Semua layanan" serta CTA penutup ke Kontak.

## Tautan ke mana

- [Layanan](/pages/services) lewat breadcrumb dan tautan kembali.
- [Kontak](/pages/contact) dari CTA penutup.
- [Beranda](/pages/home) lewat langkah pertama breadcrumb.

## Slug yang dikenal

`event-planning`, `event-production-logistics`, `media-buying`, `digital-social-media-amplification`, `brand-activation`, dan `talent-entertainment-management`. Semua cocok dengan kartu di halaman Layanan dan Beranda.

**Untuk maintainer**

- **Route:** `/services/:slug` → `src/pages/ServiceDetail.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `service-detail` untuk label antarmuka; teks data berasal dari field lokal.
- **Data:** `getServiceBySlug(slug)` dari `src/data/services.js`; slug tak dikenal merender `NotFound`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
