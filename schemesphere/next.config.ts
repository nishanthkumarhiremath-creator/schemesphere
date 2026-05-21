import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.myscheme.gov.in" },
      { protocol: "https", hostname: "scholarships.gov.in" },
      { protocol: "https", hostname: "www.startupindia.gov.in" }
    ]
  }
};

export default withNextIntl(nextConfig);
