import ScrollClickGuard from "@/components/karbala/ScrollClickGuard";
import BackToParent from "@/components/karbala/BackToParent";
import ImageRetry from "@/components/karbala/ImageRetry";
import NavigationFeedback from "@/components/karbala/NavigationFeedback";
import InstallApp from "@/components/karbala/InstallApp";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SEO_KEYWORDS_20 } from "@/lib/editorial-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nainava.org";

// What people see when a link to the site is shared
const SHARE_TITLE = "NAINAVA — Where Hussain Stood, Hearts Still Gather";
const SHARE_TEXT =
  "Thirsty, outnumbered, yet he never bowed. Walk the road of Karbala with Hazrat Imam Hussain (ع), and read the noha and manqabat that keep his love alive.";

// Colour of the phone's status bar
export const viewport: Viewport = {
  themeColor: "#F5EFE6",
};

export const metadata: Metadata = {
  appleWebApp: { capable: true, title: "NAINAVA", statusBarStyle: "default" },
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NAINAVA — Where Hussain Stood, Hearts Still Gather",
    template: "%s | NAINAVA",
  },
  description:
    SHARE_TEXT,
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
    title: SHARE_TITLE,
    description:
      SHARE_TEXT,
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
    title: SHARE_TITLE,
    description:
      SHARE_TEXT,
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
        {/* Only the four honorific signs, which the Arabic font does not have */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic&text=%EF%B5%87%EF%B5%88%EF%B5%8C%EF%B5%8D&display=swap" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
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
        {/* After ScrollClickGuard, so a press it refuses shows nothing */}
        <NavigationFeedback />
        {children}
        <InstallApp />
      </body>
    </html>
  );
}
