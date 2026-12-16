/** @type {import('next').NextConfig} */

// Backend base URL (e.g. https://angel.fctesting.space/api). Change it in .env.local - no code change needed.
const API_BASE = (
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.VITE_API_URL ||
  'https://angel.fctesting.space/api'
).replace(/\/+$/, '');

const nextConfig = {
  reactStrictMode: true,

  // Client requests hit same-origin /api/* paths; Next forwards them to the backend base URL.
  async rewrites() {
    return [
      {
        source: '/api/website-enquiries',
        destination: `${API_BASE}/website-enquiries`,
      },
      {
        source: '/api/pages/:slug',
        destination: `${API_BASE}/pages/:slug`,
      },
    ];
  },
};

module.exports = nextConfig;
