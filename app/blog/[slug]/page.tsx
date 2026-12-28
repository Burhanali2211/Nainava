import { plain } from "@/lib/honorific";
import React from "react";
import type { Metadata } from "next";
import { BLOG_ARTICLES, getBlogBySlug } from "@/lib/editorial-data";
import BlogReader from "@/components/karbala/BlogReader";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nainava.org";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const article = getBlogBySlug((await params).slug);
  const url = `${SITE_URL}/blog/${article.slug}`;

  return {
    title: plain(article.title),
    description: plain(article.excerpt),
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: plain(article.title),
      description: plain(article.excerpt),
      publishedTime: article.isoDate,
      authors: [article.author],
      images: [
        {
          url: article.image,
          width: 1600,
          height: 900,
          alt: plain(article.title),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: plain(article.title),
      description: plain(article.excerpt),
      images: [article.image],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const article = getBlogBySlug((await params).slug);
  const url = `${SITE_URL}/blog/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "NAINAVA",
      url: SITE_URL,
    },
    mainEntityOfPage: url,
    keywords: article.keywords.join(", "),
  };

  const faqSchema =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "NAINAVA", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Journal",
        item: `${SITE_URL}/blog`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogReader article={article} />
    </>
  );
}
