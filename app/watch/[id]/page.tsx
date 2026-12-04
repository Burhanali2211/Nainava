import React from "react";
import { ALL_CHRONICLES, getChronicleById } from "@/lib/karbala-data";
import WatchScreen from "@/components/karbala/WatchScreen";

export function generateStaticParams() {
  return ALL_CHRONICLES.map((item) => ({ id: item.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const item = getChronicleById(params.id);
  return {
    title: `${item.title} — NAINAVA Screening Room`,
    description: item.synopsis,
  };
}

export default function WatchPage({ params }: { params: { id: string } }) {
  const item = getChronicleById(params.id);
  return <WatchScreen item={item} />;
}
