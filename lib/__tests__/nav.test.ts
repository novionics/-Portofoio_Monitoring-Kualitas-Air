import { expect, test } from "vitest";
import { navItems } from "@/lib/nav";

test("navigation exposes the four sections", () => {
  expect(navItems.map((i) => i.href)).toEqual(["/", "/proyek", "/dokumentasi", "/monitoring"]);
});
