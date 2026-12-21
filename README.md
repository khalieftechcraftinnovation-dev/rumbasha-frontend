# Rumbasha Web — React + styled-components

Clone 1:1 dari **Rumbasha Learning Center** (https://rumbasha.vercel.app, aslinya Next.js + Tailwind) ke stack:

- **React 18** (JavaScript, Vite)
- **styled-components 6**: semua gaya ditulis ulang dari class Tailwind asli dengan nilai yang sama persis (lihat "Gaya" di bawah)
- **React Router 6** (`createBrowserRouter`, lazy loading, route guard)
- **Ant Design 5**: hanya dipakai di halaman dashboard
- **axios** (instance + interceptor + mock adapter)
- **react-i18next**: hanya Bahasa Indonesia (`id.json`, teks asli). English dimatikan sementara; `en.json` dan `LanguageSwitcher` masih disimpan

Font (Inter + Inter Tight), gambar, logo, dan ilustrasi asli di-host sendiri di `public/`.

## Menjalankan

```bash
npm install
cp .env.example .env.local          # dev
npm run dev                         # http://localhost:5173
cp .env.example .env.production     # build produksi, sesuaikan isinya
npm run build && npm run preview
```

File `.env*` tidak di-commit kecuali `.env.example`, jadi `.env.production` harus dibuat di mesin
yang menjalankan build. Tanpa `VITE_API_BASE_URL`, request axios (lead, login, dashboard) dilayani
**mock adapter** lokal (`src/services/mock`).
Data area admin & siswa belum lewat API: disimpan di browser (lihat "Area admin & siswa").

**Akun demo** (sama seperti di halaman login asli)

| Role  | Email                 | Sandi    |
| ----- | --------------------- | -------- |
| Siswa | nadia.aulia@gmail.com | siswa123 |
| Admin | rina@rumbasha.id      | admin123 |

## Routing

| Path                                                                       | Halaman           | Keterangan                                                                            |
| -------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------- |
| `/`                                                                        | `HomePage`        | 12 section beranda, anchor `#daftar #program #alumni #fasilitas #cabang #faq #kontak` |
| `/pricing?jenjang=sd\|smp\|sma\|elearning`                                 | `PricingPage`     | Tab mengganti URL tanpa reload (seperti aslinya)                                      |
| `/alumni`                                                                  | `AlumniPage`      | Kisah unggulan + testimoni dengan filter cabang                                       |
| `/alumni/rizky`                                                            | `AlumniStoryPage` | Detail kisah (alias lama `/alumni/rizky-pratama` di-redirect)                         |
| `/quiz-trial`, `/trial`                                                    | `QuizTrialPage`   | Form data, lalu 10 soal acak dengan timer 10 menit, lalu hasil                        |
| `/login`                                                                   | `LoginPage`       | Layar penuh, akun demo, redirect ke `?next=`                                          |
| `/admin/*`                                                                 | `pages/admin`     | Khusus role admin. Tamu diarahkan ke `/login?next=/admin` seperti aslinya             |
| `/student/*`                                                               | `pages/student`   | Khusus role siswa                                                                     |
| `*`                                                                        | `NotFoundPage`    | Replika 404 bawaan Next.js                                                            |
| `/program/:level`, `/syarat-ketentuan`, `/kebijakan-privasi`, `/dashboard` |                   | **Halaman tambahan** (tidak ada di situs asli), bergaya sama                          |

## Struktur folder

```
src/
├── content/          # SEMUA teks & data situs ({ id, en }) — edit konten di sini
│   ├── common.js     # navigasi, footer, FAQ, CTA, nomor WhatsApp
│   ├── home.js       # konten beranda
│   ├── pricing.js    # paket, tabel banding, langkah bergabung, FAQ paket
│   ├── alumni.js     # kisah alumni, testimoni, detail kisah Rizky
│   ├── quiz.js       # teks UI quiz & login, akun demo
│   ├── quizBank.js   # 118 soal quiz trial + kunci jawaban
│   └── extras.js     # halaman tambahan
├── components/
│   ├── motion/       # pengganti framer-motion: Motion, Presence, Reveal*, CountUp, Collapse, useParallax
│   ├── icons/        # ColorIcon (26 ikon berwarna) + ikon/dekorasi SVG asli
│   ├── ui/           # Eyebrow, SectionTitle, tombol, mixin transisi & animasi
│   ├── app-ui/       # design system area aplikasi (quiz, login): Button, Field, Input, Select, Badge, Card
│   ├── form/         # field Ant Design Form
│   └── common/       # CtaBanner, FaqSection, Breadcrumbs, PageHero, MathText, WhatsAppFloat, dll.
├── pages/            # halaman per peran lalu per menu: pages/<peran>/<menu>/
│   ├── landing/      # halaman publik, login, /dashboard, 404
│   ├── admin/        # satu folder per menu panel admin
│   └── student/      # satu folder per menu area siswa
├── layouts/          # main/, auth/, admin/, student/, UserMenu.jsx
├── shared/           # dipakai banyak menu: ui/, components/, admin/, student/, data/, store.js
├── services/         # api.js (axios default) + endpoints/ per domain + mock + quiz.js (penilaian quiz di browser)
├── styles/           # theme.js (token asli), mixins.js, GlobalStyle.js (preflight + keyframes), fonts.css
├── i18n/ · context/ · hooks/ · routes/ · utils/
public/
├── images/           # gambar asli
├── fonts/            # Inter & Inter Tight (woff2)
└── illustrations/    # maskot Rumbi
```

## Isi folder menu

```
pages/<peran>/<menu>/
├── index.jsx         # halaman menu (entry point)
├── XxxPage.jsx       # halaman tambah/ubah/detail milik menu itu
├── components/       # komponen khusus menu
├── forms/            # form
├── tables/           # XxxTable.jsx + XxxColumns.jsx
├── hooks/            # hook khusus menu
└── styles.js         # styled-components khusus menu
```

Folder hanya dibuat bila ada isinya. Route admin dan siswa ada di `src/routes/admin.jsx` dan `src/routes/student.jsx`.

## Area admin & siswa

**Halaman admin** (`/admin`): Beranda, Materi, Bank Soal, Image, Master Data, Quiz, Kode Akses, RUMATH, Leaderboard, Report Quiz, Report RUMATH, User, Calon Murid, Coin & Akses, Paket, Landing Page, Task, dan Pencarian.

**Halaman siswa** (`/student`): Beranda, Modul + pembaca PDF, Daily Quiz, Uji Kom & Tryout, RUMATH + video, layar pengerjaan, hasil & pembahasan, Peringkat, Paket & Coin, Notifikasi, Profil, Data diri, Riwayat, dan Pencarian.

**Gaya.** Hanya styled-components dan Ant Design. Tiap halaman atau komponen punya satu atau beberapa styled component (mis. `Wrapper`) di file yang sama, dan elemen di dalamnya diberi gaya lewat `className`. Warna diambil dari `theme.colors`, breakpoint dari `up.sm|md|lg|xl`, hover dari `hover` (`src/styles/theme.js`), dan transisi dari `src/styles/mixins.js`. Nama class berlaku untuk semua elemen di dalam `Wrapper`, termasuk komponen anak, jadi pakai nama yang spesifik (`quota-title`, bukan `title`).

**Data.** Data awal ada di `src/shared/data/*.json` (diambil dari situs asli memakai akun demo, baca saja). Perubahan disimpan di `localStorage` kunci `rumbasha_db_v1`; hapus kunci itu untuk kembali ke data awal. Admin dan siswa memakai koleksi yang sama (materi, soal, quiz, video) di browser yang sama. Untuk backend sungguhan, ganti `src/shared/store.js`, `src/shared/student/actions.js`, dan pemanggilan `db.*` di halaman admin dengan API.

**Berbeda dari aslinya** (tidak ada server atau dependensi tambahan):

- Import massal memakai **CSV**, bukan `.xlsx`. Export juga CSV.
- "Unduh PDF" dan "Export PDF" membuka dialog cetak browser (pilih _Save as PDF_).
- Layar pengerjaan quiz disusun sendiri mengikuti pola Quiz Trial, karena di situs asli layar itu baru terbuka setelah quiz dimulai (mengubah data).
- Rumus nilai, poin, soal acak, dan soal hitung RUMATH untuk pengerjaan baru adalah perkiraan.
- Peringkat belum bisa dirinci per periode, mapel, atau per quiz. Dashboard admin dan laporan memakai angka potret, tidak dihitung ulang dari pengerjaan baru.
- Belum tersambung: coin/paket/data akun yang diubah admin tidak memengaruhi akun siswa yang login; editor Landing Page tidak mengubah halaman publik; data dari Quiz Trial tidak masuk ke Calon Murid.
- Pembayaran disimulasikan, ganti kata sandi tidak mengubah akun demo, dan file PDF materi yang diupload tidak disimpan.

## Catatan

- **Animasi**: framer-motion tidak ada di package.json. Semua efek (fade-in saat scroll, spring, parallax, carousel, count-up, accordion) dibuat ulang di `src/components/motion` dengan durasi dan easing yang sama.
- **Quiz trial**: di situs asli, penyimpanan data dan penilaian dilakukan server action. Di sini keduanya berjalan di browser (`src/services/quiz.js`), dan data calon murid dikirim ke `POST /leads`. Kunci jawaban, gambar, dan tabel soal diambil dari data panel admin asli.
- **Nomor WhatsApp** diatur lewat `VITE_WHATSAPP_NUMBER`.
- **Deploy**: `dist/` dilayani nginx. Server perlu fallback SPA ke `index.html` serta proxy
  `/api/v1` dan `/storage` ke backend, sama seperti proxy dev di `vite.config.js`.
