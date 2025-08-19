const path = require("path");

const isProduction = process.env.NEXT_PUBLIC_SANITY_DATASET === "production";

module.exports = {
  trailingSlash: true,
  serverRuntimeConfig: {
    PROJECT_ROOT: __dirname,
  },

  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    formats: ["image/webp"],
  },

  compress: isProduction,
  eslint: {
    ignoreDuringBuilds: isProduction,
  },

  webpack: (config:any) => {
    config.resolve.fallback = { fs: false, module: false, path: false };
    return config;
  },

  async headers() {
    if (isProduction) {
      console.log("Production mode enabled");
    }
    return [];
  },
};
