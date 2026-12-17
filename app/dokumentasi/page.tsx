import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = { title: "Dokumentasi" };

export default function DocsIndex() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Dokumentasi air</h1>
      <p className="mt-3">Dari dasar tentang air sampai cara merakit filter sederhana.</p>
      <ul className="mt-8 divide-y divide-mist border-y border-mist">
        {getArticles().map((article) => (
          <li key={article.slug}>
            <Link href={`/dokumentasi/${article.slug}`} className="block py-4 hover:bg-mist/40">
              <span className="font-display text-xl font-semibold text-deep">{article.title}</span>
              <span className="block">{article.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
