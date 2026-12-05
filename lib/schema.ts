/**
 * Schema.org helpers. Every node hangs off one stable organisation @id so
 * Google and AI engines can resolve "D3", "Dthree" and "Digital Data Dimensions"
 * to a single entity. Only facts that are published on the site are used here.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.dthree.co';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const LOGO_URL = `${SITE_URL}/d3logo.png`;

/** Sitewide graph: Organization (with local-business fields) + WebSite. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORG_ID,
        name: 'D3 Digital Data Dimensions',
        legalName: 'Digital Data Dimensions',
        alternateName: ['D3 Bahrain', 'Dthree', 'D3', 'Digital Data Dimensions'],
        url: SITE_URL,
        logo: { '@type': 'ImageObject', '@id': `${SITE_URL}/#logo`, url: LOGO_URL, width: 300, height: 200 },
        image: `${SITE_URL}/og-image.png`,
        description:
          'Bahrain-based IT solutions company providing TimeTech time attendance systems, HRMS payroll software, queue management, RFID asset tracking, digital signage and ERP to enterprises across the GCC since 2010.',
        foundingDate: '2010',
        email: 'info@dthree.co',
        telephone: '+973-1333-3445',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '22, Building 1033, Road 3925',
          addressLocality: 'Umm Al Hassam',
          addressRegion: 'Manama',
          postalCode: '339',
          addressCountry: 'BH',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: '08:00',
            closes: '17:00',
          },
        ],
        areaServed: [
          { '@type': 'Country', name: 'Bahrain' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'Saudi Arabia' },
          { '@type': 'Country', name: 'Kuwait' },
          { '@type': 'Country', name: 'Qatar' },
          { '@type': 'Country', name: 'Oman' },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+973-1333-3445',
            email: 'info@dthree.co',
            contactType: 'sales',
            areaServed: ['BH', 'AE', 'SA', 'KW', 'QA', 'OM'],
            availableLanguage: ['English'],
          },
        ],
        // TimeTech is D3's product brand, so it is modelled as a brand, not as sameAs.
        brand: { '@type': 'Brand', name: 'TimeTech', url: 'https://time-tech.co/' },
        sameAs: [
          'https://www.facebook.com/digitaldatadimensions/',
          'https://www.instagram.com/d3_itsolution/',
          'https://www.youtube.com/@d3digitaldatadimensions84',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'D3 Digital Data Dimensions',
        inLanguage: 'en',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbList(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export function blogPostingGraph(opts: {
  locale: string;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  modifiedAt?: string;
  tags?: string[];
}) {
  const url = `${SITE_URL}/${opts.locale}/blog/${opts.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: opts.title,
        description: opts.description,
        image: `${SITE_URL}/og-image.png`,
        datePublished: opts.publishedAt,
        dateModified: opts.modifiedAt ?? opts.publishedAt,
        inLanguage: 'en',
        keywords: opts.tags?.join(', '),
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
      },
      {
        ...breadcrumbList([
          { name: 'Home', path: `/${opts.locale}` },
          { name: 'Blog', path: `/${opts.locale}/blog` },
          { name: opts.title, path: `/${opts.locale}/blog/${opts.slug}` },
        ]),
        '@id': `${url}#breadcrumb`,
      },
    ],
  };
}

export function serviceGraph(opts: { locale: string; slug: string; name: string; description: string }) {
  const url = `${SITE_URL}/${opts.locale}/solutions/${opts.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: opts.name,
        description: opts.description,
        url,
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'Country', name: 'Bahrain' },
          { '@type': 'Country', name: 'United Arab Emirates' },
          { '@type': 'Country', name: 'Saudi Arabia' },
          { '@type': 'Country', name: 'Kuwait' },
          { '@type': 'Country', name: 'Qatar' },
          { '@type': 'Country', name: 'Oman' },
        ],
      },
      {
        ...breadcrumbList([
          { name: 'Home', path: `/${opts.locale}` },
          { name: opts.name, path: `/${opts.locale}/solutions/${opts.slug}` },
        ]),
        '@id': `${url}#breadcrumb`,
      },
    ],
  };
}

/** Google Ads landing pages: Service + breadcrumb + LocalBusiness (Bahrain) + FAQPage. */
export function landingGraph(opts: {
  locale: string;
  slug: string;
  name: string;
  description: string;
  faqs: { q: string; a: string }[];
}) {
  const url = `${SITE_URL}/${opts.locale}/solutions/${opts.slug}`;
  const base = serviceGraph(opts) as { '@context': string; '@graph': Record<string, unknown>[] };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...base['@graph'],
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#localbusiness`,
        name: 'D3 Digital Data Dimensions',
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        telephone: '+973-1333-3445',
        email: 'info@dthree.co',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '22, Building 1033, Road 3925',
          addressLocality: 'Umm Al Hassam',
          addressRegion: 'Manama',
          postalCode: '339',
          addressCountry: 'BH',
        },
        areaServed: { '@type': 'Country', name: 'Bahrain' },
        parentOrganization: { '@id': ORG_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: opts.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
