"use client";

import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { DEVELOPER } from "@/lib/developer";

/** Writes the visitor's question into WhatsApp or their email app; nothing is stored on the site. */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");

  const send = (by: "whatsapp" | "email") => (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.form!.reportValidity()) return;
    const message = `Assalamu alaikum, I am ${name.trim()}.\n\n${question.trim()}`;
    if (by === "whatsapp") {
      window.open(`https://wa.me/${DEVELOPER.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent("A question from NAINAVA")}&body=${encodeURIComponent(message)}`;
    }
  };

  const field =
    "mt-2 w-full rounded-lg border border-[var(--card-border)] bg-[var(--canvas)] px-4 py-3 text-base outline-none focus:border-[var(--gold)]";
  const button = "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-90";

  return (
    <form className="n-card p-5 sm:p-7 space-y-5" onSubmit={(e) => e.preventDefault()}>
      <label className="block text-sm font-semibold">
        Your name
        <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm font-semibold">
        Your question or message
        <textarea required rows={5} value={question} onChange={(e) => setQuestion(e.target.value)} className={field} />
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="button" onClick={send("whatsapp")} className={`${button} bg-[#1faa53] text-white`}>
          <MessageCircle className="w-4 h-4" /> Send on WhatsApp
        </button>
        <button type="button" onClick={send("email")} className={`${button} bg-[var(--crimson)] text-white`}>
          <Mail className="w-4 h-4" /> Send by email
        </button>
      </div>
    </form>
  );
}
