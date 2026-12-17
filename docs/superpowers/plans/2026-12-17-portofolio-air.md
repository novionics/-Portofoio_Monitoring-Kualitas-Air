# Website Portofolio Air Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah dashboard satu halaman menjadi website portofolio proyek air dengan dokumentasi dan monitoring.

**Architecture:** Aplikasi Next.js App Router di root repository. Artikel adalah file Markdown di `content/`, dirender statis. Hanya dashboard yang berjalan di browser, membaca Supabase lewat REST.

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, npm, Vitest, gray-matter, react-markdown, remark-gfm, chart.js, react-chartjs-2.

**Spec:** `docs/superpowers/specs/2026-12-17-portofolio-air-design.md`

## Global Constraints

- Bahasa Indonesia untuk semua teks di halaman. Komentar kode dalam bahasa Inggris.
- Pembuat ditampilkan sebagai **novionics**. Nama pribadi, nama warga, dan naskah acara KKN tidak boleh muncul di `app/`, `content/`, atau `public/`.
- Server Components secara default. `"use client"` hanya untuk dashboard. TypeScript tanpa `any`.
- `/proyek` dan `/dokumentasi/filter-air` memuat peringatan: "Rancangan ini belum diuji lab. Dampak jangka panjangnya belum diketahui. Jangan menganggap air hasil filter aman diminum."
- Harga ditandai "perkiraan saat KKN".
- Foto dari dokumen Word tidak dipakai.
- `.Lainnya/`, `FILTER AIR/`, `PROGRAM_ESP32/` yang sudah ada tidak diubah. Firmware, wiring, dan skema database tidak diubah.
- Kerja di branch `portofolio-next`, bukan `main`. Tidak push tanpa diminta.
- Akhiri pesan commit dengan `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Environment variable Supabase tidak ada: build tetap lolos, `/monitoring` menampilkan "Monitoring belum dikonfigurasi". (Task 5, 6)
2. Tabel kosong: "Belum ada data", bukan angka 0. (Task 6)
3. Fetch gagal setelah pernah berhasil: nilai terakhir tetap tampil, ada pesan gagal, tidak terlihat seperti data langsung. (Task 6)
4. Nilai `null` atau bukan angka dari database: tampil "-". (Task 5)
5. `created_at` kosong atau tidak valid: dianggap usang. (Task 5)

---

### Task 1: Kerangka aplikasi

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/components/site-nav.tsx`, `lib/__tests__/nav.test.ts`, `lib/nav.ts`
- Modify: `.gitignore`

**Interfaces:**
- Produces: `navItems: readonly { href: string; label: string }[]` di `lib/nav.ts`; alias import `@/*` ke root; `npm test`, `npm run build`.

- [ ] **Step 1:** `git switch -c portofolio-next`, lalu commit spec dan rencana ini (`git add docs && git commit -m "docs: add portfolio spec and plan"`).
- [ ] **Step 2:** Jalankan `create-next-app@latest` (TypeScript, Tailwind, App Router, ESLint, tanpa `src/`, npm) di folder sementara di luar repository, lalu salin hasilnya ke root. Jangan menimpa `README.MD`. Gabungkan `.gitignore` (baris `OldVersions/` tetap ada). Pasang `vitest` sebagai devDependency dan tambahkan script `"test": "vitest run"`. `vitest.config.ts` memetakan alias `@`.
- [ ] **Step 3:** Tulis test yang gagal:

```ts
test("navigation exposes the four sections", () => {
  expect(navItems.map((i) => i.href)).toEqual(["/", "/proyek", "/dokumentasi", "/monitoring"]);
});
```

- [ ] **Step 4:** `npm test` → FAIL (`lib/nav` belum ada).
- [ ] **Step 5:** Buat `lib/nav.ts` (label: Beranda, Proyek, Dokumentasi, Monitoring), `SiteNav`, dan layout dengan `lang="id"`, metadata berjudul "novionics — Proyek Air", footer "novionics".
- [ ] **Step 6:** `npm test && npm run build` → lolos.
- [ ] **Step 7:** Commit `feat: scaffold Next.js portfolio`.

