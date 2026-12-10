# Halaman

Satu catatan singkat per layar website BMG. Tiap catatan menjelaskan apa yang dilihat pengunjung, ke mana halaman itu menuju, serta sumber naskah, data, dan SEO yang dibutuhkan maintainer.

Gunakan [Arsitektur](/docs/architecture) untuk tabel rute dan [Untuk Semua](/for-everyone/) untuk informasi perusahaan dalam bahasa sehari-hari.

## Yang bisa ditemukan

| Kelompok | Halaman |
| --- | --- |
| Perusahaan | [Beranda](/pages/home) · [Tentang kami](/pages/about-us) · [Tim kami](/pages/our-team) |
| Layanan & acara | [Layanan](/pages/services) · [Detail layanan](/pages/service-detail) · [Acara](/pages/event) · [Detail acara](/pages/event-detail) · [Bandingkan](/pages/compare) |
| Kontak & dukungan | [Kontak](/pages/contact) · [Bantuan](/pages/help) · [Tanya jawab](/pages/faq) · [Privasi](/pages/privacy) · [Syarat](/pages/terms) |

## Tautan ke mana

- [Dokumentasi](/docs/) — bagaimana situs dibangun dan di-deploy.
- [Riwayat](/changelog/) — perubahan terbaru yang mungkin memengaruhi sebuah halaman.
- [Untuk Semua](/for-everyone/) — topik yang sama tanpa kode.

## Saya ingin…

| Tujuan | Buka |
| --- | --- |
| Menemukan komponen untuk sebuah URL | [Arsitektur](/docs/architecture) |
| Menemukan naskah untuk sebuah URL | Field **Copy** di catatan halaman yang bersangkutan |
| Menemukan katalog di balik sebuah halaman | Field **Data** di catatan halaman yang bersangkutan |
| Memeriksa metadata SEO | Field **SEO** di catatan halaman yang bersangkutan |

**Untuk maintainer**

- **Route:** tidak ada — ini indeks bagian Halaman, bukan layar aplikasi.
- **Copy:** hanya file ini; tidak punya bundle lokal.
- **Data:** tidak ada; tabel di atas bersifat statis.
- **SEO:** metadata docs berasal dari `docs/.vitepress/config.js`; tag global aplikasi ada di `index.html`.
