import type { Metadata } from "next";
import Link from "next/link";
import { Markdown } from "@/app/components/markdown";

export const metadata: Metadata = { title: "Proyek" };

const CAD_URL =
  "https://github.com/novionics/-Portofoio_Monitoring-Kualitas-Air/tree/main/FILTER%20AIR/CAD";

const story = `
## Masalah

Menurut informasi dari dukuh setempat, warga Teganing 3 mengalami masalah air bersih, juga kesulitan air saat kemarau. Proyek ini hanya menangani masalah pertama: kualitas air.

## Rancangan filter

Tabung filter FRP pabrikan berharga sekitar Rp 3–4 juta. Kami membuat alternatif yang meniru prinsipnya dengan bahan yang mudah didapat.

![Skema dua pilihan badan filter](/diagram-filter.svg)

Media yang dipakai: pasir silika, batu zeolit, karbon aktif, resin softener, dan dakron. Badan filternya bisa housing siap pakai (sekitar Rp 51.000) atau pipa 3 inci 20 cm (sekitar Rp 6.600) dengan dua sambungan. Semua harga adalah perkiraan saat KKN. Rinciannya ada di [artikel filter air](/dokumentasi/filter-air).

Komponen dimodelkan di Autodesk Inventor. [Lihat file CAD](${CAD_URL}).

## Alat IoT

Alat ini proyek terpisah yang dikerjakan novionics, bukan bagian dari program KKN dan tidak dinyatakan terpasang di Teganing 3. ESP32 membaca tiga sensor dan mengirim hasilnya ke database Supabase.

| Sensor | Pin ESP32 |
|---|---|
| TDS | GPIO 32 |
| Turbidity | GPIO 35 |
| pH | GPIO 34 |

## Dashboard

Halaman [Monitoring](/monitoring) menampilkan pembacaan terakhir, grafik, dan riwayatnya.

## Keterbatasan

> Rancangan ini belum diuji lab. Dampak jangka panjangnya belum diketahui. Jangan menganggap air hasil filter aman diminum.

- Sensor kekeruhan belum dikalibrasi, sehingga hanya tegangannya yang ditampilkan.
- Data di dashboard bisa berasal dari program simulasi.
- Sensor tidak mendeteksi bakteri maupun logam.
`;

export default function ProjectPage() {
  return (
    <article className="prose">
      <h1>Filter air dan monitoring kualitas air</h1>
      <p>
        Filter air adalah proyek kelompok KKN 068, dengan novionics di bagian teknik. Monitoring IoT dikerjakan novionics.{" "}
        <Link href="/dokumentasi">Baca dokumentasi air</Link>.
      </p>
      <Markdown>{story}</Markdown>
    </article>
  );
}
