/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Let browsers keep images instead of asking for them again on every visit
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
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
