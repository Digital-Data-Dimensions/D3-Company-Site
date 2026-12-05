'use client';

import { useEffect, useId, useState } from 'react';
import Script from 'next/script';
import { trackEvent } from '@/components/layout/GTMScript';

/** Short callback form for landing pages. Posts to the existing /api/contact endpoint. */
export function CallbackForm({ source }: { source: string }) {
  const uid = useId();
  const [state, setState] = useState({ name: '', company: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [honey, setHoney] = useState('');
  const [startedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!turnstileSiteKey) return;
    (window as unknown as { __d3TurnstileCb?: (t: string) => void }).__d3TurnstileCb = setTurnstileToken;
  }, [turnstileSiteKey]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!state.name.trim()) e.name = 'Please enter your name.';
    if (!state.company.trim()) e.company = 'Please enter your company.';
    if (!/^[+\d][\d\s().-]{6,}$/.test(state.phone.trim())) e.phone = 'Please enter a valid phone number.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...state, source, website: honey, startedAt, turnstileToken }),
      });
      if (res.ok) {
        setStatus('success');
        trackEvent('form_submit', { form_type: 'callback', page_name: source });
      } else {
        setStatus('error');
        setTurnstileToken('');
        (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" style={{ textAlign: 'center', padding: '32px 16px' }}>
        <div style={{ fontSize: 36, color: 'var(--cta)', marginBottom: 12 }} aria-hidden="true">✓</div>
        <p style={{ fontSize: 18, color: 'var(--heading)', margin: 0 }}>Thank you, our Bahrain team will contact you.</p>
      </div>
    );
  }

  const field = (id: keyof typeof state, label: string, opts: { type?: string; required?: boolean; autoComplete?: string; placeholder?: string } = {}) => (
    <div>
      <label htmlFor={`${uid}-${id}`} className="cb-label">{label}{opts.required ? ' *' : ''}</label>
      <input
        id={`${uid}-${id}`}
        className="cb-input"
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        value={state[id]}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${uid}-${id}-err` : undefined}
        onChange={(e) => setState({ ...state, [id]: e.target.value })}
      />
      {errors[id] && <div id={`${uid}-${id}-err`} role="alert" className="cb-err">{errors[id]}</div>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="cb-form">
      {field('name', 'Name', { required: true, autoComplete: 'name' })}
      {field('company', 'Company', { required: true, autoComplete: 'organization' })}
      {field('phone', 'Phone', { required: true, type: 'tel', autoComplete: 'tel', placeholder: '+973' })}
      <div>
        <label htmlFor={`${uid}-message`} className="cb-label">Message (optional)</label>
        <textarea
          id={`${uid}-message`}
          className="cb-input"
          rows={3}
          style={{ resize: 'vertical' }}
          value={state.message}
          onChange={(e) => setState({ ...state, message: e.target.value })}
        />
      </div>

      <input type="hidden" name="source" value={source} />
      {/* Honeypot: off-screen, checked server side */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} /></label>
      </div>

      {turnstileSiteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-callback="__d3TurnstileCb" />
        </>
      )}

      {status === 'error' && (
        <div role="alert" className="cb-err" style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.1)', borderRadius: 8 }}>
          Something went wrong. Please try again or call +973 1333 3445.
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="cb-submit">
        {status === 'loading' ? 'Sending...' : 'Request a Callback'}
      </button>

      <style>{`
        .cb-form { display: flex; flex-direction: column; gap: 14px; }
        .cb-label { display: block; font-size: 12px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--body); margin-bottom: 6px; }
        .cb-input { width: 100%; padding: 12px 14px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--heading); font-size: 16px; font-family: var(--font); }
        .cb-input:focus-visible { outline: 3px solid var(--cta); outline-offset: 1px; }
        .cb-input[aria-invalid="true"] { border-color: #ef4444; }
        .cb-err { font-size: 13px; color: #ef4444; margin-top: 4px; }
        .cb-submit { background: var(--cta); color: #fff; padding: 14px 28px; border-radius: 100px; font-size: 15px; border: none; cursor: pointer; min-height: 48px; }
        .cb-submit:focus-visible { outline: 3px solid var(--heading); outline-offset: 3px; }
        .cb-submit:disabled { opacity: 0.7; cursor: default; }
      `}</style>
    </form>
  );
}
