import type { NextConfig } from "next";

/**
 * Landing page NATA 2027 dan panduan pelanggan adalah halaman statis di public/.
 * Sumbernya dibuat dari workspace NATA_2027 (tools/site), jadi jangan edit public/index.html langsung.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Izinkan buka dev server dari HP di jaringan lokal (hanya berlaku saat `npm run dev`).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/panduan", destination: "/panduan/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/panduan/index.html", destination: "/panduan", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/assets/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/assets/:file", headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
