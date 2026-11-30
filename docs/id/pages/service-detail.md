# Detail Layanan (`/services/:slug`)

Halaman ini dirender oleh `src/pages/ServiceDetail.jsx`. Parameter `slug` dibaca dengan `useParams()` dan diteruskan ke `getServiceBySlug()` dari `src/data/services.js`.

## perilaku slug

| Kondisi | Hasil |
| --- | --- |
| Slug cocok dengan katalog | Halaman detail layanan dirender |
| Slug tidak ditemukan | Komponen `NotFound` dirender |

Daftar enam slug yang valid ada di halaman [Layanan](/pages/services).

## Isi halaman

1. **PageHero** — memakai gambar layanan sebagai sampul, breadcrumb Beranda › Layanan › judul, serta ringkasan dari katalog.
2. **Ringkasan dan deliverable** — foto portrait di sebelah kiri; di sebelah kanan, judul, `overview`, dan daftar `deliverables` dengan ikon centang.
3. **CTA** — ajakan menghubungi BMG dengan tombol ke `/contact`.

Semua field katalog berbentuk objek `{ id, en, zh }` dan dipilih lewat `localized(field, language)`. Teks tetap seperti "Lihat semua layanan" berasal dari bundle `service-detail` memakai `useStrings`. Tautan kembali ke `/services` tersedia di bawah daftar deliverable.

## Catatan

Halaman ini tidak menyimpan state lokal. Bila bahasa diganti saat halaman terbuka, `useLanguage()` memicu render ulang dan seluruh field katalog otomatis mengikuti bahasa baru. Gambar sampul dan judul kartu kategori diambil dari entri layanan yang sama dengan halaman daftar, sehingga kedua halaman tidak memiliki konten ganda.

## Terkait

- [Layanan](/pages/services) — daftar lengkap enam layanan
- [Kontak](/pages/contact) — formulir permintaan penawaran
