# Tentang kami (`/about-us`)

Halaman kisah perusahaan. Menggabungkan pengenalan dan angka dengan visi, misi, nilai, serta jalur ke halaman tim. Halaman dibuka dengan `PageHero` berfoto latar dan breadcrumb Beranda → Tentang kami.

## Yang bisa ditemukan

| Bagian | Isi |
| --- | --- |
| Siapa kami | Pengenalan dua kolom dan foto kegiatan |
| Statistik | Empat angka berhitung dengan ikon Lucide sesuai posisi |
| Tim | Foto tim, pengenalan, dan tombol ke halaman tim |
| Visi & misi | Visi dalam kutipan diikuti tiga kartu misi |
| Nilai | Lima kartu nilai dalam grid campuran dua/tiga kolom |
| CTA | Tautan ke halaman Layanan |

## Tautan ke mana

- [Tim kami](/pages/our-team) dari bagian tim.
- [Layanan](/pages/services) dari CTA penutup.
- [Beranda](/pages/home) lewat breadcrumb.

## Draf atau batasan

Statistik dan kalimat adalah naskah tampilan; posisi ikon ditentukan berdasarkan indeks di komponen, bukan dari data lokal.

**Untuk maintainer**

- **Route:** `/about-us` → `src/pages/AboutUs.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `about-us` via `useStrings({ id, en, zh })`.
- **Data:** tidak ada dari `src/data/`; `AnimatedCounter` yang merender angka.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
