import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/app/components/markdown";
import { getArticle, getArticles } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/dokumentasi/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return { title: article?.title, description: article?.summary };
}

export default async function ArticlePage({ params }: PageProps<"/dokumentasi/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <article className="prose">
      <p><Link href="/dokumentasi">Semua artikel</Link></p>
      <h1>{article.title}</h1>
      <Markdown>{article.body}</Markdown>
    </article>
  );
}
