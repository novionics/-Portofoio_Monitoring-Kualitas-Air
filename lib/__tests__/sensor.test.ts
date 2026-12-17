import { expect, test } from "vitest";
import { formatValue, getSupabaseConfig, isStale, phStatus, tdsStatus } from "@/lib/sensor";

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