### Task 2: Pemuat artikel dan halaman dokumentasi

**Files:**
- Create: `lib/content.ts`, `lib/__tests__/content.test.ts`, `content/dasar-air.md`, `app/dokumentasi/page.tsx`, `app/dokumentasi/[slug]/page.tsx`

**Interfaces:**
- Produces: `interface Article { slug: string; title: string; summary: string; order: number; body: string }`, `getArticles(): Article[]` (urut `order` naik), `getArticle(slug: string): Article | undefined`. Frontmatter: `title`, `summary`, `order`.

- [ ] **Step 1:** Tulis test yang gagal:

```ts
test("articles are sorted by order and complete", () => {
  const list = getArticles();
  expect(list.map((a) => a.order)).toEqual([...list.map((a) => a.order)].sort((a, b) => a - b));
  for (const a of list) expect(a.title && a.summary && a.body).toBeTruthy();
});
test("unknown or path-like slug returns undefined", () => {
  expect(getArticle("tidak-ada")).toBeUndefined();
  expect(getArticle("../package")).toBeUndefined();
});
```

- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Pasang `gray-matter react-markdown remark-gfm`. Implementasikan loader (baca `content/*.md`; `getArticle` mencari di hasil `getArticles`).
- [ ] **Step 4:** Buat halaman daftar dan halaman artikel dengan `generateStaticParams` dan `dynamicParams = false`. Tabel dan gambar harus bisa dibaca di layar 360px (tabel digulir mendatar).
- [ ] **Step 5:** Tulis `dasar-air.md` (siklus air, sumber air, air bersih vs air minum; rujukan Kemenkes/WHO bertautan).
- [ ] **Step 6:** `npm test && npm run build` → lolos; `/dokumentasi/dasar-air` terdaftar statis.
- [ ] **Step 7:** Commit `feat: add documentation pages`.

### Task 3: Isi artikel

**Files:**
- Create: `content/parameter-kualitas.md`, `air-mengandung-logam.md`, `air-keruh.md`, `air-berbau-berwarna.md`, `air-berkapur.md`, `filter-air.md` (semua di `content/`), `public/diagram-filter.svg`
- Modify: `lib/__tests__/content.test.ts`

**Interfaces:**
- Consumes: frontmatter dari Task 2, `order` 2–7 sesuai urutan di atas.
- Produces: `/diagram-filter.svg`, dipakai juga oleh Task 4.

- [ ] **Step 1:** Tambahkan test yang gagal:

```ts
test("all seven articles exist in order", () => {
  expect(getArticles().map((a) => a.slug)).toEqual([
    "dasar-air", "parameter-kualitas", "air-mengandung-logam", "air-keruh",
    "air-berbau-berwarna", "air-berkapur", "filter-air",
  ]);
});
test("filter article carries the safety warning", () => {
  expect(getArticle("filter-air")?.body).toContain("belum diuji lab");
});
```

- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Tulis artikel dari `FILTER AIR/Dokumen/*.docx` (teks: `unzip -p "<file>" word/document.xml`). Standar kualitas air (pH, TDS, kekeruhan) harus diambil dari Permenkes atau WHO yang berlaku, dibaca dari sumber resminya dan ditautkan; jangan dari ingatan. Koreksi klaim dokumen yang bertentangan dengan sumber resmi dan catat tiap koreksi di pesan commit.
- [ ] **Step 4:** Gambar ulang `3. Filter Air.pdf` sebagai SVG (lihat PDF-nya dulu): pipa 3 inch 20 cm, sambungan 3/4 ke 3 inch, drat 3/4 inch, housing filter, 26 cm.
- [ ] **Step 5:** `filter-air.md` memuat tabel bahan, fungsi, harga perkiraan saat KKN, diagram, cara merakit, cara merawat, dan peringatan persis seperti Global Constraints. Langkah merakit atau merawat yang tidak ada di dokumen ditandai "saran umum, belum diuji pada rancangan ini".
- [ ] **Step 6:** `npm test && npm run build` → lolos.
- [ ] **Step 7:** Commit `content: add water articles`.

