const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
    ],
  },
  // 🚀 Yeh section add karein backend packages ko exclude karne ke liye
  experimental: {
    serverExternalPackages: [
      'express',
      'genkit',
      '@genkit-ai/core',
      'import-in-the-middle',
      'require-in-the-middle',
    ],
  },
};

export default nextConfig;