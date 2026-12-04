import React from "react";
import { MANQABAT_COLLECTION, getManqabatBySlug } from "@/lib/manqabat-data";
import ManqabatReader from "@/components/karbala/ManqabatReader";

export function generateStaticParams() {
  return MANQABAT_COLLECTION.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = getManqabatBySlug(params.slug);
  return {
    title: `${item.title} (${item.year}) — Manqabat Lyrics & Image · NAINAVA`,
    description: item.about,
  };
}

export default function SingleManqabatPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = getManqabatBySlug(params.slug);
  return <ManqabatReader item={item} />;
}
