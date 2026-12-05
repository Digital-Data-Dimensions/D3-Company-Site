'use client';

import { usePathname } from '@/i18n/navigation';
import { PHONE_TEL, WHATSAPP_URL } from '@/lib/landing';
import { TrackedLink, PhoneIcon, WhatsAppIcon } from './TrackedLink';

/** Fixed bottom bar, mobile only (<768px). The landing footer reserves matching bottom padding. */
export function StickyCallBar() {
  const pathname = usePathname() || '';
  const page = pathname.split('/').filter(Boolean).pop() || 'landing';
  return (
    <div className="lp-sticky" role="region" aria-label="Contact options">
      <TrackedLink href={PHONE_TEL} event="call_click" page={page} location="sticky_bar" className="lp-sticky-btn lp-sticky-call" ariaLabel="Call our Bahrain team">
        <PhoneIcon size={18} /> Call
      </TrackedLink>
      <TrackedLink href={WHATSAPP_URL} event="whatsapp_click" page={page} location="sticky_bar" className="lp-sticky-btn lp-sticky-wa" ariaLabel="Chat with our Bahrain team on WhatsApp">
        <WhatsAppIcon size={18} /> WhatsApp
      </TrackedLink>
      <style>{`
        .lp-sticky { display: none; }
        @media (max-width: 767px) {
          .lp-sticky {
            display: flex; gap: 10px; position: fixed; left: 0; right: 0; bottom: 0; z-index: 950;
            padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
            background: var(--bg); border-top: 1px solid var(--border); box-shadow: 0 -4px 16px rgba(0,33,71,0.08);
          }
          .lp-sticky-btn { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 100px; font-size: 15px; font-weight: 500; text-decoration: none; color: #fff; }
          .lp-sticky-call { background: var(--cta); }
          .lp-sticky-wa { background: #1DA851; }
          .lp-sticky-btn:focus-visible { outline: 3px solid var(--heading); outline-offset: 2px; }
        }
      `}</style>
    </div>
  );
}
