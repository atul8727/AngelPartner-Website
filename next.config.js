/** @type {import('next').NextConfig} */

// Backend base URL (server-side only). Change it in .env.local - no code change needed.
const API_BASE = (process.env.API_BASE_URL || 'https://angel.fctesting.space').replace(/\/$/, '');

const nextConfig = {
  reactStrictMode: true,

  // The contact form posts to /api/website-enquiries on THIS site; Next forwards it to the backend.
  async rewrites() {
    return [
      {
        source: '/api/website-enquiries',
        destination: `${API_BASE}/api/website-enquiries`,
      },
    ];
  },
};

module.exports = nextConfig;