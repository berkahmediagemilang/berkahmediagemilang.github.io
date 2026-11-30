# Kontak (`/contact`)

Halaman ini dirender oleh `src/pages/Contact.jsx` dengan `PageHero` dan breadcrumb Beranda › Kontak.

## Formulir

| Kolom | Keterangan |
| --- | --- |
| Nama | Wajib, `autocomplete="name"` |
| Email | Wajib, tipe `email` |
| Telepon | Wajib, memakai `PhoneInput` dengan `defaultCountry="ID"`, `international`, dan bendera dari `react-phone-number-input/flags` |
| Jenis pertanyaan | Pilihan Event Planning (default), Event Production, Brand Activation, Media & Digital, serta opsi Lainnya yang terlokalisasi |
| Pesan | Wajib, berupa `textarea` |

## Pengiriman

Tidak ada backend. Saat formulir dikirim, `handleSubmit` mengumpulkan nilai lewat `FormData`, lalu menyusun URL:

```text
mailto:hello@bmg.co.id?subject=<subject>&body=<body>
```

Subjek diawali `Inquiry:`, sementara isi memuat nama, email, telepon, dan pesan. `window.location.href` membuka aplikasi email pengguna, lalu state `sent` ditetapkan `true` sehingga pesan sukses muncul di sebelah tombol kirim.

:::warning
Karena pengiriman bergantung pada klien email, pesan hanya terkirim jika pengguna menyelesaikan proses di aplikasi emailnya. Pastikan alamat dan nomor yang tercantum di halaman sesuai dengan data resmi BMG.
:::

## Informasi kontak

Sidebar menampilkan alamat, email `hello@bmg.co.id`, telepon `+62 812-3456-7890`, dan jam operasional. Teks alamat dan jam berasal dari bundle `contact`, sehingga ikut berubah saat bahasa diganti. Di bawahnya ada gambar peta yang mengarah ke `https://maps.google.com/?q=Jl.+Tamblong+No.46,+Bandung` dalam tab baru.
