/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Screenshots are pre-optimized to WebP in /public/projects.
    unoptimized: true,
  },
  // A static page in /public/demo; it needs the full path for its relative files.
  redirects: async () => [
    { source: "/demo/vn-lidar-4d", destination: "/demo/vn-lidar-4d/index.html", permanent: false },
  ],
}

export default nextConfig
