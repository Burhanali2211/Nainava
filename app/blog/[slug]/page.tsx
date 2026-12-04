import React from "react";
import { BLOG_ARTICLES, getBlogBySlug } from "@/lib/editorial-data";
import BlogReader from "@/components/karbala/BlogReader";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getBlogBySlug(params.slug);
  return {
    title: `${article.title} — NAINAVA Journal`,
    description: article.excerpt,
  };
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const article = getBlogBySlug(params.slug);
  return <BlogReader article={article} />;
}
