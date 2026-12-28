/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Let browsers keep images instead of asking for them again on every visit
  async headers() {
    return [
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // The old Noha and Manqabat pages now live under /recitation
  async redirects() {
    return ["noha", "manqabat"].map((type) => ({
      source: `/${type}/:slug*`,
      destination: `/recitation/${type}`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
