# Tim kami (`/about-us/our-team`)

Halaman turunan dari Tentang kami. Menampilkan tim sebagai grid kartu responsif dan membuka dialog detail untuk setiap orang. Breadcrumb-nya Beranda → Tentang kami → Tim kami.

## Yang bisa ditemukan

- `PageHero` dan kepala bagian, diikuti grid 13 kartu anggota tim.
- Tiap kartu menampilkan potret atau inisial, nama, chip peran, biografi singkat, dan tombol detail.
- Dialog detail memuat potret lebih besar, peran, deskripsi lebih panjang, chip fokus, dan tautan kontak.
- Dialog memakai portal, `role="dialog"`, tombol Escape untuk menutup, klik di luar untuk menutup, kunci gulir, dan pengembalian fokus.

## Tautan ke mana

- [Tentang kami](/pages/about-us) lewat breadcrumb.
- [Kontak](/pages/contact) dari ajakan dalam dialog.
- [Beranda](/pages/home) lewat langkah pertama breadcrumb.

## Draf atau batasan

URL potret dan tiga placeholder inisial disimpan lokal di komponen. Nama, peran, dan biografi berasal dari bundle lokal lalu digabung berdasarkan indeks, jadi menambah orang berarti memperbarui kedua sisi.

**Untuk maintainer**

- **Route:** `/about-us/our-team` → `src/pages/OurTeam.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `our-team` via `useStrings({ id, en, zh })`.
- **Data:** array `teamMeta` lokal di `OurTeam.jsx`, digabung dengan `t.team` berdasarkan indeks.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
