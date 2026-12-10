# Tanya jawab (`/faq`)

Daftar empat pertanyaan yang bisa dicari, ditampilkan sebagai akordion native. Halaman ini bagian dari kelompok dukungan yang dicapai dari pusat bantuan dan footer.

## Yang bisa ditemukan

- `PageHero` tanpa gambar latar, diikuti baris alat bantu.
- Kolom pencarian dengan hitungan langsung, seperti "Menampilkan {shown} dari {total}".
- Pertanyaan bernomor awal dua digit, masing-masing di elemen ``<details>`` native.
- Kondisi kosong dengan tombol kontak saat tidak ada kata kunci yang cocok.

Keempat pertanyaan mencakup cara menghubungi BMG, acara di luar Bandung, waktu perencanaan (biasanya 2 sampai 8 minggu), dan koordinasi vendor.

## Tautan ke mana

- [Bantuan](/pages/help) lewat kelompok dukungan.
- [Kontak](/pages/contact) dari kondisi kosong dan tombol tetap "Masih punya pertanyaan?".

## Draf atau batasan

Pencarian memangkas dan mengubah huruf kata kunci menjadi kecil sebelum mencocokkan teks pertanyaan dan jawaban. Item pertama dibuka secara awal hanya saat kolom pencarian kosong.

**Untuk maintainer**

- **Route:** `/faq` → `src/pages/FAQ.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `faq`; pertanyaan dan jawaban berasal dari `t.items`.
- **Data:** tidak ada; hasil difilter di sisi klien dari teks lokal.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
