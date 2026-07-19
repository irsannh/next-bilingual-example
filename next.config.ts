import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
};

// menyambungkan plugin withNextIntl dengan next js
export default withNextIntl(nextConfig);
