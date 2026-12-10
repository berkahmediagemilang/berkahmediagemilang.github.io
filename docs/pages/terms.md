# Syarat & ketentuan (`/terms`)

Halaman syarat penggunaan, distrukturkan seperti halaman privasi. Memiliki lima bagian yang disuplai data lokal serta daftar isi.

## Yang bisa ditemukan

| Elemen | Isi |
| --- | --- |
| Hero | `PageHero` dengan breadcrumb Beranda → Syarat |
| Meta dokumen | Chip ruang lingkup dan chip jumlah bagian |
| Daftar isi | Tautan bernomor `#terms-1` sampai `#terms-5` |
| Bagian | Lima blok berisi ikon, judul, dan teks |
| Aksi footer | Tombol ke Kontak dan Kebijakan privasi |

Kelima topik adalah ketentuan umum, penggunaan konten, tautan pihak ketiga, batasan tanggung jawab, dan perubahan syarat. Halaman menyatakan konten situs milik BMG dan tidak boleh dipakai ulang tanpa izin tertulis.

## Tautan ke mana

- [Kebijakan privasi](/pages/privacy) dari aksi footer.
- [Kontak](/pages/contact) untuk pertanyaan tentang syarat.
- [Bantuan](/pages/help) lewat kelompok dukungan.

## Draf atau batasan

Judul di daftar isi kehilangan nomor awal lewat `shortTitle()`. Ikon bersifat posisional, sehingga lokal hanya memiliki kalimatnya.

**Untuk maintainer**

- **Route:** `/terms` → `src/pages/TermsCondition.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `terms`; bagian berasal dari `t.sections`.
- **Data:** array `sectionIcons` lokal berbasis posisi untuk indeks 0–4.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
