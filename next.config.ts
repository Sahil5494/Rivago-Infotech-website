import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* The font files never change under the same name. */
  async headers() {
    return [{ source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};

export default nextConfig;
