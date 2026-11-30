# Beranda (`/`)

Halaman pembuka. Menampilkan BMG, layanan, dan karya pilihan, lalu ditutup dengan arsip acara dan ajakan bertindak. Ini satu-satunya halaman tanpa `PageHero` bersama; hero menjadi bagian dari halaman itu sendiri.

## Yang bisa ditemukan

| Bagian | Isi |
| --- | --- |
| Hero | Judul, naskah pembuka, tombol acara dan kontak, tiga angka kunci |
| Tentang | Pengenalan, empat statistik berhitung, foto kegiatan |
| Layanan | Enam kartu layanan yang menuju halaman detail masing-masing |
| Karya | Empat proyek unggulan dalam penggulir horizontal |
| Klien | Dua baris marquee logo wordmark klien |
| Kenapa BMG | Lima kartu alasan dengan ikon Lucide |
| Proses | Stepper enam langkah: Discover → Strategize → Create → Produce → Execute → Amplify |
| Cerita lapangan | Penggulir foto |
| Arsip acara | Linimasa per tahun dari katalog acara bersama |
| CTA | Tautan ke halaman Tentang kami |

## Tautan ke mana

- [Layanan](/pages/services) dan [Detail layanan](/pages/service-detail) dari kartu layanan.
- [Acara](/pages/event) dari hero, arsip, dan cerita lapangan.
- [Tentang kami](/pages/about-us) dari CTA penutup dan [Kontak](/pages/contact) dari hero.

## Draf atau batasan

Nama klien, foto proyek, dan URL gambar Unsplash adalah konten yang disimpan di file halaman dan lokal. Arsip menampilkan maksimal dua acara per tahun, dengan jumlah untuk sisanya.

**Untuk maintainer**

- **Route:** `/` → `src/pages/Home.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `home` via `useStrings({ id, en, zh })` dari `src/i18n/locale/`.
- **Data:** `src/data/services.js` untuk slug, `src/data/events.js` lewat `sortEventsByDateDesc()`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
