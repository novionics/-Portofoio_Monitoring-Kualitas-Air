import { afterEach, expect, test, vi } from "vitest";
import { fetchReadings } from "@/lib/readings";

const config = { url: "https://x.supabase.co", anonKey: "k" };

afterEach(() => vi.unstubAllGlobals());

test("requests the latest 50 rows", async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response("[]"));
  vi.stubGlobal("fetch", fetchMock);
  await expect(fetchReadings(config)).resolves.toEqual([]);
  const url = String(fetchMock.mock.calls[0][0]);
  expect(url).toContain("/rest/v1/water_quality");
  expect(url).toContain("order=created_at.desc");
  expect(url).toContain("limit=50");
});

test("throws on failed response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
  await expect(fetchReadings(config)).rejects.toThrow();
});
