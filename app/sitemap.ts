import type { MetadataRoute } from 'next';
import { notes } from '@/lib/notes';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/notes', '/render-modes', '/about'].map((path) => ({
    url: `${site.url}${path}`,
  }));
  const notePages = notes.map((n) => ({
    url: `${site.url}/notes/${n.slug}`,
    lastModified: n.date,
  }));
  return [...pages, ...notePages];
}
