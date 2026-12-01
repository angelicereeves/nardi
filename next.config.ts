import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.5.0.2"],
};

const withNextIntl = createNextIntlPlugin(
  "./src/i18n/request.ts"
);

export default withNextIntl(nextConfig);