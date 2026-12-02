import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "/" opens the default demo (house convention). Change the destination when the demo folder is renamed.
  async redirects() {
    return [{ source: "/", destination: "/bookkeeping", permanent: false }];
  },
};

export default nextConfig;
