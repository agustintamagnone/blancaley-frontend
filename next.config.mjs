/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained server bundle for the Docker image (Vercel ignores this setting)
  output: "standalone",
};

export default nextConfig;
