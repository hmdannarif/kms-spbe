import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Aplikasi diakses melalui https://spbe.cibest.id/basis-pengetahuan
  basePath: "/basis-pengetahuan",

  // Direkomendasikan untuk deployment Docker
  output: "standalone",

  // Hanya digunakan saat development
  ...(isDev && {
    allowedDevOrigins: ["192.168.1.17"],
  }),
};

export default nextConfig;
