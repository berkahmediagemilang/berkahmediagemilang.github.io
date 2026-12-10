# Kontak (`/contact`)

Halaman kontak menggabungkan formulir dengan detail kantor dan tautan peta. Ini titik konversi utama situs dan tujuan beberapa ajakan bertindak.

## Yang bisa ditemukan

| Field | Kontrol |
| --- | --- |
| Nama | Input teks, wajib |
| Email | Input email, wajib |
| Telepon | `react-phone-number-input`, negara awal ID, format internasional |
| Pertanyaan | Select dengan empat jenis awal plus "Lainnya" terlokalisasi |
| Pesan | Textarea, wajib |

Sidebar mencantumkan alamat kantor Bandung, `hello@bmg.co.id`, `+62 812-3456-7890`, dan jam kerja (Senin–Jumat, 09.00–18.00 WIB). Ubin peta menuju Google Maps.

## Tautan ke mana

- [Bantuan](/pages/help) dan [Tanya jawab](/pages/faq) untuk dukungan sebelum menulis.
- [Kebijakan privasi](/pages/privacy) untuk penanganan data yang dikirim.
- Tautan Google Maps untuk alamat kantor.

## Draf atau batasan

Tidak ada backend atau endpoint API. Pengiriman membuka klien email pengunjung dengan subjek dan isi yang di-encode, lalu halaman menampilkan pesan "terkirim". Membuka aplikasi email bukan bukti pesan sampai.

**Untuk maintainer**

- **Route:** `/contact` → `src/pages/Contact.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `contact` via `useStrings({ id, en, zh })`.
- **Data:** tidak ada; `handleSubmit` memakai `FormData` dan `window.location.href = mailto:...`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
