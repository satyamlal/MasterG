/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React 18 features
  reactStrictMode: true,

  // Enable SWC minification for faster builds
  swcMinify: true,

  // Experimental features
  experimental: {},

  // Image optimization
  images: {
    domains: [
      "localhost",
      "images.unsplash.com",
      "avatars.githubusercontent.com",
    ],
    formats: ["image/webp", "image/avif"],
  },

  // Custom headers for security
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },

  // Environment variables to expose to client
  env: {
    NEXT_PUBLIC_APP_NAME: "MasterG",
    NEXT_PUBLIC_APP_VERSION: "1.0.0",
  },

  // Power by header removal
  poweredByHeader: false,

  // Trailing slash configuration
  trailingSlash: false,

  async rewrites() {
    // Proxy API calls to backend so frontend can use relative '/api/v1'
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:5000/api/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
