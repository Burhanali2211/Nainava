import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nainava | Physical & Digital Engineering Lab",
  description: "Custom software, Arduino/ESP32/Raspberry Pi hardware, 3D printing, laser cutting, and electronics store based in Kashmir, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-brand-dark text-slate-100 min-h-screen antialiased selection:bg-brand-accent selection:text-black">
        {children}
      </body>
    </html>
  );
}
