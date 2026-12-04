import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAINAVA — Chronicles of Karbala",
  description:
    "A cinematic historical archive and documentary experience chronicling Nainava, the plains of Karbala, and the timeless legacy of Ashura.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--canvas)] text-[var(--ink)] min-h-screen antialiased selection:bg-[var(--crimson)] selection:text-white font-sans transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
