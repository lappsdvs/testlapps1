# Spesifikasi Sistem Inventori Reagen & Bahan Makmal

## 1. Ringkasan

Mini web app ini dibina berdasarkan fail `dummy-data.xlsx` dan mengandungi **23 rekod inventori** daripada helaian utama `dummy-data.csv`.

Sistem direka sebagai Progressive Web App (PWA), supaya boleh:
- digunakan melalui browser desktop;
- dipasang pada telefon Android;
- dipasang pada iPhone/iPad melalui Safari;
- digunakan dalam mod asas tanpa internet selepas lawatan pertama.

## 2. Struktur Data

| Medan | Jenis | Keterangan |
|---|---|---|
| No | Nombor | Nombor rekod |
| Nama Reagen/Bahan | Teks | Nama bahan, reagen, kit atau bekalan |
| Kategori | Teks | Kumpulan inventori |
| Kuantiti Stok | Nombor | Baki stok semasa |
| Unit | Teks | Botol, kit, vial, unit dan sebagainya |
| Tarikh Terima | Tarikh | Tarikh bahan diterima |
| Tarikh Luput | Tarikh | Tarikh tamat penggunaan |
| Lokasi Simpan | Teks | Rak, peti sejuk, stor atau almari |
| Suhu Simpan | Teks | Keperluan suhu penyimpanan |
| Status | Pilihan | Aktif, Akan Luput, Luput, Tamat Stok atau Stok Rendah |

## 3. Status Semasa Berdasarkan Data

- **Aktif:** 13 rekod
- **Tamat Stok:** 1 rekod
- **Akan Luput:** 6 rekod
- **Luput:** 2 rekod
- **Stok Rendah:** 1 rekod

## 4. Role Pengguna

### ADMIN
- Melihat semua rekod.
- Menambah, mengubah dan memadam rekod dalam demo tempatan.
- Mengeksport data semasa sebagai JSON.
- Melihat ringkasan statistik dan carta status.

### USER
- Melihat dashboard dan senarai inventori.
- Membuat carian dan penapisan.
- Tidak dibenarkan mengubah rekod.

## 5. Keselamatan Login yang Dicadangkan

Paparan login menggunakan:
- pemilihan role;
- kata laluan dengan butang tunjuk/sembunyi;
- CAPTCHA matematik ringkas;
- had cubaan login dan tempoh lockout;
- auto logout selepas tempoh tidak aktif;
- mesej ralat umum bagi mengurangkan pendedahan akaun.

> **Penting:** Fail HTML/PWA statik tidak boleh menyediakan keselamatan production sebenar kerana kod dan credential berada pada peranti pengguna. Production hendaklah menggunakan backend seperti Google Apps Script, Firebase Authentication, Supabase atau server sendiri.

Keselamatan production yang disyorkan:
1. Password disimpan sebagai hash Argon2id/bcrypt/PBKDF2 di server.
2. MFA/OTP untuk ADMIN.
3. Rate limiting berdasarkan akaun dan IP.
4. Session token pendek, secure cookie, HTTPS dan CSRF protection.
5. Audit trail bagi login, tambah, ubah dan padam.
6. Role authorization disahkan oleh backend, bukan UI sahaja.
7. Backup berkala dan principle of least privilege.

## 6. Tema Visual

Tema diinspirasikan warna Dragon Ball:
- Jingga utama;
- Biru gelap;
- Kuning tenaga;
- Putih;
- Aksen merah.

Logo Jabatan Perkhidmatan Veterinar digunakan pada header.

## 7. Carta

Dashboard menyediakan carta pie bergaya 3D menggunakan SVG berlapis. Carta menunjukkan pecahan rekod mengikut status.

## 8. Masa

Header memaparkan jam masa nyata zon `Asia/Kuala_Lumpur`.

## 9. Sumber Data

- Google Spreadsheet: ID `1kXX5CSBOHGttueKWyEpd2c0SINoq-NHKPVLiGz2Orwo`
- Helaian dirujuk: `gid=1933931771`
- Salinan kerja: `dummy-data.xlsx`
