import { MetadataRoute } from 'next';
import { getProjects } from '@/lib/contentParser';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wedocharity.com';

  const staticRoutes = [
    '',
    '/about',
    '/projects',
    '/dashboard',
    '/donate',
    '/contact',
    '/gallery',
    '/privacy',
    '/terms',
    '/refund',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date('2026-07-14T00:00:00.000Z'),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const projects = getProjects();
  const projectRoutes = projects.map((project: any) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: new Date(project.date_range.split(" ")[0] || new Date()),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
