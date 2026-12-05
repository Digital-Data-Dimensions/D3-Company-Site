'use client';

import Image from 'next/image';
import { Link, usePathname } from '@/i18n/navigation';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/landing';
import { TrackedLink, PhoneIcon } from './TrackedLink';

/** Minimal header for paid-traffic landing pages: logo, phone, demo CTA. No full navigation. */
export function LandingHeader() {
  const pathname = usePathname() || '';
  const page = pathname.split('/').filter(Boolean).pop() || 'landing';

  return (
    <header className="lp-header">
      <div className="lp-header-inner">
        <Link href="/" aria-label="D3 Digital Data Dimensions home" className="lp-logo">
          <Image src="/d3logo.png" alt="D3 Digital Data Dimensions" width={78} height={52} priority />
        </Link>
        <div className="lp-header-actions">
          <TrackedLink
            href={PHONE_TEL}
            event="call_click"
            page={page}
            location="header"
            className="lp-phone"
            ariaLabel={`Call our Bahrain team on ${PHONE_DISPLAY}`}
          >
            <PhoneIcon size={16} />
            <span className="lp-phone-num">{PHONE_DISPLAY}</span>
          </TrackedLink>
          <TrackedLink
            href="#callback"
            event="demo_click"
            page={page}
            location="header"
            className="lp-demo-btn"
          >
            Request a Demo
          </TrackedLink>
        </div>
      </div>
      <style>{`
        .lp-header { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--border); }
        .lp-header-inner { max-width: 1440px; margin: 0 auto; height: 72px; padding: 0 clamp(16px, 5vw, 80px); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .lp-logo { display: inline-flex; align-items: center; }
        .lp-logo img { height: 52px; width: auto; display: block; }
        .lp-header-actions { display: flex; align-items: center; gap: 12px; }
        .lp-phone { display: inline-flex; align-items: center; gap: 8px; color: var(--heading); text-decoration: none; font-size: 15px; font-weight: 500; padding: 8px 10px; border-radius: 100px; }
        .lp-phone:hover { color: var(--cta); }
        .lp-demo-btn { display: inline-flex; align-items: center; background: var(--cta); color: #fff; padding: 11px 22px; border-radius: 100px; font-size: 14px; text-decoration: none; letter-spacing: 0.02em; white-space: nowrap; }
        .lp-header a:focus-visible { outline: 3px solid var(--cta); outline-offset: 3px; }
        @media (max-width: 767px) {
          .lp-header-inner { height: 64px; }
          .lp-logo img { height: 44px; }
          .lp-phone-num { display: none; }
          .lp-demo-btn { padding: 10px 16px; font-size: 13px; }
        }
      `}</style>
    </header>
  );
}
