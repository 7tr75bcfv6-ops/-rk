import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', '@react-three/drei'],
  },
  allowedDevOrigins: ['localhost', '127.0.0.1', '192.168.64.45'],
};

export default nextConfig;
