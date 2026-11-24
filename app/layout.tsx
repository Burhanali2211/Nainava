import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nainava — Physical & Digital Engineering Studio",
  description: "Bespoke digital platforms, retail systems, IoT hardware, and 3D prototyping engineered in Srinagar, Kashmir.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAFAF9] text-[#1C1917] min-h-screen antialiased selection:bg-[#1C1917] selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
