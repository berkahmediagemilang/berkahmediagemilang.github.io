# Acara (`/event`)

Arsip acara utama dan tujuan redirect `/portfolio`. Menggabungkan grid berfilter dan berhalaman dengan linimasa gelap per tahun dari acara masa lalu.

## Yang bisa ditemukan

| Bagian | Isi |
| --- | --- |
| Hero | `PageHero` dengan foto dan breadcrumb Beranda → Acara |
| Filter & grid | Enam tombol kategori di atas enam kartu per halaman |
| Arsip acara | Linimasa 15 data acara, dikelompokkan per tahun |
| CTA | Tautan ke Kontak |

Filter-nya adalah Semua Acara, Mice & Professional, Public & Community, Corporate, Gathering & Team Building, dan Sport Events. Tombol menampilkan `aria-pressed`, dan mengganti filter mengulang halaman ke halaman 1.

## Tautan ke mana

- [Detail acara](/pages/event-detail) dari setiap kartu.
- [Kontak](/pages/contact) dari CTA penutup.
- [Bandingkan](/pages/compare) — arsip classic memetakan rute `portfolio` ke sini.

## Draf atau batasan

Grid memakai `AnimatePresence mode="wait"` yang dikunci oleh filter dan halaman. Arsip menampilkan tiga grup tahun terbaru dan maksimal tiga acara per tahun, dengan jumlah "+N acara lainnya".

**Untuk maintainer**

- **Route:** `/event` → `src/pages/Event.jsx`; `/portfolio` dialihkan ke sini dengan `<Navigate to="/event" replace />`.
- **Copy:** bundle `event` via `useStrings({ id, en, zh })`.
- **Data:** `events`, `categoryLabels`, `formatEventDate()`, `sortEventsByDateDesc()` dari `src/data/events.js`.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
