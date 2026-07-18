# Voltase — Kalkulator Tagihan Listrik Rumah Tangga

Aplikasi web untuk mencatat pelanggan listrik dan menghitung tagihan
bulanan otomatis, dengan sistem **login & register**. Dibuat dengan
**Next.js (JavaScript)**.

## Alur Aplikasi

```
Landing ("/")
   ├─ belum login -> tombol Masuk / Daftar
   └─ sudah login -> otomatis diarahkan ke Dashboard

/register  -> buat akun baru (langsung login otomatis)
/login     -> masuk dengan akun yang sudah ada

/dashboard (MENU UTAMA, wajib login)
   ├─ ringkasan jumlah pelanggan & total tagihan
   └─ form input: nama pelanggan, golongan daya, pemakaian (kWh)
      -> tagihan dihitung & disimpan otomatis

/daftar (wajib login)
   └─ tabel semua pelanggan (data bersama, terlihat semua akun) + hapus
```

Halaman `/dashboard` dan `/daftar` dilindungi oleh `src/proxy.js`
(dulu bernama middleware) — kalau belum login, otomatis diarahkan ke
`/login`.

## Konsep Pemrograman yang Diterapkan

| Konsep | Lokasi di kode |
|---|---|
| Variabel | Hampir di semua file, mis. state form di `FormTambahPelanggan.jsx` |
| Array | `DAFTAR_TARIF`, `daftarPelanggan`, `daftarUser` |
| Perulangan | `for...of` di `src/lib/tarif.js` & `src/lib/userStore.js`, `.map()` di halaman daftar/tarif |
| Fungsi (return value) | `hitungTagihan()`, `cariTarif()`, `formatRupiah()`, `cocokkanPassword()` |
| Prosedur (tanpa return) | `validasiInputPelanggan()`, `simpanPelanggan()`, `tetapkanCookieSesi()` |
| Input - Output | Form register/login/tambah (input) dan tabel/dashboard (output) |

## Struktur Folder

```
src/
├── proxy.js                    -> proteksi halaman (wajib login)
├── app/
│   ├── page.js                 -> Landing (publik)
│   ├── login/page.js           -> Form login
│   ├── register/page.js        -> Form register
│   ├── dashboard/page.js       -> Menu utama (form input pelanggan)
│   ├── daftar/page.js          -> Daftar pelanggan & tagihan
│   └── api/
│       ├── auth/{login,register,logout}/route.js
│       └── pelanggan/route.js dan pelanggan/[id]/route.js
├── lib/
│   ├── auth.js                 -> hashing password & sesi login (JWT cookie)
│   ├── userStore.js            -> penyimpanan akun (array user)
│   ├── tarif.js                -> array tarif + fungsi & prosedur hitung
│   └── store.js                -> penyimpanan data pelanggan
└── components/
    ├── Navbar.jsx               -> navigasi (beda tampilan login/belum)
    └── TombolLogout.jsx
```

## Menjalankan di Komputer Sendiri

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. File `.env.local` sudah disertakan berisi
`AUTH_SECRET` acak khusus untuk pengembangan lokal (jangan dipakai di
production). Tanpa Vercel KV, data (akun & pelanggan) tersimpan sementara
di memori server — hilang saat server di-restart. Ini normal untuk mode
testing lokal.

## Deploy ke Vercel

1. Push folder project ini ke sebuah repository GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import
   repository → **Deploy**.
3. **Wajib**: tambahkan environment variable `AUTH_SECRET` (string acak,
   bebas, minimal 32 karakter) di Project Settings → Environment
   Variables. Ini dipakai untuk menandatangani sesi login. Contoh
   membuatnya di terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. Supaya data (akun & pelanggan) **tersimpan permanen dan sama untuk
   semua pengunjung**:
   - Tab **Storage** di dashboard Vercel → **Create Database** → pilih
     **KV** (Upstash Redis, paket gratis tersedia).
   - **Connect Project** ke project Anda — Vercel otomatis menambahkan
     `KV_REST_API_URL` dan `KV_REST_API_TOKEN`.
   - Redeploy project.
5. Selesai — buka URL `*.vercel.app`, daftar akun, dan mulai mencatat
   pelanggan. Siapa pun yang membuka link dan login akan melihat daftar
   pelanggan yang sama.

## Catatan

- Tarif listrik pada `src/lib/tarif.js` mengacu pada tarif PLN Triwulan
  II 2026, bisa diubah sesuai kebutuhan tugas.
- Formula tagihan disederhanakan (`kWh × tarif per kWh`), belum
  menghitung biaya beban/PPJ agar mudah dijelaskan.
- Password akun di-hash dengan bcrypt sebelum disimpan (tidak pernah
  disimpan dalam bentuk teks biasa).
