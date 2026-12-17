import Link from "next/link";

const sections = [
  { href: "/proyek", title: "Cerita proyek", text: "Masalah air di Teganing 3, rancangan filter, biaya, alat, dan keterbatasannya." },
  { href: "/dokumentasi", title: "Dokumentasi air", text: "Parameter kualitas, jenis masalah air, dan cara menanganinya." },
  { href: "/monitoring", title: "Monitoring", text: "Pembacaan pH, TDS, dan kekeruhan dari ESP32." },
];

export default function Home() {
  return (
    <>
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-4xl font-bold lg:text-[2.75rem]">Menyaring dan memantau air, dari dusun sampai dashboard</h1>
          <p className="mt-5 max-w-xl">
            Filter air sederhana karya kelompok KKN 068 untuk warga Teganing 3, dan proyek terpisah berupa alat
            monitoring kualitas air berbasis ESP32.
          </p>
          <p className="mt-3 max-w-xl">Website dan alat IoT oleh novionics, yang juga mengerjakan bagian teknik filter.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimize */}
        <img src="/diagram-filter.svg" alt="Skema dua pilihan badan filter air" width={640} height={420} className="h-auto w-full border border-mist" />
      </div>

      <ul className="mt-14 divide-y divide-mist border-y border-mist">
        {sections.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="grid gap-1 py-5 hover:bg-mist/40 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <span className="font-display text-xl font-semibold text-deep">{s.title}</span>
              <span>{s.text}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-bold">Teknologi</h2>
      <p className="mt-2">ESP32, sensor pH, TDS, dan turbidity, Supabase, Next.js, Autodesk Inventor.</p>
    </>
  );
}
