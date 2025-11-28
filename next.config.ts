import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

let nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  cacheComponents: true,
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
nextConfig = withNextIntl(nextConfig);

export default nextConfig;
