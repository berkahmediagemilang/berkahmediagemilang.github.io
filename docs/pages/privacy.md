# Kebijakan privasi (`/privacy`)

Kebijakan privasi lengkap yang dirender dari data lokal terstruktur. Memiliki sembilan bagian bernomor, daftar isi, serta tautan ke kontak dan versi tanpa script.

## Yang bisa ditemukan

| Elemen | Isi |
| --- | --- |
| Hero | `PageHero` dengan breadcrumb Beranda → Privasi |
| Meta dokumen | Chip tanggal berlaku dan chip jumlah bagian |
| Daftar isi | Tautan anchor bernomor (`#privacy-1` … `#privacy-9`) |
| Bagian | Ikon, judul, paragraf, dan daftar opsional |
| Aksi footer | Kontak, email, dan versi HTML statis |

Topiknya meliputi pengumpulan data, penggunaan data, penyimpanan browser, layanan pihak ketiga, retensi, hak sesuai Undang-Undang Perlindungan Data Pribadi Indonesia, perubahan, dan kontak. Kebijakan menampilkan tanggal berlaku 12 November 2026.

## Tautan ke mana

- [Syarat & ketentuan](/pages/terms) sebagai halaman hukum pasangannya.
- [Kontak](/pages/contact) dan `mailto:hello@bmg.co.id` dari footer.
- `privacy-policy.html` untuk versi statis tanpa script.

## Draf atau batasan

Teks dan tanggal berlaku adalah konten, bukan kode. Jalur versi statis dibangun dari `import.meta.env.BASE_URL` agar terselesaikan di GitHub Pages.

**Untuk maintainer**

- **Route:** `/privacy` → `src/pages/PrivacyPolicy.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `privacy`; sembilan objek dengan `id`, `title`, `paragraphs`, dan `list` opsional.
- **Data:** peta `sectionIcons` lokal; `shortTitle()` membuang nomor untuk daftar isi.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
