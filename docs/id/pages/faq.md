# Pertanyaan Umum (`/faq`)

Halaman ini dirender oleh `src/pages/FAQ.jsx` dengan `PageHero` dan breadcrumb Beranda › FAQ.

## Pencarian

Kolom pencarian menyaring daftar pertanyaan berdasarkan `q` dan `a` dari bundle `faq`. Nilai yang diketik dinormalisasi menjadi huruf kecil dan dipangkas sebelum dibandingkan. Hasil filter diberi nomor urut dua digit (`01`, `02`, dan seterusnya) berdasarkan indeks asli, bukan indeks hasil filter.

Teks penghitung memakai templat `countLabel` dengan pengganti `{shown}` dan `{total}`, lalu dibacakan pembaca layar melalui `aria-live="polite"`.

## Daftar tanya jawab

Setiap entri memakai elemen `<details>` native. Hanya entri pertama yang dibuka secara default, dan hanya ketika tidak ada pencarian aktif. Ikon `Plus` di dalam `<summary>` menandai item yang dapat dibuka. Gaya berada di `src/assets/css/faq.css` (`.faq-tools`, `.faq-list`, `.faq-item`, `.faq-summary`, `.faq-answer`).

Bila tidak ada hasil, halaman menampilkan pesan kosong beserta tombol ke `/contact`. Tombol lain ke halaman yang sama tersedia di bawah daftar untuk pertanyaan yang belum terjawab.

## Data dan teks

Seluruh pertanyaan dan jawaban berasal dari array `items` pada bundle `faq`. Daftar yang sudah difilter dihitung dengan `useMemo()` agar tidak dihitung ulang setiap render tanpa perubahan query. Halaman ini tidak mengirim data ke server; satu-satunya aksi eksternal adalah tautan ke halaman kontak.

## Terkait

- [Pusat bantuan](/pages/help) — pintu ke FAQ, privasi, dan kontak
- [Kontak](/pages/contact) — formulir pertanyaan
