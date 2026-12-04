import React from "react";
import { NOHA_COLLECTION, getNohaBySlug } from "@/lib/editorial-data";
import NohaReader from "@/components/karbala/NohaReader";

export function generateStaticParams() {
  return NOHA_COLLECTION.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const noha = getNohaBySlug(params.slug);
  return {
    title: `${noha.title} — Noha & Marsiya · NAINAVA`,
    description: noha.refrainTranslation,
  };
}

export default function SingleNohaPage({ params }: { params: { slug: string } }) {
  const noha = getNohaBySlug(params.slug);
  return <NohaReader noha={noha} />;
}
