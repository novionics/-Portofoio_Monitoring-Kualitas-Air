export interface ReadingRow {
  ph: number | string | null;
  tds: number | string | null;
  turbidity: number | string | null;
  created_at: string | null;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

const STALE_AFTER_MS = 60_000;

export function toNumber(value: number | string | null): number | null {
  if (value === null || (typeof value === "string" && value.trim() === "")) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function formatValue(value: number | string | null, digits: number): string {
  return toNumber(value)?.toFixed(digits) ?? "-";
}

export function isStale(createdAt: string | null, now: number): boolean {
  const time = createdAt ? Date.parse(createdAt) : NaN;
  return Number.isNaN(time) || now - time > STALE_AFTER_MS;
}

export function phStatus(ph: number | null): string {
  if (ph === null) return "Tidak ada data";
  if (ph < 6.5) return "Asam (di bawah 6,5)";
  if (ph > 8.5) return "Basa (di atas 8,5)";
  return "Dalam rentang 6,5–8,5";
}

export function tdsStatus(tds: number | null): string {
  if (tds === null) return "Tidak ada data";
  return tds > 600 ? "Di atas 600 ppm" : "Tidak melebihi 600 ppm";
}

export function getSupabaseConfig(url?: string, anonKey?: string): SupabaseConfig | null {
  return url && anonKey ? { url, anonKey } : null;
}