### Task 4: Beranda dan studi kasus

**Files:**
- Create: `app/proyek/page.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `getArticles()`, `/diagram-filter.svg`.

- [ ] **Step 1:** Beranda: ringkasan proyek, "Dibuat oleh novionics" dengan peran teknik dan IoT, filter disebut karya kelompok KKN 068, teknologi (ESP32, sensor pH/TDS/turbidity, Supabase, Next.js, Autodesk Inventor), tautan ke tiga bagian lain.
- [ ] **Step 2:** `/proyek` dengan urutan bagian: Masalah (air bersih di Teganing 3), Rancangan filter (diagram, daftar bahan, biaya, alternatif murah dari tabung FRP 3–4 juta), Alat IoT (pin sesuai `PROGRAM_ESP32/TURBIDITY_TDS_PH`: TDS 32, turbidity 35, pH 34), Dashboard, Keterbatasan (peringatan persis, sensor kekeruhan belum dikalibrasi, data bisa simulasi). File CAD disebut dengan tautan ke folder `FILTER%20AIR/CAD` di GitHub.
- [ ] **Step 3:** `npm run build` → lolos. Jalankan `grep -rniE "muhammad|arum|bapak andy" app content public` → tidak ada hasil.
- [ ] **Step 4:** Commit `feat: add home and project pages`.

### Task 5: Logika sensor

**Files:**
- Create: `lib/sensor.ts`, `lib/__tests__/sensor.test.ts`

**Interfaces:**
- Produces:

```ts
export interface ReadingRow { ph: number | string | null; tds: number | string | null; turbidity: number | string | null; created_at: string | null }
export function toNumber(value: number | string | null): number | null
export function formatValue(value: number | string | null, digits: number): string
export function isStale(createdAt: string | null, now: number): boolean
export function phStatus(ph: number | null): string
export function tdsStatus(tds: number | null): string
export function getSupabaseConfig(url?: string, anonKey?: string): { url: string; anonKey: string } | null
```

- [ ] **Step 1:** Tulis test yang gagal:

```ts
const now = Date.parse("2026-12-17T10:00:00Z");
test("bad values become dashes", () => {
  for (const v of [null, "", "abc"]) expect(formatValue(v, 2)).toBe("-");
  expect(formatValue("7", 2)).toBe("7.00");
  expect(formatValue(0, 0)).toBe("0");
});
test("stale after more than one minute, or when unreadable", () => {
  expect(isStale("2026-12-17T09:59:00Z", now)).toBe(false);
  expect(isStale("2026-12-17T09:58:59Z", now)).toBe(true);
  expect(isStale(null, now)).toBe(true);
  expect(isStale("bukan tanggal", now)).toBe(true);
});
test("status describes ranges, not drinkability", () => {
  expect(phStatus(6.4)).toBe("Asam (di bawah 6,5)");
  expect(phStatus(6.5)).toBe("Dalam rentang 6,5–8,5");
  expect(phStatus(8.6)).toBe("Basa (di atas 8,5)");
  expect(tdsStatus(600)).toBe("Tidak melebihi 600 ppm");
  expect(tdsStatus(601)).toBe("Di atas 600 ppm");
  expect(phStatus(null)).toBe("Tidak ada data");
  expect(tdsStatus(null)).toBe("Tidak ada data");
});
test("config requires both values", () => {
  expect(getSupabaseConfig("https://x.supabase.co", undefined)).toBeNull();
  expect(getSupabaseConfig("", "k")).toBeNull();
  expect(getSupabaseConfig("https://x.supabase.co", "k")).toEqual({ url: "https://x.supabase.co", anonKey: "k" });
});
```

- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementasikan. `toNumber` menganggap string kosong sebagai `null`. Tidak ada fungsi status untuk turbidity (belum dikalibrasi).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: add sensor reading logic`.

### Task 6: Dashboard monitoring

**Files:**
- Create: `app/monitoring/page.tsx`, `app/monitoring/dashboard.tsx`, `lib/readings.ts`, `lib/__tests__/readings.test.ts`, `.env.example`
- Buat lokal tanpa commit: `.env.local`

