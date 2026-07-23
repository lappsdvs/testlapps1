# Inventory Dragon Ball PWA

Mini web app inventori reagen dan bahan makmal untuk Jabatan Perkhidmatan Veterinar.

## Kandungan Projek

```text
inventory-dragonball-pwa/
├── index.html
├── app.js
├── styles.css
├── data.json
├── manifest.webmanifest
├── sw.js
├── SYSTEM_OVERVIEW.md
├── README.md
└── assets/
    └── logo-dvs.png
```

## Cara Jalankan

### Pilihan 1 — VS Code Live Server
1. Buka folder projek dalam VS Code.
2. Pasang extension **Live Server**.
3. Klik kanan `index.html`.
4. Pilih **Open with Live Server**.

### Pilihan 2 — Python Local Server

```bash
cd inventory-dragonball-pwa
python -m http.server 8080
```

Buka `http://localhost:8080`.

> Jangan buka terus menggunakan `file://` kerana `data.json`, service worker dan fungsi PWA memerlukan HTTP/HTTPS.

## Akaun Demo

| Role | Username | Password |
|---|---|---|
| ADMIN | admin | Admin@123 |
| USER | user | User@123 |

Credential ini untuk demo tempatan sahaja. Jangan deploy credential demo ini sebagai sistem production.

## Install Pada Telefon/Tablet

### Android / Chrome
1. Buka URL aplikasi melalui HTTPS.
2. Tekan menu browser.
3. Pilih **Install app** atau **Add to Home screen**.

### iPhone / iPad / Safari
1. Buka URL aplikasi.
2. Tekan butang **Share**.
3. Pilih **Add to Home Screen**.
4. Tekan **Add**.

## Deploy Paling Mudah

Aplikasi boleh diletakkan pada:
- GitHub Pages;
- Cloudflare Pages;
- Netlify;
- Vercel.

Semua platform tersebut menyediakan HTTPS, yang diperlukan untuk PWA production.

## Role dan Keselamatan

`ADMIN` boleh mengurus rekod demo pada browser semasa. `USER` hanya boleh melihat data.

Sistem ini ialah front-end prototype. Untuk login kuat dan data sebenar:
- sambungkan kepada Google Apps Script/Firebase/Supabase;
- semak role pada backend;
- gunakan password hash;
- tambah OTP/MFA bagi admin;
- rekod audit trail;
- jangan simpan credential dalam JavaScript.

## Tukar Data

Edit `data.json` menggunakan struktur berikut:

```json
{
  "no": 1,
  "nama": "Sodium Chloride 0.9%",
  "kategori": "Larutan",
  "kuantiti": 12,
  "unit": "botol",
  "tarikhTerima": "2025-01-10",
  "tarikhLuput": "2027-01-10",
  "lokasi": "Rak A1",
  "suhu": "Suhu Bilik",
  "status": "Aktif"
}
```

Untuk production, jangan edit fail secara manual. Sambungkan aplikasi kepada pangkalan data atau Google Sheets melalui API terkawal.

## Nota Future Reference

- Zon masa jam: `Asia/Kuala_Lumpur`.
- Data asal: `dummy-data.xlsx`.
- Helaian utama: `dummy-data.csv`.
- Logo: `assets/logo-dvs.png`.
- PWA cache name boleh dinaikkan dalam `sw.js` apabila versi berubah.
