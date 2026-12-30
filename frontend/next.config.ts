import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  // Required for the production Docker image (copies .next/standalone)
  output: "standalone",
  // Default Next bot list is enough. Legal pages use sync `metadata` (in <head>).
  // Custom htmlLimitedBots that includes Chrome-Lighthouse delays PSI TTFB/LCP.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Include ~130px / ~260px for mobile hero LCP pills.
    imageSizes: [64, 96, 128, 130, 256, 260, 384],
    qualities: [45, 50, 55, 60, 65, 70, 75],
    remotePatterns: [
      { protocol: "https", hostname: "pub-a6675db0619c4dcfa4dbe2528e4f1daa.r2.dev" },
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "gsap"],
  },
  async redirects() {
    const hop = (source: string, destination: string) => [
      { source, destination, permanent: true },
    ];

    return [
      ...hop("/previous-projects/health-hygiene", "/health"),
      ...hop("/rural-education/leadership-human-values", "/education"),
      ...hop("/organic-farming/organic-pesticides-how-to-make-them", "/farmers"),
      ...hop("/Initiative/rural-education", "/education"),
      ...hop("/Initiative/previous-projects", "/"),
      ...hop("/rural-education/mullur-school-mysuru", "/education"),
      ...hop("/privacy", "/privacy-policy"),
      ...hop("/organic-farming/indian-organic-manure-vermicompost", "/farmers"),
      ...hop("/model-village/increase-the-green-cover", "/increase-the-green-cover"),
      ...hop("/women-empowerment/microfinance-initiatives", "/micro-finance-initiative"),
      ...hop("/terms-condition", "/terms-and-conditions"),
      ...hop(
        "/organic-farming/indian-organic-manure-a-sustainable-and-eco-friendly-option-for-crop-production",
        "/farmers",
      ),
      ...hop("/women-empowerment/vocational-trainings", "/skills-and-employment"),
      ...hop("/blog/products", "/blog"),
      ...hop("/Initiative/women-empowerment", "/women-empowerment"),
      ...hop("/about-us", "/about"),
      ...hop("/organic-farming/goshala", "/farmers"),
      ...hop("/organic-farming/organic-vegetable-cultivation", "/farmers"),
      ...hop("/previous-projects/women-empowerment", "/women-empowerment"),
      ...hop("/rural-education/adarsha-academy-krs", "/adarsha-academy"),
      ...hop("/programs-and-initiatives", "/programmes"),
      ...hop("/organic-farming/organic-pesticides-what-they-are-and-why-to-use-them", "/farmers"),
      ...hop("/rural-education/youth-empowerment", "/youth"),
      ...hop("/rural-education/leadership-human-values/feed", "/education"),
      ...hop("/Initiative/previous-projects/feed", "/"),
      ...hop("/blog-posts", "/blog"),
      ...hop("/home", "/"),
      ...hop("/model-village/increase-the-green-cover/feed", "/increase-the-green-cover"),
      ...hop("/Initiative/organic-farming", "/farmers"),
      ...hop("/donor-refund-policy", "/donate"),
      {
        source: "/wp-content/uploads/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-content/plugins/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-includes/js/wp-emoji-release.min.js",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    if (!isProd) return [];
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/Fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
