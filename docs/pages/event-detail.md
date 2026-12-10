# Detail acara (`/event/:slug`)

Satu data acara dari katalog bersama, lengkap dengan kartu fakta, daftar lingkup, bagian tamu dan mitra, serta tiga acara terkait. Slug yang tidak dikenal merender halaman Not Found.

## Yang bisa ditemukan

| Bagian | Isi |
| --- | --- |
| Hero | `PageHero` dengan gambar acara, eyebrow kategori, dan deskripsi terlokalisasi |
| Ringkasan | Foto, kartu fakta (tanggal, tempat, kategori), teks panjang, daftar lingkup |
| Tamu undangan | Tiga kartu tamu dengan foto, nama, dan peran |
| Didukung oleh | Empat kartu mitra di latar gelap |
| Acara terkait | Tiga acara lain yang dipilih secara deterministik dari katalog |
| CTA | Tautan ke Kontak |

## Tautan ke mana

- [Acara](/pages/event) lewat breadcrumb dan kartu terkait.
- [Kontak](/pages/contact) dari CTA penutup.
- [Beranda](/pages/home) lewat langkah pertama breadcrumb.

## Draf atau batasan

Entri `guestStars` dan `support` pada data acara adalah placeholder. Nama, peran, dan fotonya tidak boleh dianggap fakta terverifikasi sebelum diganti dengan data nyata.

**Untuk maintainer**

- **Route:** `/event/:slug` → `src/pages/EventDetail.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `event-detail` untuk label; teks data berasal dari field lokal.
- **Data:** `getEventBySlug()`, `getRelatedEvents()`, `formatEventDate()` dari `src/data/events.js`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
