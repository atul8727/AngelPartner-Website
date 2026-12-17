const BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://angel.fctesting.space/api'
).replace(/\/+$/, '');

export async function submitWebsiteEnquiry(payload) {
  const res = await fetch(`${BASE_URL}/website-enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);
  return {
    ok: res.ok && data?.success !== false,
    status: res.status,
    data,
  };
}

export async function fetchStaticPage(slug) {
  try {
    const res = await fetch(`${BASE_URL}/pages/${slug}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.success && json?.data ? json.data : null;
  } catch {
    return null;
  }
}
