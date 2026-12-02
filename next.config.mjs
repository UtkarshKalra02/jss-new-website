import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/packaging/rigid-boxes",
        destination: "/rigid-boxes",
        permanent: true,
      },

      /**
       * Legacy WordPress URLs from the previous site.
       *
       * /index.php/contact/ is still in the search index and was returning
       * 404, which is the worst outcome for a URL that ranks: the click is
       * lost and so is whatever link equity points at it. Each one is mapped
       * to its nearest live equivalent so that equity transfers.
       *
       * Deliberately NOT a catch-all /index.php/:path* → / rule. Google
       * treats mass redirects to the homepage as soft 404s, so a blanket
       * rule buys nothing and muddies the signal for pages that genuinely
       * no longer exist. Add a specific entry here if another old URL turns
       * up in Search Console's "Not found (404)" report.
       */
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.php/contact", destination: "/contact", permanent: true },
      { source: "/index.php/about", destination: "/about", permanent: true },
      { source: "/index.php/products", destination: "/packaging", permanent: true },
      { source: "/index.php/services", destination: "/packaging", permanent: true },
      { source: "/index.php/gallery", destination: "/packaging", permanent: true },
    ];
  },
};
export default nextConfig;
