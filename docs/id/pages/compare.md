# Perbandingan (`/bandingkan`)

Halaman ini dirender oleh `src/pages/Compare.jsx`. Tujuannya membandingkan tampilan situs sebelum dan sesudah redesign secara berdampingan. Tautan ke halaman ini tersedia di footer aplikasi.

## Kontrol

Dua kelompok tombol tersedia:

- Pilihan halaman: Beranda, Tentang Kami, Layanan, Acara, dan Kontak. State `page` menentukan jalur pada kedua iframe.
- Pilihan perangkat: Desktop atau Seluler. Mode seluler membatasi lebar bingkai menjadi maksimal 390 piksel.

Setiap tombol memakai `aria-pressed` untuk menunjukkan pilihan aktif.

## Jalur iframe

| Sisi | Jalur |
| --- | --- |
| Sebelum (klasik) | `/classic/#/<route>` |
| Sesudah (saat ini) | `/` atau `/<route>` |

Fungsi `toClassicPath()` menerjemahkan satu perbedaan nama rute: halaman Acara pada situs saat ini memakai `/event`, sedangkan arsip klasik memakai `/portfolio`. Jalur klasik hanya dapat dimuat bila build `classic/` tersedia; folder ini gitignored dan dilewati dalam CI bila tidak ada.

Kedua bingkai memiliki tinggi `78vh` dengan minimum 520 piksel, serta tautan *Buka penuh* pada caption masing-masing. Semua label berasal dari bundle `compare`.

## Catatan

Halaman ini tidak memakai `PageHero`; hanya satu `section` dengan judul, subjudul, kontrol, dan dua `figure` berisi iframe.
