'use client';

import { usePathname } from '@/i18n/navigation';
import { isLandingPath } from '@/lib/landing';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { StickyCallBar } from '@/components/landing/StickyCallBar';

/** Google Ads landing pages get a minimal header, a Bahrain-only footer and a sticky mobile call bar. */
function useIsLanding() {
  return isLandingPath(usePathname());
}

export function SiteHeader() {
  return useIsLanding() ? <LandingHeader /> : <div suppressHydrationWarning><Navbar /></div>;
}

export function SiteFooter() {
  const landing = useIsLanding();
  return (
    <>
      <Footer landing={landing} />
      {landing ? <StickyCallBar /> : <FloatingActions />}
    </>
  );
}
