import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Arena previews use a dynamic e2b.app hostname in development.
  allowedDevOrigins: ["127.0.0.1", "localhost", "*.e2b.app"],
};

export default nextConfig;
