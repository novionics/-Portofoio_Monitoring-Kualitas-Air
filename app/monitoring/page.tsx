import type { Metadata } from "next";
import { getSupabaseConfig } from "@/lib/sensor";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Monitoring" };

export default function MonitoringPage() {
  const config = getSupabaseConfig(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  return (
    <>
      <h1 className="text-4xl font-bold">Monitoring kualitas air</h1>
      <p className="mt-3">Data bisa berasal dari program simulasi. Angka di halaman ini bukan penilaian layak minum.</p>
      {config ? <Dashboard config={config} /> : <p className="mt-8 font-semibold">Monitoring belum dikonfigurasi</p>}
    </>
  );
}
