import type { NextConfig } from "next";

const isKioskDeployment =
  process.env.KIOSK_MODE === "true" ||
  process.env.NEXT_PUBLIC_IS_KIOSK === "true" ||
  Boolean(process.env.VERCEL_GIT_REPO_SLUG?.toLowerCase().includes("kiko")) ||
  Boolean(process.env.VERCEL_GIT_REPO_SLUG?.toLowerCase().includes("kiosk")) ||
  Boolean(process.env.VERCEL_URL?.toLowerCase().includes("kiko")) ||
  Boolean(process.env.VERCEL_URL?.toLowerCase().includes("kiosk"));

const nextConfig: NextConfig = {
  // Emits a self-contained server in .next/standalone for Docker builds.
  // Disabled on Vercel (process.env.VERCEL === "1") where Next 16 standalone
  // breaks Vercel's onBuildComplete trace lookup (.next/next-server.js.nft.json).
  output: process.env.VERCEL ? undefined : "standalone",
  async redirects() {
    if (isKioskDeployment) {
      return [
        {
          source: "/",
          destination: "/kiosk",
          permanent: false,
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
