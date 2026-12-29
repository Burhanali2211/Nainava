import type { MetadataRoute } from "next";

// Lets phones install the site as an app
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "NAINAVA — Karbala",
    short_name: "NAINAVA",
    description: "Walk the road of Karbala, and read the noha, manqabat, duas and ziyarat.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F5EFE6",
    theme_color: "#F5EFE6",
    lang: "en",
    categories: ["books", "education", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Noha", url: "/recitation/noha" },
      { name: "Manqabat", url: "/recitation/manqabat" },
      { name: "Duas", url: "/duas" },
      { name: "Ziyarat", url: "/ziyarat" },
    ],
  };
}
