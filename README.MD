# IoT Monitoring Kualitas Air (ESP32)

Proyek ini bertujuan untuk memonitor kualitas air secara real-time menggunakan sensor pH, turbidity, dan TDS yang terhubung ke mikrokontroler ESP32, serta mengirimkan data ke platform IoT.

## Website

Website portofolio dan dokumentasi air (Next.js).

```bash
npm install
cp .env.example .env.local   # isi URL dan anon key Supabase
npm run dev
npm test
```

- Tanpa dua environment variable tersebut, halaman Monitoring menampilkan "Monitoring belum dikonfigurasi".
- Skema tabel ada di `supabase/water_quality.sql`. Perhatian: file itu diawali `DROP TABLE`.
- Di Vercel: kosongkan **Root Directory** (sebelumnya `WEBSITE`), pilih preset Next.js, lalu tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Langkah-langkah Instalasi dan Penggunaan

### 1. Instalasi Arduino IDE
- Unduh dan instal Arduino IDE dari [https://www.arduino.cc/en/software](https://www.arduino.cc/en/software).
- Jalankan Arduino IDE setelah instalasi selesai.

### 2. Menambahkan Board ESP32 ke Arduino IDE
- Buka menu **File > Preferences**.
- Pada kolom **Additional Boards Manager URLs**, tambahkan:
  ```
  https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
  ```
- Klik **OK**.
- Buka menu **Tools > Board > Boards Manager**.
- Cari "ESP32" lalu klik **Install** pada "esp32 by Espressif Systems".

### 3. Pilih Board ESP32
- Buka menu **Tools > Board** dan pilih board ESP32 yang sesuai (misal: "ESP32 Dev Module").

### 4. Hubungkan ESP32 ke Komputer
- Gunakan kabel USB untuk menghubungkan ESP32 ke komputer.
- Pilih port yang sesuai di **Tools > Port**.

### 5. Persiapan Hardware
- Hubungkan sensor pH ke GPIO 34, TDS ke GPIO 35, dan Turbidity ke GPIO 32 (atau sesuaikan dengan kebutuhan).
- Pastikan semua sensor terhubung ke pin ADC ESP32.

### 6. Upload Program
- Buka kode program gabungan pada folder `PROGRAM_ESP32`.
- Klik tombol **Upload** di Arduino IDE untuk mengunggah program ke ESP32.

### 7. Monitoring Data
- Buka **Serial Monitor** di Arduino IDE (baudrate 115200).
- Amati data pH, turbidity, dan TDS yang terbaca.

### 8. Integrasi IoT (Opsional)
- Modifikasi kode untuk mengirim data ke platform IoT seperti ThingSpeak, Blynk, atau MQTT sesuai kebutuhan.

## Sensor yang Digunakan
- **Sensor pH**: Mengukur tingkat keasaman air.
- **Sensor Turbidity**: Mengukur tingkat kekeruhan air.
- **Sensor TDS**: Mengukur total padatan terlarut dalam air.

## Contoh Pin ESP32
- pH Sensor: GPIO 34 (ADC1_CH6)
- TDS Sensor: GPIO 35 (ADC1_CH7)
- Turbidity Sensor: GPIO 32 (ADC1_CH4)

> **Catatan:** Pastikan sensor terhubung ke pin ADC yang sesuai pada ESP32.

## Langkah Umum Pembuatan
1. **Persiapan Hardware**
   - Siapkan ESP32.
   - Hubungkan sensor pH, turbidity, dan TDS ke pin ADC ESP32 sesuai kebutuhan.
2. **Instalasi Library**
   - Tidak memerlukan library khusus, cukup gunakan fungsi `analogRead()` pada Arduino IDE.
3. **Pemrograman**
   - Tulis kode untuk membaca data dari ketiga sensor secara bersamaan dan kirimkan ke platform IoT (misal: ThingSpeak, Blynk, MQTT, dsb).
   - Contoh kode gabungan tersedia pada folder `PROGRAM_ESP32`.
4. **Pengujian**
   - Uji sensor dengan sampel air berbeda dan pastikan data terbaca dengan benar di Serial Monitor.
5. **Integrasi IoT**
   - Kirim data ke cloud untuk monitoring jarak jauh sesuai kebutuhan aplikasi Anda.

## Contoh Output Serial
```
pH: 7.12 | Turbidity Voltage: 2.45 V | TDS: 350 ppm
```

## Topologi Wiring

Berikut adalah ilustrasi sederhana topologi wiring antara ESP32 dan sensor-sensor air:

```
+-------------------+         +-------------------+
|                   |         |                   |
|     Sensor pH     |---------|    ESP32 Board    |
|   (VCC, GND, S)   |         |                   |
+-------------------+         |   3V3/5V   (VCC)  |
                              |   GND      (GND)  |
+-------------------+         |   GPIO 34  (pH S) |
|                   |         |   GPIO 35  (TDS S)|
|   Sensor TDS      |---------|   GPIO 32  (Turb) |
|   (VCC, GND, S)   |         +-------------------+
+-------------------+
                              Legend:
+-------------------+         S = pin sinyal sensor
|                   |
| Sensor Turbidity  |
|   (VCC, GND, S)   |
+-------------------+
```

### Tabel Wiring

| Sensor         | Pin Sinyal ke ESP32 | VCC      | GND      |
|----------------|---------------------|----------|----------|
| pH             | GPIO 34 (ADC1_CH6)  | 3.3V/5V* | GND      |
| TDS            | GPIO 35 (ADC1_CH7)  | 3.3V/5V* | GND      |
| Turbidity      | GPIO 32 (ADC1_CH4)  | 3.3V/5V* | GND      |

> *Catatan:*
> - Beberapa sensor dapat menggunakan 3.3V atau 5V, cek datasheet sensor Anda.
> - Pastikan pin sinyal sensor dihubungkan ke pin ADC (analog input) pada ESP32.

## Filter Air Sederhana

Selain monitoring, repo ini memuat rancangan filter air sederhana yang dibuat sebagai program kerja KKN kelompok 068 di Teganing 3 (sosialisasi teknologi tepat guna). Alat ini meniru prinsip filter air FRP dengan biaya yang jauh lebih murah.

> **Penting:** Rancangan ini belum diuji laboratorium, serta efek samping dan dampak jangka panjangnya belum diketahui. Jangan anggap air hasil saringan aman diminum tanpa pengujian.

### Masalah Air yang Dibahas
- Air yang mengandung logam (besi, mangan, tembaga, dan lainnya).
- Air keruh dan kotor.
- Air berbau dan berwarna.
- Air berkapur (sadah).

### Bahan dan Fungsi

| Bahan | Fungsi | Kisaran Harga |
|-------|--------|---------------|
| Pasir silika (16/30 mesh) | Menyaring lumpur, kotoran, dan partikel besar | Rp 7.000/kg |
| Batu zeolit | Mengurangi mineral dan kapur | Rp 17.600/kg |
| Karbon aktif | Menghilangkan bau, warna, dan rasa | Rp 8.000/kg |
| Resin softener | Menghilangkan ion kalsium dan magnesium | Rp 20.000/kg |
| Dakron/busa | Menyekat antar bahan dan menyaring kotoran | Rp 2.000/pcs |
| Housing filter | Wadah media filter | Rp 51.000/pcs |
| Pipa 3" | Alternatif housing filter | Rp 3.300/cm |
| Sambungan pipa (vlook sock) 3" ke ¾" | Penghubung housing alternatif | Rp 16.500/pcs |
| Pipa ¾" | Mengalirkan air dari sumber ke filter | Rp 10.000/m |
| Drat ¾" | Menyambung pipa ke housing | Rp 4.000/pcs |

Harga hanya perkiraan dan dapat berbeda di setiap toko.

### Berkas
- [Materi filter air](FILTER%20AIR/Dokumen/1.%20MATERI%202%20FILTER%20AIR.docx)
- [Alat dan bahan](FILTER%20AIR/Dokumen/2.%20ALAT%20DAN%20BAHAN%20FILTER%20AIR.docx)
- [Skema filter air (PDF)](FILTER%20AIR/Dokumen/3.%20Filter%20Air.pdf)
- [Rangkaian acara sosialisasi](FILTER%20AIR/Dokumen/4.%205RANGKAIAN%20ACARA.docx)
- [Materi teknologi tepat guna](FILTER%20AIR/Dokumen/MATERI%20TEKNOLOGI%20TEPAT%20GUNA.docx)
- [Model 3D dan gambar teknik](FILTER%20AIR/CAD/) (Autodesk Inventor; assembly utama `Filter Air.iam`)

## Referensi

### Sensor pH
- [Grove PH Sensor Kit](https://wiki.seeedstudio.com/Grove-PH-Sensor-kit/)
- [PH Sensor E-201-C Datasheet](https://www.e-gizmo.net/oc/kits%20documents/PH%20Sensor%20E-201-C/PH%20Sensor%20E-201-C.pdf)
- [Forum Arduino: Koneksi PH Sensor ke ESP32](https://forum.arduino.cc/t/trying-to-connect-ph-sensor-to-esp32/1108237)

### Sensor Turbidity
- [DFRobot Turbidity Sensor](https://wiki.dfrobot.com/Turbidity_sensor_SKU__SEN0189)

### Sensor TDS
- [Arduino TDS Water Quality Sensor](https://randomnerdtutorials.com/arduino-tds-water-quality-sensor/)
