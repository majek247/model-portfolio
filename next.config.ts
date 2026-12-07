import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async redirects() {
    return [
      {
        source: '/photography/executive-portraits',
        destination: '/photography/professional-headshots',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;