import ScrollClickGuard from "@/components/karbala/ScrollClickGuard";
import BackToParent from "@/components/karbala/BackToParent";
import ImageRetry from "@/components/karbala/ImageRetry";
import type { Metadata } from "next";
import "./globals.css";
import { SEO_KEYWORDS_20 } from "@/lib/editorial-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nainava.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NAINAVA — Authentic History of Karbala, Ahlulbayt, Noha & Manqabat",
    template: "%s | NAINAVA",
  },
  description:
    "NAINAVA is your clear, authentic guide to the history of Nainava and Karbala, the Ahlulbayt (AS), 10 Muharram Ashura, verified Hadith references, Noha, and Manqabat in easy English.",
  keywords: SEO_KEYWORDS_20,
  authors: [{ name: "Burhan Ali", url: "https://itx-ali.netlify.app" }],
  creator: "Burhan Ali",
  publisher: "Burhan Ali",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "NAINAVA",
    title: "NAINAVA — Authentic History of Karbala & Ahlulbayt",
    description:
      "Explore the real history of Nainava, Karbala, the Twelve Imams of Ahlulbayt, and classic Urdu & Arabic elegies in clear, simple English.",
    images: [
      {
        url: "/images/karbala/hero-nainava.jpg",
        width: 1600,
        height: 900,
        alt: "NAINAVA — Plains of Karbala at Dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAINAVA — Authentic History of Karbala & Ahlulbayt",
    description:
      "Verified history of Nainava, Karbala, Ashura, and the Ahlulbayt written in easy English.",
    images: ["/images/karbala/hero-nainava.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NAINAVA",
    alternateName: "نينوى",
    url: SITE_URL,
    description:
      "Authentic history of Nainava, Karbala, and the Ahlulbayt written in easy English with verified Islamic sources.",
    creator: {
      "@type": "Person",
      name: "Burhan Ali",
      url: "https://itx-ali.netlify.app",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("nainava-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;500;600;700&family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="bg-[var(--canvas)] text-[var(--ink)] min-h-screen antialiased selection:bg-[var(--crimson)] selection:text-white font-sans transition-colors duration-300">
        <ScrollClickGuard />
        <BackToParent />
        <ImageRetry />
        {children}
      </body>
    </html>
  );
}
