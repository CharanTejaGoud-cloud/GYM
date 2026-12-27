import { siteConfig } from '@/lib/site';

export default function sitemap() {
  const baseUrl = siteConfig.url;
  const lastModified = new Date();

  const routes = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/programs', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/membership', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/trainers', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/gallery', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
