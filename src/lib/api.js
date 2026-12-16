// Base API URL from .env.local (e.g. https://angel.fctesting.space/api)
export const API_BASE_URL = (
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.VITE_API_URL ||
  'https://angel.fctesting.space/api'
).replace(/\/+$/, '');

export const API_ENDPOINTS = {
  websiteEnquiries: `${API_BASE_URL}/website-enquiries`,
  staticPage: (slug) => `${API_BASE_URL}/pages/${slug}`,
};

export async function fetchStaticPage(slug) {
  try {
    const res = await fetch(API_ENDPOINTS.staticPage(slug), {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.success || !json?.data) return null;
    return json.data;
  } catch {
    return null;
  }
}
