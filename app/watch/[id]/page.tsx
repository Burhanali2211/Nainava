import { plain } from "@/lib/honorific";
import React from "react";
import { ALL_CHRONICLES, getChronicleById } from "@/lib/karbala-data";
import WatchScreen from "@/components/karbala/WatchScreen";

export function generateStaticParams() {
  return ALL_CHRONICLES.map((item) => ({ id: item.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const item = getChronicleById((await params).id);
  return {
    title: plain(item.title),
    description: plain(item.synopsis),
  };
}

export default async function WatchPage({ params }: Props) {
  const item = getChronicleById((await params).id);
  return <WatchScreen item={item} />;
}
