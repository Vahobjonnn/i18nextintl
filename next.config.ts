import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { cvFiles } from "./i18n/config";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  async headers() {
    return Object.values(cvFiles).map((file) => ({
      source: `/portfolio/${file}`,
      headers: [
        { key: "Content-Disposition", value: `attachment; filename="${file}"` },
      ],
    }));
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
