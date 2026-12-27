/** @type {import('next').NextConfig} */
const secure = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store" },
];

const preview = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store" },
];

const nextConfig = {
  async headers() {
    return [
      { source: "/admin/:path*", headers: secure },
      { source: "/admin", headers: secure },
      { source: "/api/admin/:path*", headers: secure },
      { source: "/pregled-kampanje", headers: preview },
    ];
  },
};
export default nextConfig;
