/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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
