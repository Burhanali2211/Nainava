"use client";

import { plain } from "@/lib/honorific";
import { useEffect, useRef, useState } from "react";
import { Check, Link2, MessageCircle, MoreHorizontal, Send, Share2 } from "lucide-react";

/** Share a recitation: WhatsApp and the other common apps, or the phone's own share sheet. */
export default function ShareButton({ path, name, urdu, image }: { path: string; name: string; urdu: string; image: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  const [native, setNative] = useState(false);

  useEffect(() => {
    setUrl(window.location.origin + path);
    setNative(typeof navigator.share === "function");
    setOpen(false);
    setCopied(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !box.current!.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const text = plain(`${name}\n${urdu}`);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const apps = [
    { label: "WhatsApp", color: "#1faa53", icon: <MessageCircle className="w-5 h-5" />, href: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}` },
    { label: "Telegram", color: "#229ed9", icon: <Send className="w-5 h-5" />, href: `https://t.me/share/url?url=${u}&text=${t}` },
    { label: "Facebook", color: "#1877f2", icon: <span className="text-xl font-bold leading-none">f</span>, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", color: "#111111", icon: <span className="text-lg leading-none">𝕏</span>, href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const item = "flex flex-col items-center gap-1.5 text-[11px] text-[var(--muted)] hover:text-[var(--ink)]";
  const circle = "w-11 h-11 rounded-full inline-flex items-center justify-center";

  return (
    <div ref={box} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[var(--crimson)] text-white text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-90"
      >
        <Share2 className="w-4 h-4" /> Share
      </button>

      {open && (
        <div role="group" aria-label="Share this recitation" className="absolute right-0 top-12 z-30 w-72 max-w-[calc(100vw-2.5rem)] n-card !bg-[var(--card)] p-4 shadow-2xl">
          <div className="overflow-hidden rounded-lg border border-[var(--card-border)]">
            <img src={image} alt="" width={1200} height={630} className="n-wait-img w-full h-auto" />
            <div className="p-3">
              <p dir="rtl" className="font-urdu text-lg leading-[2] text-[var(--gold)] text-right truncate">{urdu}</p>
              <p className="text-sm font-semibold leading-snug">{name}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-y-3">
            {apps.map((a) => (
              <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}>
                <span className={`${circle} text-white`} style={{ background: a.color }}>{a.icon}</span>
                {a.label}
              </a>
            ))}
            <button type="button" onClick={copy} className={item}>
              <span className={`${circle} border border-[var(--card-border)]`}>
                {copied ? <Check className="w-5 h-5" /> : <Link2 className="w-5 h-5" />}
              </span>
              <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </button>
            {native && (
              <button type="button" onClick={() => navigator.share({ title: name, text, url }).catch(() => {})} className={item}>
                <span className={`${circle} border border-[var(--card-border)]`}>
                  <MoreHorizontal className="w-5 h-5" />
                </span>
                More apps
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
