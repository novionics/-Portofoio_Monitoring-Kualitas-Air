import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { getArticle } from "@/lib/content";
import { tdsStatus } from "@/lib/sensor";

const read = (path: string) => readFileSync(path, "utf8");
const body = (slug: string) => getArticle(slug)!.body;

test("housing filter includes the 26 cm centre tube", () => {
  expect(read("public/diagram-filter.svg")).toContain("pipa tengah ¾″");
  expect(body("filter-air")).toContain("pipa tengah ¾″ sepanjang 26 cm");
  expect(body("filter-air")).not.toContain("setinggi sekitar 26 cm");
});

test("prices do not repeat the conflicting per-cm figure", () => {
  expect(body("filter-air")).not.toContain("3.300/cm");
  expect(read("app/proyek/page.tsx")).not.toContain("Bahan termahal");
});

test("TDS status follows the drinking water limit", () => {
  expect(tdsStatus(299)).toBe("Di bawah 300 ppm");
  expect(tdsStatus(300)).toBe("300 ppm atau lebih");
});

test("discoloured or smelly water is not to be consumed", () => {
  expect(body("air-berbau-berwarna")).toContain("Jangan diminum atau dipakai memasak");
});

test("the filter is not presented as removing heavy metals", () => {
  expect(body("air-mengandung-logam")).toContain("belum terbukti menghilangkan logam berat");
});

test("monitoring is not presented as part of the KKN work", () => {
  expect(read("app/page.tsx")).toContain("proyek terpisah");
  expect(read("app/proyek/page.tsx")).toContain("proyek terpisah");
});
