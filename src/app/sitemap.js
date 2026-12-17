import { site } from '@/data/websiteData';

export default function sitemap() {
  const base = site.url.replace(/\/+$/, '');
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/terms-and-conditions`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/delete-account`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];
}
