import type {NextConfig} from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The blog moved to /writing; keep old links and search results working.
      {source: "/blog", destination: "/writing", permanent: true},
      {source: "/blog/:slug", destination: "/writing/:slug", permanent: true},
      // Retired pages.
      {source: "/projects", destination: "/about", permanent: true},
      {source: "/projects/:path*", destination: "/about", permanent: true},
      {source: "/services", destination: "/focus", permanent: true},
    ];
  },
};

export default nextConfig;
