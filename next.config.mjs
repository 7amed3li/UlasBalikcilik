import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // Three root layouts ((tr), [lang], admin) leave unmatched routes
    // without a layout; global-not-found.js renders those 404s.
    globalNotFound: true,
    optimizePackageImports: [
      "@phosphor-icons/react",
      "lucide-react",
      "react-icons",
      "react-icons/tb",
      "react-icons/fa6",
      "react-icons/pi",
    ],
  },
  // Images: pre-sized WebP variants in public/opt via a custom loader.
  // Vercel Image Optimization quota (5,000 transformations) is exhausted on
  // this team, so nothing may route through /_next/image.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.js",
    deviceSizes: [375, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // 301 Permanent Redirects for legacy WordPress / WooCommerce URLs
  async redirects() {
    return [
      { source: "/siparis", destination: "/menu", permanent: true },
      { source: "/order", destination: "/menu", permanent: true },
      { source: "/online-siparis", destination: "/menu", permanent: true },
      // Shareable reservation page lives at /reservation in every
      // language; the Turkish slug redirects to it.
      { source: "/rezervasyon", destination: "/reservation", permanent: true },
      // KVKK/privacy notice lives at /kvkk in every language.
      { source: "/privacy", destination: "/kvkk", permanent: true },
      { source: "/gizlilik", destination: "/kvkk", permanent: true },
      { source: "/kvkk-aydinlatma-metni", destination: "/kvkk", permanent: true },
      { source: "/subeler", destination: "/branches", permanent: true },
      { source: "/konum", destination: "/branches", permanent: true },
      { source: "/fiyatlar", destination: "/menu", permanent: true },
      { source: "/prices", destination: "/menu", permanent: true },
      { source: "/:lang(en|ar|ru|fa|fr|de|it|es|zh)/siparis", destination: "/:lang/menu", permanent: true },
      { source: "/:lang(en|ar|ru|fa|fr|de|it|es|zh)/order", destination: "/:lang/menu", permanent: true },
      { source: "/:lang(en|ar|ru|fa|fr|de|it|es|zh)/rezervasyon", destination: "/:lang/reservation", permanent: true },
      { source: "/:lang(en|ar|ru|fa|fr|de|it|es|zh)/privacy", destination: "/:lang/kvkk", permanent: true },
      { source: "/:lang(en|ar|ru|fa|fr|de|it|es|zh)/gizlilik", destination: "/:lang/kvkk", permanent: true },
      { source: "/tr/reservation", destination: "/reservation", permanent: true },
      { source: "/tr/rezervasyon", destination: "/reservation", permanent: true },
      { source: "/tr/kvkk", destination: "/kvkk", permanent: true },
      { source: "/tr/privacy", destination: "/kvkk", permanent: true },
      { source: "/tr/iletisim", destination: "/contact", permanent: true },
      { source: "/tr/subeler", destination: "/branches", permanent: true },
      { source: "/tr/hakkimizda", destination: "/about", permanent: true },
      // Turkish core pages live at the root; /tr duplicates redirect there.
      // Guides keep /tr/guide/* as their canonical Turkish home.
      { source: "/tr", destination: "/", permanent: true },
      { source: "/tr/menu", destination: "/menu", permanent: true },
      { source: "/tr/contact", destination: "/contact", permanent: true },
      { source: "/tr/about", destination: "/about", permanent: true },
      { source: "/tr/branches", destination: "/branches", permanent: true },
      { source: "/tr/siparis", destination: "/menu", permanent: true },
      { source: "/tr/order", destination: "/menu", permanent: true },
      { source: "/cihangir", destination: "/tr/guide/cihangir-fish-restaurant", permanent: true },
      { source: "/maslak", destination: "/tr/guide/maslak-fish-restaurant", permanent: true },
      // Domain Canonicalization: non-www to www
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ulasbalik.com',
          },
        ],
        destination: 'https://www.ulasbalik.com/:path*',
        permanent: true,
      },
      // Old WordPress WooCommerce product pages -> /menu
      {
        source: "/urun/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/urun-etiketi/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/urun-kategori/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product-category/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product-tag/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/kategori/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/category/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/shop/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/magaza/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/magaza",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/checkout",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/my-account/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/menumuz",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/menu-2",
        destination: "/menu",
        permanent: true,
      },
      // Old Turkish Pages -> New Clean Routes
      {
        source: "/hakkimizda",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/hakkimizda/:slug*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/iletisim",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/iletisim/:slug*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/bize-ulasin",
        destination: "/contact",
        permanent: true,
      },
      // Old WordPress Admin & System paths -> /
      {
        source: "/wp-admin/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-content/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-login.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/xmlrpc.php",
        destination: "/",
        permanent: true,
      },
      // Fix for malformed /https:// or /http:// URLs indexed by Google
      {
        source: "/https\\://ulasbalik.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/http\\://ulasbalik.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/https\\://www.ulasbalik.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/http\\://www.ulasbalik.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },

  // Security & static asset performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        // Strict CSP only for Admin Routes to prevent XSS without breaking public site scripts
        source: "/admin/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://evkcvnyahjxrsglythgt.supabase.co wss://evkcvnyahjxrsglythgt.supabase.co;"
          }
        ]
      },
      {
        // Cache static font assets aggressively (1 year immutable)
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache static media assets aggressively
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable", // 30 days
          },
        ],
      },
      {
        source: "/opt/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
        ],
      },
      {
        source: "/logo.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
