import { Link } from '@/i18n/navigation';
import { CASE_STUDIES } from '@/lib/data';
import { LANDING, ORG_FACTS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/landing';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow';
import { TrustLogosSection } from '@/components/home/TrustLogosSection';
import { TrackedLink, PhoneIcon } from './TrackedLink';
import { CallbackForm } from './CallbackForm';

const wrap: React.CSSProperties = { maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px, 5vw, 80px)' };
const h2: React.CSSProperties = { fontFamily: 'var(--font)', fontSize: 'clamp(22px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: -0.8, lineHeight: 1.15, color: 'var(--heading)', margin: '0 0 28px' };

/** Hero buttons: one primary (call), secondary WhatsApp + demo. */
export function LandingHeroActions({ slug }: { slug: string }) {
  return (
    <div className="lp-hero-actions">
      <TrackedLink
        href={PHONE_TEL}
        event="call_click"
        page={slug}
        location="hero"
        className="lp-btn lp-btn-primary"
        ariaLabel={`Call our Bahrain team on ${PHONE_DISPLAY}`}
      >
        <PhoneIcon size={18} />
        <span>
          Call our Bahrain team
          <small>{PHONE_DISPLAY}</small>
        </span>
      </TrackedLink>
      <TrackedLink href="#callback" event="demo_click" page={slug} location="hero" className="lp-btn lp-btn-secondary">
        Request a Demo
      </TrackedLink>
      <style>{`
        .lp-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch; }
        .lp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; border-radius: 100px; text-decoration: none; font-size: 15px; min-height: 52px; padding: 12px 26px; }
        .lp-btn small { display: block; font-size: 13px; opacity: 0.9; letter-spacing: 0.02em; }
        .lp-btn-primary { background: var(--cta); color: #fff; text-align: left; }
        .lp-btn-secondary { background: var(--bg-surface); color: var(--heading); border: 1px solid var(--border); }
        .lp-btn:hover { filter: brightness(0.96); }
        .lp-btn:focus-visible, .lp-faq summary:focus-visible { outline: 3px solid var(--cta); outline-offset: 3px; }
        @media (max-width: 600px) { .lp-btn { width: 100%; } }
      `}</style>
    </div>
  );
}

export function LandingTrust({ slug }: { slug: string }) {
  const c = LANDING[slug];
  const studies = c.caseStudySlugs.map((s) => CASE_STUDIES.find((x) => x.slug === s)).filter(Boolean) as typeof CASE_STUDIES;
  const featured = studies[0];
  const stats = [
    { n: ORG_FACTS.organisations, l: 'organisations served' },
    { n: ORG_FACTS.years, l: 'years of experience' },
    { n: ORG_FACTS.since, l: 'Bahrain-based since' },
  ];
  return (
    <section style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ ...wrap, padding: '40px clamp(20px, 5vw, 80px) 28px' }}>
        <ul className="lp-stats">
          {stats.map((s) => (
            <li key={s.l}>
              <strong>{s.n}</strong>
              <span>{s.l}</span>
            </li>
          ))}
        </ul>
      </div>
      <TrustLogosSection />
      <div style={{ ...wrap, padding: '36px clamp(20px, 5vw, 80px) 48px' }}>
        {featured && (
          <div className="lp-case">
            <div>
              <div className="lp-case-kicker">Case study · {featured.clientType}</div>
              <div className="lp-case-title">{featured.clientName}</div>
              <p>{featured.solution}</p>
            </div>
            <Link href={`/case-studies/${featured.slug}` as Parameters<typeof Link>[0]['href']} className="lp-case-link">Read the case study</Link>
          </div>
        )}
        <p style={{ margin: featured ? '20px 0 0' : 0, fontSize: 14, color: 'var(--body)' }}>
          {studies.length > 1 && (
            <>
              More:{' '}
              {studies.slice(1).map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && ', '}
                  <Link href={`/case-studies/${s.slug}` as Parameters<typeof Link>[0]['href']} style={{ color: 'var(--cta)', textDecoration: 'underline', textUnderlineOffset: 2 }}>{s.clientName}</Link>
                </span>
              ))}
              {'. '}
            </>
          )}
          <Link href="/case-studies" style={{ color: 'var(--cta)', textDecoration: 'underline', textUnderlineOffset: 2 }}>See all case studies</Link>
        </p>
      </div>
      <style>{`
        .lp-stats { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; text-align: center; }
        .lp-stats strong { display: block; font-size: clamp(26px, 4vw, 42px); font-weight: 400; color: var(--heading); letter-spacing: -1px; }
        .lp-stats span { font-size: 13px; color: var(--body); }
        .lp-case { display: flex; align-items: center; justify-content: space-between; gap: 24px; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; }
        .lp-case-kicker { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
        .lp-case-title { font-size: 18px; color: var(--heading); margin-bottom: 6px; }
        .lp-case p { margin: 0; font-size: 14px; color: var(--body); line-height: 1.65; max-width: 720px; }
        .lp-case-link { flex-shrink: 0; color: var(--cta); text-decoration: underline; text-underline-offset: 3px; font-size: 14px; }
        .lp-case-link:focus-visible { outline: 3px solid var(--cta); outline-offset: 3px; }
        @media (max-width: 700px) { .lp-case { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </section>
  );
}

/** Repeated call CTA row used after content blocks. */
export function LandingCtaRow({ slug, location }: { slug: string; location: string }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
      <TrackedLink href={PHONE_TEL} event="call_click" page={slug} location={location} className="lp-btn lp-btn-primary" ariaLabel={`Call our Bahrain team on ${PHONE_DISPLAY}`}>
        <PhoneIcon size={18} />
        <span>Call our Bahrain team<small>{PHONE_DISPLAY}</small></span>
      </TrackedLink>
    </div>
  );
}

export function LandingContentBlock({ slug }: { slug: string }) {
  const c = LANDING[slug];
  return (
    <section style={{ padding: '64px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
      <div style={wrap}>
        <div className="lp-two">
          <div>
            <SectionEyebrow>{c.shortName}</SectionEyebrow>
            <h2 style={h2}>{c.blockTitle}</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {c.bullets.map((b) => (
                <li key={b} style={{ display: 'flex', gap: 10, fontSize: 15, color: 'var(--body)', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--cta)', flexShrink: 0, marginTop: 3 }} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px 24px' }}>
            <h3 style={{ fontFamily: 'var(--font)', fontSize: 18, fontWeight: 400, color: 'var(--heading)', margin: '0 0 18px' }}>How it works</h3>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {c.steps.map((s, i) => (
                <li key={s.title} style={{ display: 'flex', gap: 14 }}>
                  <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: '50%', background: 'var(--cta)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{i + 1}</span>
                  <span>
                    <span style={{ display: 'block', fontSize: 15, color: 'var(--heading)' }}>{s.title}</span>
                    <span style={{ display: 'block', fontSize: 14, color: 'var(--body)', lineHeight: 1.6 }}>{s.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <LandingCtaRow slug={slug} location="content_block" />
      </div>
      <style>{`
        .lp-two { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: start; }
        @media (max-width: 900px) { .lp-two { grid-template-columns: 1fr; gap: 32px; } }
      `}</style>
    </section>
  );
}

export function LandingFaq({ slug }: { slug: string }) {
  const c = LANDING[slug];
  return (
    <section style={{ padding: '64px 0', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 clamp(20px, 5vw, 80px)' }}>
        <SectionEyebrow>FAQ</SectionEyebrow>
        <h2 style={h2}>Questions about {c.shortName} in Bahrain</h2>
        <div className="lp-faq">
          {c.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <style>{`
        .lp-faq details { border: 1px solid var(--border); border-radius: 12px; background: var(--card); margin-bottom: 10px; }
        .lp-faq summary { cursor: pointer; padding: 16px 18px; font-size: 16px; color: var(--heading); list-style-position: inside; }
        .lp-faq p { margin: 0; padding: 0 18px 16px; font-size: 15px; color: var(--body); line-height: 1.7; }
      `}</style>
    </section>
  );
}

export function LandingCallbackSection({ slug }: { slug: string }) {
  const c = LANDING[slug];
  return (
    <section id="callback" style={{ padding: '64px 0 72px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', scrollMarginTop: 80 }}>
      <div style={wrap}>
        <div className="lp-two">
          <div>
            <SectionEyebrow>Talk to our Bahrain team</SectionEyebrow>
            <h2 style={h2}>Speak to us about {c.shortName}</h2>
            <p style={{ fontSize: 16, color: 'var(--body)', lineHeight: 1.7, margin: 0 }}>
              The quickest way is to call. Or leave your details and we will call you back.
            </p>
            <p style={{ margin: '20px 0 0', fontSize: 15, color: 'var(--body)' }}>
              Call{' '}
              <TrackedLink href={PHONE_TEL} event="call_click" page={slug} location="callback_section" style={{ color: 'var(--cta)', textDecoration: 'underline', textUnderlineOffset: 3 }} ariaLabel={`Call our Bahrain team on ${PHONE_DISPLAY}`}>{PHONE_DISPLAY}</TrackedLink>
              {' '}or{' '}
              <TrackedLink href={WHATSAPP_URL} event="whatsapp_click" page={slug} location="callback_section" style={{ color: 'var(--cta)', textDecoration: 'underline', textUnderlineOffset: 3 }} ariaLabel="Chat with our Bahrain team on WhatsApp">chat on WhatsApp</TrackedLink>.
            </p>          </div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px 24px' }}>
            <CallbackForm source={slug} />
          </div>
        </div>
      </div>
    </section>
  );
}
