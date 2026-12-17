import type { MetadataRoute } from 'next';
import { listProjects } from '@/lib/data';
import { LOCALES } from '@/lib/i18n';

const BASE = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projects', '/about', '/resume', '/contact'];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const path of paths) {
      entries.push({
        url: `${BASE}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === '' ? 'monthly' : 'yearly',
        priority: path === '' ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((other) => [other, `${BASE}/${other}${path}`]),
          ),
        },
      });
    }
  }

  for (const project of listProjects()) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${BASE}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
