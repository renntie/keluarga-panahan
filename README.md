# 🎯 Keluarga Panahan — Landing Page

Website landing page modern & elegan untuk Club Panahan "Keluarga Panahan".  
Dibangun dengan **React 18 + Vite + Tailwind CSS 3**.

---

## 📁 Struktur File

```
keluarga-panahan/
├── public/
│   ├── favicon.svg          ← favicon panahan
│   └── logo.png             ← ⚠️ LETAKKAN LOGO CLUB DI SINI
│
├── src/
│   ├── components/
│   │   ├── Icons.jsx         ← semua SVG icon
│   │   ├── Logo.jsx          ← komponen logo + nama club
│   │   ├── Navbar.jsx        ← navbar responsive + mobile drawer
│   │   ├── Hero.jsx          ← section hero / beranda
│   │   ├── Layanan.jsx       ← section layanan / program
│   │   ├── Keunggulan.jsx    ← section keunggulan
│   │   ├── Harga.jsx         ← section harga / paket
│   │   ├── Testimoni.jsx     ← section testimoni
│   │   ├── Kontak.jsx        ← section kontak + form WA
│   │   ├── Footer.jsx        ← footer
│   │   └── WhatsappFloat.jsx ← tombol WA mengambang
│   │
│   ├── hooks/
│   │   └── useReveal.js      ← custom hook IntersectionObserver (scroll reveal)
│   │
│   ├── utils/
│   │   └── constants.js      ← ⚙️ semua data & konfigurasi (WA number, konten, dll)
│   │
│   ├── App.jsx               ← root component
│   ├── main.jsx              ← entry point React
│   └── index.css             ← Tailwind + custom CSS
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Cara Setup & Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```
Buka browser: `http://localhost:5173`

### 3. Build untuk production
```bash
npm run build
```
Output siap deploy ada di folder `dist/`.

---

## ⚙️ Konfigurasi Wajib

Edit file **`src/utils/constants.js`**:

```js
// Ganti dengan nomor WhatsApp club (format: 62 + nomor tanpa 0 awal)
export const WA_NUMBER = "6281234567890";

// Ganti dengan email club
export const EMAIL = "info@keluargapanahan.id";

// Ganti dengan username Instagram
export const INSTAGRAM = "@keluargapanahan";
```

### Logo
Letakkan file logo di `public/logo.png`.  
Jika logo belum ada, fallback otomatis tampil icon panah.

---

## 🎨 Kustomisasi Konten

Semua data (teks, harga, testimoni, fitur) ada di satu file:

| File | Isi |
|------|-----|
| `src/utils/constants.js` | Nomor WA, email, data layanan, harga, testimoni, jam buka |
| `src/components/Hero.jsx` | Headline, sub-copy, statistik |
| `src/index.css` | Warna, font, animasi custom |
| `tailwind.config.js` | Konfigurasi warna gold & font |

---

## 🖌️ Warna & Tema

| Token | Nilai | Keterangan |
|-------|-------|------------|
| `gold-400` | `#facc15` | Aksen utama terang |
| `gold-500` | `#EAB308` | Aksen utama |
| `gold-600` | `#ca8a04` | Aksen gelap |
| Background | `#0a0a0a` | Hitam utama |
| Background alt | `#080800` | Hitam kekuningan |

Font: **Cinzel** (heading) + **Raleway** (body)

---

## 📦 Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload folder dist/ ke Netlify
```

### Hosting Manual
```bash
npm run build
# Copy isi folder dist/ ke hosting Anda
```
