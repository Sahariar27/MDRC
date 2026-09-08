/**
 * XML Sitemap Generator with Google Search Console <lastmod> W3C DateTime compliance
 */

export interface SitemapUrlEntry {
  path: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
  title: string;
  category?: string;
  isDynamicArticle?: boolean;
}

export const BASE_SITE_URL = 'https://mdrc.in';

export const CORE_SITEMAP_PAGES: SitemapUrlEntry[] = [
  {
    path: '/',
    title: 'Homepage',
    changefreq: 'daily',
    priority: '1.0',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/news',
    title: 'News & Announcements',
    changefreq: 'daily',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/notices',
    title: 'Official Notices & Circulars',
    changefreq: 'daily',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/academics',
    title: 'Academic Programmes',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/admissions',
    title: 'Admissions 2026–2027',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/admission-guidelines',
    title: 'Admission Guidelines',
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/seat-matrix',
    title: 'Seat Matrix & Intake',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/fee-structure',
    title: 'Fee Structure',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/how-to-apply',
    title: 'How to Apply',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/undergraduate',
    title: 'Undergraduate Programmes (FYUGP)',
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/syllabus',
    title: 'Curriculum & Syllabus',
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/academic-calendar',
    title: 'Academic Calendar',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/prospectus',
    title: 'Information Brochure & Prospectus',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/about',
    title: 'About MDRC',
    changefreq: 'monthly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/coordinator',
    title: 'Centre Leadership & Coordinator',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/faculty',
    title: 'Faculty Directory',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/departments',
    title: 'Academic Departments',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/research',
    title: 'Research & CIF Facilities',
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/facilities',
    title: 'Infrastructure & Facilities',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/library',
    title: 'MDRC Central Library',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/vision',
    title: 'Vision & Mission',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/gallery',
    title: 'Campus & Research Gallery',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/downloads',
    title: 'Official Downloads',
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/forms',
    title: 'Forms & Applications',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/payment-portal',
    title: 'Fee Payment Portal (SBI Collect)',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/contact',
    title: 'Contact Directory',
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/location',
    title: 'Campus Location & Transit',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/important-contacts',
    title: 'Important Administrative Contacts',
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/grievances',
    title: 'Student Grievances Redressal',
    changefreq: 'monthly',
    priority: '0.6',
    lastmod: new Date().toISOString().split('T')[0]
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    changefreq: 'yearly',
    priority: '0.5',
    lastmod: new Date().toISOString().split('T')[0]
  }
];

/**
 * Generates valid XML Sitemap conforming to sitemaps.org protocol 0.9
 */
export function generateSitemapXml(
  entries: SitemapUrlEntry[],
  baseUrl: string = BASE_SITE_URL,
  includeTime: boolean = false
): string {
  const urlsXml = entries
    .map(entry => {
      const loc = `${baseUrl}${entry.path.startsWith('/') ? entry.path : `/${entry.path}`}`;
      // Format lastmod according to W3C Datetime
      let formattedLastmod = entry.lastmod;
      if (includeTime && !formattedLastmod.includes('T')) {
        formattedLastmod = `${formattedLastmod}T00:00:00+00:00`;
      }
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${formattedLastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlsXml}
</urlset>
`;
}
