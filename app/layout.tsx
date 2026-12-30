import type { Metadata, Viewport } from 'next';
import { Montserrat, Cairo } from 'next/font/google';
import './globals.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteGraph } from '@/lib/schema';
import { getLocale } from 'next-intl/server';
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.dthree.co';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Time Attendance, HRMS & IT Solutions in Bahrain | D3',
    template: '%s | D3 Bahrain',
  },
  description:
    'D3 Digital Data Dimensions: Bahrain IT company since 2010. TimeTech time attendance, HRMS payroll, queue management, RFID and digital signage for GCC firms.',
  keywords: [
    'D3',
    'D3 Bahrain',
    'TimeTech',
    'Time Attendance System Bahrain',
    'HRMS Bahrain',
    'Enterprise IT Solutions Bahrain',
  ],
  authors: [{ name: 'D3 Digital Data Dimensions', url: BASE_URL }],
  creator: 'D3 Digital Data Dimensions',
  publisher: 'D3 Digital Data Dimensions',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_BH',
    url: BASE_URL,
    siteName: 'D3 Digital Data Dimensions',
    title: 'D3 — TimeTech IT Solutions for GCC Enterprises | Bahrain Since 2010',
    description:
      'Enterprise IT solutions for Bahrain & GCC — TimeTech time attendance, HRMS, payroll, queue management, RFID tracking, digital signage and ERP. Trusted by 500+ organisations.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'D3 Digital Data Dimensions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'D3 — IT Solutions for GCC Enterprises',
    description: 'TimeTech time attendance, HRMS, queue management, RFID and ERP for the GCC. Bahrain since 2010.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: [{ url: '/images/logos/favicon.png', type: 'image/png' }],
    shortcut: '/images/logos/favicon.png',
    apple: '/images/logos/favicon.png',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <JsonLd data={siteGraph()} />
      </head>
      <body className={`${montserrat.variable} ${cairo.variable}`} suppressHydrationWarning>
        {children}
        <GoogleTagManager gtmId="GTM-KBZ3BXZS" />
        <GoogleAnalytics gaId="G-PMYN358QYQ" />
      </body>
    </html>
  );
}
