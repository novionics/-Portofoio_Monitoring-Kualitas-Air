import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

export interface Article {
  slug: string;
  title: string;
  summary: string;
  order: number;
  body: string;
}

const CONTENT_DIR = join(process.cwd(), "content");

export function getArticles(): Article[] {
  return readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(readFileSync(join(CONTENT_DIR, file), "utf8"));
      return {
        slug: file.slice(0, -3),
        title: String(data.title ?? ""),
        summary: String(data.summary ?? ""),
        order: Number(data.order ?? 0),
        body: content.trim(),
      };
    })
    .sort((a, b) => a.order - b.order);
}

// Looks up the listed articles only, so a slug can never reach outside content/
export function getArticle(slug: string): Article | undefined {
  return getArticles().find((article) => article.slug === slug);
}
