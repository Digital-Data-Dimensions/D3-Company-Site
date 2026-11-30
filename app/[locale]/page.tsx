import { HeroSection } from '@/components/home/HeroSection';
import { MarqueeSection } from '@/components/home/MarqueeSection';
import { TrustLogosSection } from '@/components/home/TrustLogosSection';
import { SolutionsSection } from '@/components/home/SolutionsSection';
import { WhySection } from '@/components/home/WhySection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { CTASection } from '@/components/home/CTASection';
import { SITE_URL } from '@/lib/solution-seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return {
    title: {
      absolute: 'Time Attendance, HRMS & IT Solutions in Bahrain | D3',
    },
    description:
      'D3 Digital Data Dimensions: Bahrain IT company since 2010. TimeTech time attendance, HRMS payroll, queue management, RFID and digital signage for GCC firms.',
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
    },
    openGraph: {
      title: 'Time Attendance, HRMS & IT Solutions in Bahrain | D3',
      description:
        'D3 Digital Data Dimensions: Bahrain IT company since 2010. TimeTech time attendance, HRMS payroll, queue management, RFID and digital signage for GCC firms.',
      locale,
      type: 'website',
      url: `${SITE_URL}/${locale}`,
    },
  };
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <TrustLogosSection />
      <SolutionsSection />
      <WhySection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
