import type { Metadata } from "next";
import { ArrowUpRight, Globe, Mail, MessageCircle } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import ContactForm from "@/components/karbala/ContactForm";
import { DEVELOPER } from "@/lib/developer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask a question, send a correction, or reach Burhan Ali, the developer of NAINAVA.",
};

const WAYS = [
  { label: "WhatsApp", value: DEVELOPER.phone, href: `https://wa.me/${DEVELOPER.whatsapp}`, icon: <MessageCircle className="w-5 h-5" /> },
  { label: "Email", value: DEVELOPER.email, href: `mailto:${DEVELOPER.email}`, icon: <Mail className="w-5 h-5" /> },
  { label: "Website", value: "itx-ali.netlify.app", href: DEVELOPER.website, icon: <Globe className="w-5 h-5" /> },
  { label: "Instagram", value: "@burhan_ali313", href: DEVELOPER.instagram, icon: <ArrowUpRight className="w-5 h-5" /> },
  { label: "LinkedIn", value: "in/burhanali", href: DEVELOPER.linkedin, icon: <ArrowUpRight className="w-5 h-5" /> },
  { label: "GitHub", value: "Burhanali2211", href: DEVELOPER.github, icon: <ArrowUpRight className="w-5 h-5" /> },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      {/* Dark band so the transparent navigation stays readable in light mode */}
      <div className="h-24 bg-[#0A0807]" />

      <section className="max-w-5xl mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--crimson)]">Contact</span>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold">Ask me anything</h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-[var(--muted)] leading-relaxed">
          A question, a correction in a recitation, or a kalam you would like to see here: write to me. I am Burhan Ali,
          the developer of NAINAVA.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr] items-start">
          <ContactForm />
          <ul className="space-y-3">
            {WAYS.map((w) => (
              <li key={w.label}>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="n-card flex items-center gap-4 p-4">
                  <span className="shrink-0 w-10 h-10 rounded-full inline-flex items-center justify-center border border-[var(--card-border)] text-[var(--gold)]">
                    {w.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">{w.label}</span>
                    <span className="block text-sm font-semibold break-all">{w.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
