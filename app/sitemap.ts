import type { MetadataRoute } from "next";
import { PRAYERS } from "@/lib/prayers-data";
import { BLOG_ARTICLES } from "@/lib/editorial-data";
import { ALL_CHRONICLES } from "@/lib/karbala-data";
import { PERSONALITIES, RECITATIONS } from "@/lib/recitations-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nainava.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/blog`, changeFrequency: "daily", priority: 0.95 },
    { url: `${SITE_URL}/muharram`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/al-furat`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/chronicles`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/voices`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/reciter/mir-gulshan`, changeFrequency: "weekly", priority: 0.8 },
    ...["duas", "ziyarat", "library", ...PRAYERS.map((p) => `${p.kind}/${p.slug}`)].map((route) => ({
      url: `${SITE_URL}/${route}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.isoDate,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const watchRoutes: MetadataRoute.Sitemap = ALL_CHRONICLES.map((c) => ({
    url: `${SITE_URL}/watch/${c.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const recitationPaths = new Set<string>(["/recitation"]);
  RECITATIONS.forEach((r) => {
    const person = PERSONALITIES.find((p) => p.code === r.person)!.slug;
    recitationPaths.add(`/recitation/${r.type}`);
    recitationPaths.add(`/recitation/${r.type}/${person}`);
    recitationPaths.add(`/recitation/${r.type}/${person}/${r.id}`);
    recitationPaths.add(`/recitation/${r.type}/${person}/about`);
  });
  const recitationRoutes: MetadataRoute.Sitemap = Array.from(recitationPaths, (path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...recitationRoutes,
    ...staticRoutes,
    ...blogRoutes,
    ...watchRoutes,
  ];
}
