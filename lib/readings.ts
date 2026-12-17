import type { ReadingRow, SupabaseConfig } from "./sensor";

export async function fetchReadings(config: SupabaseConfig, signal?: AbortSignal): Promise<ReadingRow[]> {
  const url = `${config.url}/rest/v1/water_quality?select=ph,tds,turbidity,created_at&order=created_at.desc&limit=50`;
  const response = await fetch(url, {
    signal,
    cache: "no-store",
    headers: { apikey: config.anonKey, Authorization: `Bearer ${config.anonKey}` },
  });
  if (!response.ok) throw new Error(`Supabase request failed: ${response.status}`);
  return (await response.json()) as ReadingRow[];
}
