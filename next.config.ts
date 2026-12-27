import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const isDesktopExport = process.env.RESONANCE_DESKTOP_EXPORT === '1';

const nextConfig: NextConfig = {
  output: isProd ? "export" : "standalone",
  // Web exports must resolve /_next assets from nested localized URLs. Keep
  // the existing relative prefix solely for packaged file:// desktop exports.
  assetPrefix: isProd && isDesktopExport ? "./" : undefined,
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
