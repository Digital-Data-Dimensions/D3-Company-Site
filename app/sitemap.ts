import { MetadataRoute } from 'next';
import { SOLUTIONS, INDUSTRIES, CASE_STUDIES, BLOG_POSTS } from '@/lib/data';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.dthree.co';
const LOCALES = ['en'];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // Static pages
  const staticPages = ['', '/about', '/projects', '/partners', '/case-studies', '/clients', '/contact', '/blog', '/careers', '/news', '/privacy-policy'];
  for (const locale of LOCALES) {
    for (const page of staticPages) {
      routes.push({
        url: `${BASE_URL}/${locale}${page}`,
      });
    }
  }

  // Solution pages (plus detail-only pages that are not in the homepage grid)
  for (const sol of [...SOLUTIONS, { slug: 'hr-payroll-enterprise' }]) {
    for (const locale of LOCALES) {
      routes.push({
        url: `${BASE_URL}/${locale}/solutions/${sol.slug}`,
      });
    }
  }

  // Industry pages
  for (const ind of INDUSTRIES) {
    for (const locale of LOCALES) {
      routes.push({
        url: `${BASE_URL}/${locale}/industries/${ind.slug}`,
      });
    }
  }

  // Case studies
  for (const cs of CASE_STUDIES) {
    for (const locale of LOCALES) {
      routes.push({
        url: `${BASE_URL}/${locale}/case-studies/${cs.slug}`,
      });
    }
  }

  // Blog posts
  for (const post of BLOG_POSTS) {
    for (const locale of LOCALES) {
      routes.push({
        url: `${BASE_URL}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
      });
    }
  }

  return routes;
}
