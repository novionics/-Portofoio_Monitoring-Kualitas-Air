# Rancangan: Website Portofolio dan Dokumentasi Air

Tanggal: 2026-12-17. Status: menunggu persetujuan.

## Tujuan

Mengubah dashboard sensor satu halaman menjadi website portofolio yang memamerkan proyek air (filter air KKN 068 dan monitoring ESP32), dengan dokumentasi tentang air di dalamnya. Pembaca utama: perekrut, dosen, calon klien.

Berhasil jika pembaca bisa memahami masalah, solusi, peran pembuat, dan keterbatasan proyek tanpa membuka file Word atau repository.

## Bukan bagian pekerjaan ini

- Portofolio proyek lain di luar air.
- Login, CMS, komentar, pencarian, bahasa kedua.
- Mengubah firmware ESP32, wiring, atau skema database.

## Yang harus dihindari

- Menyiratkan air hasil filter aman diminum.
- Menampilkan data simulasi atau data lama seolah pembacaan langsung.
- Menerbitkan nama warga atau naskah acara KKN.

## Pendekatan

| Pilihan | Untung | Rugi |
|---|---|---|
| **Next.js (dipilih)** | Sesuai stack pembuat; ikut menjadi bukti kemampuan | Penyiapan paling banyak |
| Astro | Ringan, cocok untuk situs tulisan | Framework di luar stack |
| HTML biasa | Tanpa build | Menu dan tata letak tersalin di tiap halaman |

## Halaman

| Route | Isi |
|---|---|
| `/` | Ringkasan proyek, peran pembuat, teknologi, pintu ke bagian lain |
| `/proyek` | Studi kasus: masalah air bersih di Teganing 3, rancangan filter (CAD, diagram, bahan, biaya), alat IoT, dashboard, keterbatasan |
| `/dokumentasi` | Daftar artikel |
| `/dokumentasi/[slug]` | `dasar-air`, `parameter-kualitas`, `air-mengandung-logam`, `air-keruh`, `air-berbau-berwarna`, `air-berkapur`, `filter-air` (bahan, fungsi, harga, diagram, rakit, rawat) |
| `/monitoring` | Dashboard sensor |

## Keputusan teknis

- Next.js App Router, TypeScript, Tailwind CSS, npm. Server Components; `use client` hanya untuk dashboard.
- Artikel berupa file Markdown di `content/`, dirender statis saat build.
- Aplikasi Next.js berada di root repository. Folder `WEBSITE/` lama dihapus setelah halaman `/monitoring` setara; `.ino` dan `.sql` di dalamnya dipindah ke `PROGRAM_ESP32/` dan `supabase/`. **Root Directory di pengaturan Vercel perlu diubah oleh pemilik.**
- Folder `.Lainnya/`, `FILTER AIR/`, dan `PROGRAM_ESP32/` yang ada tidak diubah.

## Konten

- Sumber utama: dokumen di `FILTER AIR/Dokumen/`, dirapikan bahasanya.
- Tambahan umum (dasar air, standar kualitas) dari Kemenkes atau WHO, dengan tautan. Klaim di dokumen asli yang bertentangan dengan sumber resmi (misalnya air keruh "tidak terlalu berbahaya jika direbus") dikoreksi dan dicatat saat serah terima.
- Halaman filter dan proyek memuat peringatan: rancangan belum diuji lab, dampak jangka panjang belum diketahui.
- Harga ditandai sebagai perkiraan saat KKN.
- Foto bahan di dokumen Word tampak diambil dari toko daring, jadi tidak dipakai. Gantinya diagram yang digambar ulang dan foto milik sendiri jika ada.

## Dashboard

Data tetap dari tabel Supabase `water_quality`. Yang berubah:

- Ambil data tiap 5 detik (sebelumnya 1 detik) dan riwayat dibatasi 50 baris (sebelumnya seluruh tabel).
- Tampilkan waktu pembacaan terakhir. Jika lebih dari 1 menit, tandai "alat tidak aktif".
- Keterangan bahwa data bisa berasal dari program simulasi (`DUMMY-TURBIDITY_TDS_PH`).
- Perbaiki status kekeruhan. Kolom `turbidity` berisi tegangan, dan pada sensor jenis ini tegangan **turun** saat air makin keruh. Dashboard sekarang membacanya terbalik. Tanpa kalibrasi, tampilkan tegangan beserta penjelasan arahnya, tanpa vonis "Normal".
- Kunci anon Supabase dipindah ke environment variable.

## Masalah yang dicatat, tidak dikerjakan

- Siapa pun bisa mengisi tabel `water_quality` (policy insert publik).
- `README.MD` menyebut TDS di GPIO 35 dan turbidity di GPIO 32; program gabungan memakai kebalikannya.

## Pengujian

Vitest untuk logika status dan data usang; `next build` harus lolos; cek tampilan di layar ponsel dan desktop.

## Diserahkan ke pelaksana

Desain visual, tata letak, gaya bahasa artikel, struktur komponen.

## Asumsi (mohon dikoreksi)

- Bahasa Indonesia.
- Filter disebut karya kelompok KKN 068; nama yang tampil sebagai pembuat: **novionics** (diputuskan pemilik; nama pribadi tidak ditampilkan), dengan peran pada bagian teknik dan IoT.
