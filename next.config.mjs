/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  allowedDevOrigins: ["192.168.0.67", "192.168.0.67:3000", "localhost:3000"],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