**Interfaces:**
- Consumes: semua export Task 5.
- Produces: `fetchReadings(config: { url: string; anonKey: string }, signal?: AbortSignal): Promise<ReadingRow[]>` (urut terbaru dulu, `limit=50`, melempar error jika respons bukan 2xx).

- [ ] **Step 1:** Tulis test yang gagal dengan `fetch` di-stub (`vi.stubGlobal`):

```ts
test("requests the latest 50 rows", async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response("[]"));
  vi.stubGlobal("fetch", fetchMock);
  await expect(fetchReadings({ url: "https://x.supabase.co", anonKey: "k" })).resolves.toEqual([]);
  const url = String(fetchMock.mock.calls[0][0]);
  expect(url).toContain("/rest/v1/water_quality");
  expect(url).toContain("order=created_at.desc");
  expect(url).toContain("limit=50");
});
test("throws on failed response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
  await expect(fetchReadings({ url: "https://x.supabase.co", anonKey: "k" })).rejects.toThrow();
});
```

- [ ] **Step 2:** `npm test` → FAIL; implementasikan `fetchReadings`; `npm test` → PASS.
- [ ] **Step 3:** Pasang `chart.js react-chartjs-2`. Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`; nilai untuk `.env.local` ada di `WEBSITE/index.html`; `.env.example` berisi nama tanpa nilai. Pastikan `.env.local` ter-ignore dan `.env.example` tidak.
- [ ] **Step 4:** Dashboard: polling tiap 5000 ms (tanpa request bertumpuk, berhenti saat unmount), kartu pH/TDS/turbidity, grafik dan tabel dari 50 baris yang sama (grafik urut lama ke baru). Teks wajib:
  - config `null`: "Monitoring belum dikonfigurasi"
  - data kosong: "Belum ada data"
  - fetch gagal: "Gagal mengambil data. Menampilkan data terakhir."
  - `isStale`: "Alat tidak aktif", selalu bersama "Pembacaan terakhir: <waktu>"
  - selalu: "Data bisa berasal dari program simulasi."
  - kartu turbidity: satuan V, "Tegangan turun saat air makin keruh. Sensor belum dikalibrasi."
- [ ] **Step 5:** `npm run build` dengan dan tanpa `.env.local` → keduanya lolos.
- [ ] **Step 6:** `npm run dev`, buka `/monitoring`: cek keadaan normal/usang, tanpa env, dan offline (DevTools) setelah data tampil. Jangan menulis ke tabel `water_quality`.
- [ ] **Step 7:** Commit `feat: add monitoring dashboard`.

### Task 7: Pembersihan dan verifikasi

**Files:**
- Move: `WEBSITE/TURBIDITY_TDS_PH/TURBIDITY_TDS_PH.ino` → `PROGRAM_ESP32/TURBIDITY_TDS_PH_SUPABASE/TURBIDITY_TDS_PH_SUPABASE.ino`; `WEBSITE/Untitled.sql` → `supabase/water_quality.sql`
- Delete: `WEBSITE/index.html`, `WEBSITE/vercel.json`, `WEBSITE/README.md`
- Modify: `README.MD`

- [ ] **Step 1:** Sebelum memindahkan `.ino`, periksa apakah SSID/password di dalamnya nilai asli. Jika asli, beritahu pemilik (sudah ada di riwayat git); jangan mengubah isinya.
- [ ] **Step 2:** `git mv` dan `git rm` sesuai daftar (isi file `.sql` diawali `DROP TABLE`; jangan dijalankan).
- [ ] **Step 3:** Tambahkan di awal `README.MD` bagian "Website": `npm install`, `npm run dev`, `npm test`, dua env var, dan pengaturan Vercel (Root Directory dikosongkan, env var ditambahkan).
- [ ] **Step 4:** `npm test && npm run lint && npm run build` → lolos.
- [ ] **Step 5:** Cek semua halaman pada lebar 360px dan 1280px: tanpa scroll mendatar di halaman, navigasi bisa dipakai dengan keyboard.
- [ ] **Step 6:** Commit `chore: replace static website with Next.js app`.
