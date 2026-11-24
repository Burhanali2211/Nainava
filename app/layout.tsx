import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nainava | Software & Hardware Engineering Studio",
  description: "Custom software, web applications, IoT systems, 3D printing, and digital products engineered in Srinagar, Kashmir.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 min-h-screen antialiased selection:bg-slate-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
