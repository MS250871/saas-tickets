/** @type {import('next').NextConfig} */

import path from 'path';
const nextConfig = {
  redirects: async () => [
    {
      source: '/logout',
      destination: '/auth/logout',
      permanent: true,
    },
  ],
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve('./src');
    return config;
  },
};

export default nextConfig;
