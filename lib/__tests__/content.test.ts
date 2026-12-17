import { expect, test } from "vitest";
import { getArticle, getArticles } from "@/lib/content";

test("articles are sorted by order and complete", () => {
  const list = getArticles();
  expect(list.map((a) => a.order)).toEqual([...list.map((a) => a.order)].sort((a, b) => a - b));
  for (const a of list) expect(a.title && a.summary && a.body).toBeTruthy();
});

test("unknown or path-like slug returns undefined", () => {
  expect(getArticle("tidak-ada")).toBeUndefined();
  expect(getArticle("../package")).toBeUndefined();
});
