# Pusat Bantuan (`/help`)

Halaman ini dirender oleh `src/pages/Help.jsx`. Halaman memakai `PageHero` tanpa gambar, dengan breadcrumb Beranda › Bantuan.

## Tautan bantuan

Bagian utama menampilkan petunjuk singkat dan tiga kartu:

| Kartu | Tujuan | Ikon |
| --- | --- | --- |
| Hubungi kami | `/contact` | `Headset` |
| Kebijakan privasi | `/privacy` | `ShieldCheck` |
| Pertanyaan umum | `/faq` | `MessageCircleQuestion` |

Daftar kartu didefinisikan lokal sebagai pasangan `key` dan `to`. Ikon juga dipetakan lokal menurut `key`, sedangkan judul, deskripsi, dan teks tautan seluruhnya berasal dari bundle `help`. Pola ini menjaga teks tetap dapat diterjemahkan tanpa percabangan hard-coded di komponen.

Gaya kartu memakai kelas `.help-tiles` dan `.help-tile` dari `src/assets/css/help.css`, yang diimpor lewat `src/index.css`.

## Catatan teknis

Halaman ini dimuat sebagai chunk tersendiri melalui `lazy()` pada router. `PageHero` dipanggil tanpa prop `image`, sehingga tidak ada foto sampul dan bagian atas halaman hanya memuat eyebrow, judul, dan narasi singkat.

## Terkait

- [Pertanyaan umum](/pages/faq) — pencarian dan daftar tanya jawab
- [Kebijakan privasi](/pages/privacy) — sembilan bagian kebijakan
- [Kontak](/pages/contact) — formulir dan detail kontak
