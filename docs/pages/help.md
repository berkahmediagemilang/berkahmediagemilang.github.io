# Bantuan (`/help`)

Pusat dukungan kecil. `PageHero`-nya tidak memuat gambar dan mengarahkan pengunjung ke tiga tujuan, tanpa formulir sendiri.

## Yang bisa ditemukan

| Tile | Tujuan | Ikon |
| --- | --- | --- |
| Kontak | `/contact` | Headset |
| Privasi | `/privacy` | ShieldCheck |
| Tanya jawab | `/faq` | MessageCircleQuestion |

Satu baris petunjuk berikon `LifeBuoy` berada di atas tile. Tiap tile menampilkan judul, deskripsi singkat, dan petunjuk ajakan. Semuanya kecuali ikon dibaca dari bundle lokal.

## Tautan ke mana

- [Kontak](/pages/contact) untuk bertanya langsung ke tim.
- [Tanya jawab](/pages/faq) untuk jawaban umum.
- [Kebijakan privasi](/pages/privacy) untuk pertanyaan data.

## Draf atau batasan

Halaman bersifat statis: tanpa formulir, filter, atau permintaan jaringan. Semua tile adalah tautan router, sehingga navigasi tetap berada di dalam aplikasi single-page.

**Untuk maintainer**

- **Route:** `/help` → `src/pages/Help.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `help` via `useStrings({ id, en, zh })`; ikon dikunci menurut nama tile.
- **Data:** tidak ada; tujuan tile adalah konstanta lokal di komponen.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
