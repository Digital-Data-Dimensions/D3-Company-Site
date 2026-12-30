/**
 * Google Ads landing-page configuration (Bahrain).
 * Primary conversion: phone call. Secondary: WhatsApp, callback / demo request.
 *
 * RULES for copy in this file: no prices, no discounts, no "free", no turnaround promises,
 * and only claims already published on the site. Anything unconfirmed is a TODO comment.
 */

export const PHONE_DISPLAY = '+973 13333445';
export const PHONE_TEL = 'tel:+97313333445';

/**
 * TODO(owner): confirm the WhatsApp Business number (digits only, country code, no "+").
 * Currently set to the number already used by the sitewide WhatsApp button.
 */
export const WHATSAPP_NUMBER = '97313333445';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * TODO(owner): set NEXT_PUBLIC_GTM_ID in Vercel (Project → Settings → Environment Variables)
 * to your GTM container ID (GTM-XXXXXXX). Events pushed to dataLayer by these pages:
 * call_click, whatsapp_click, form_submit (with page name), demo_click.
 * No gtag/GA IDs are hardcoded here — configure tags inside GTM.
 */

export const ORG_FACTS = {
  organisations: '500+',
  years: '15+',
  since: '2010',
} as const;

export type LandingFaq = { q: string; a: string };
export type LandingContent = {
  /** H1 — product + Bahrain */
  h1: string;
  subheading: string;
  metaTitle: string;
  metaDescription: string;
  /** Short name for CTAs and JSON-LD */
  shortName: string;
  blockTitle: string;
  bullets: string[];
  steps: { title: string; desc: string }[];
  faqs: LandingFaq[];
  /** Existing case-study slugs relevant to this service (Bahrain clients only) */
  caseStudySlugs: string[];
};

const COST_ANSWER = 'Requirements vary by site and scale. Contact our Bahrain team to discuss yours.';

export const LANDING: Record<string, LandingContent> = {
  'hr-payroll-software': {
    h1: 'HRMS & Payroll Software in Bahrain',
    subheading: 'One system for employee records, leave, attendance and payroll, supported by a local Bahrain team.',
    shortName: 'HRMS & Payroll',
    metaTitle: 'HRMS & Payroll Software Bahrain | WPS Ready | D3',
    metaDescription:
      'HRMS and payroll software in Bahrain with WPS salary files, social insurance calculations, leave and attendance integration. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech HRMS & Payroll',
    bullets: [
      'WPS salary transfer file formats generated from approved payroll',
      // TODO(owner): the product pages say "GOSI calculations". Confirm the exact Bahrain SIO
      // (Social Insurance Organization) contribution rules supported before changing this wording.
      'Social insurance contribution calculations (GOSI/SIO) built into payroll',
      'Leave management with templates, carry forward, online requests and leave settlement',
      'Attendance data from TimeTech flows straight into payroll',
      'Employee self-service for payslips, leave and requests',
      'Document expiry reminders for Residence Permit, CPR and passport',
      // TODO(owner): "End-of-service calculations" were requested but are NOT listed in the current
      // product copy. Confirm with product team; add a bullet here only if supported.
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Tell our Bahrain team about your headcount and payroll setup.' },
      { title: 'See a demo', desc: 'We walk you through payroll, leave and self-service on your own scenarios.' },
      { title: 'Set up and go live', desc: 'We configure the system for your company, with training and local support.' },
    ],
    faqs: [
      { q: 'Does the payroll support WPS in Bahrain?', a: 'Yes. TimeTech Payroll generates WPS salary transfer files in bank formats from approved payroll.' },
      { q: 'Can attendance feed into payroll automatically?', a: 'Yes. TimeTech Time Attendance and HRMS work together, so processed attendance and overtime flow into payroll.' },
      { q: 'Can I run more than one company?', a: 'Yes. The system supports multiple companies, with separate payroll and leave rules per entity.' },
      { q: 'Can employees view their own payslips and leave?', a: 'Yes. Employee self-service lets staff view payslips, leave balances and submit requests online.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
      { q: 'Who supports the system in Bahrain?', a: 'D3 is a Bahrain IT company since 2010, and our local team handles setup and support.' },
    ],
    caseStudySlugs: ['royal-humanitarian-foundation', 'muller-middle-east'],
  },

  'hr-payroll-enterprise': {
    h1: 'Enterprise HRMS & Payroll in Bahrain',
    subheading: 'Full HR lifecycle for larger organisations: payroll, appraisal, recruitment, training and self-service.',
    shortName: 'Enterprise HRMS',
    metaTitle: 'Enterprise HRMS & Payroll Bahrain | Multi-Company | D3',
    metaDescription:
      'Enterprise HRMS and payroll for Bahrain organisations: multi-company payroll, appraisal, recruitment, training and self-service. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech Enterprise HRMS',
    bullets: [
      'Multi-company and multi-currency payroll with WPS salary file formats',
      'Social insurance contribution calculations (GOSI/SIO) built into payroll', // TODO(owner): confirm SIO wording
      'Appraisal, recruitment and training modules in the same system',
      'Employee self-service with approval workflows and escalation',
      'Leave management with templates, carry forward and settlement',
      'Time attendance integration across sites',
      // TODO(owner): end-of-service calculations not listed in product copy. Add only if supported.
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Share your company structure, sites and HR processes.' },
      { title: 'See a tailored demo', desc: 'We show the modules relevant to your organisation.' },
      { title: 'Configure and go live', desc: 'Our Bahrain team sets up, trains your HR team and supports you after launch.' },
    ],
    faqs: [
      { q: 'What is different from the standard HRMS?', a: 'Enterprise adds appraisal, recruitment, training and full self-service workflows on top of core payroll and leave.' },
      { q: 'Does it support several legal entities?', a: 'Yes. Multi-company and multi-currency are supported, with a consolidated view if needed.' },
      { q: 'Does it support WPS?', a: 'Yes. WPS salary transfer file formats are supported.' },
      { q: 'Can it connect to time attendance?', a: 'Yes. It works with TimeTech Time Attendance across unlimited locations.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
    ],
    caseStudySlugs: ['royal-humanitarian-foundation', 'muller-middle-east'],
  },

  'time-attendance-system': {
    h1: 'Time Attendance System in Bahrain',
    subheading: 'Fingerprint, face and card attendance with shift and overtime rules, installed and supported in Bahrain.',
    shortName: 'Time Attendance',
    metaTitle: 'Time Attendance System Bahrain | Fingerprint & Face | D3',
    metaDescription:
      'Biometric time attendance system in Bahrain: fingerprint, face and card terminals, shift and overtime rules, payroll export. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech Time Attendance',
    bullets: [
      'Fingerprint, face recognition and smart card terminals',
      'Shift rules with auto shift picking, flexi and Ramadan shifts',
      'Overtime rules with grace periods, thresholds and approval workflow',
      'Reports and payroll export, including LMRA-ready reports',
      // TODO(owner): confirm "local installation" scope (terminals supplied + installed by D3 in Bahrain).
      'Installation and support by our Bahrain team',
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Tell us your headcount, sites and shift patterns.' },
      { title: 'Choose terminals and rules', desc: 'We recommend fingerprint, face or card options and set up your shifts.' },
      { title: 'Install and go live', desc: 'Our team installs the terminals, trains your staff and supports you locally.' },
    ],
    faqs: [
      { q: 'Which attendance methods are supported?', a: 'Fingerprint, face recognition, smart card and PIN, on one terminal where required.' },
      { q: 'Can it handle shifts and overtime?', a: 'Yes. Auto shift picking, flexi rules, Ramadan shifts, overtime segregation and approval workflows are included.' },
      { q: 'Does it connect to payroll?', a: 'Yes. Attendance exports to payroll, and works directly with TimeTech HRMS.' },
      { q: 'Can it cover multiple branches?', a: 'Yes. Multiple locations report into one system. See Enterprise for multi-company and multi-site setups.' },
      { q: 'What if an employee\'s fingerprint does not read?', a: 'Use face recognition, a smart card or a PIN for that employee.' },
      { q: 'Does it handle Ramadan working hours?', a: 'Yes. A Ramadan shift and other special shifts can be configured with their own rules.' },
      { q: 'Who installs and supports the system?', a: 'Our Bahrain team installs the terminals, trains your staff and supports you locally.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
    ],
    caseStudySlugs: ['labour-market-regulatory-authority', 'university-of-bahrain', 'ministry-of-islamic-affairs'],
  },

  'time-attendance-enterprise': {
    h1: 'Enterprise Time Attendance System in Bahrain',
    subheading: 'Multi-site, multi-company attendance with geo-fenced mobile punching and employee self-service.',
    shortName: 'Enterprise Time Attendance',
    metaTitle: 'Enterprise Time Attendance Bahrain | Multi-Site | D3',
    metaDescription:
      'Enterprise time attendance in Bahrain for multi-site organisations: auto shifts, geo-fenced mobile app, self-service and LMRA reports. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech Enterprise Attendance',
    bullets: [
      'Unlimited locations and multiple companies in one system',
      'Fingerprint, face and card terminals with real-time processing',
      'Geo-fenced mobile app attendance for field staff',
      'Auto shift picking with N-number of shifts and overtime rules',
      'Employee self-service for leave, excuse and overtime requests',
      'LMRA reports and email notifications',
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Share your sites, companies and shift patterns.' },
      { title: 'Plan the rollout', desc: 'We map terminals and rules for each site.' },
      { title: 'Install and go live', desc: 'Our Bahrain team installs, trains and supports you after launch.' },
    ],
    faqs: [
      { q: 'How is Enterprise different from Standard?', a: 'Enterprise supports multi-company and multi-site setups, project manhours and a geo-fenced mobile app.' },
      { q: 'Can field staff clock in from a phone?', a: 'Yes. The mobile app supports geo-fenced attendance for approved locations.' },
      { q: 'Does it integrate with HRMS and payroll?', a: 'Yes. It works with TimeTech HRMS and Payroll.' },
      { q: 'Is it LMRA compliant?', a: 'It includes reports for Bahrain LMRA.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
    ],
    caseStudySlugs: ['ministry-of-foreign-affairs', 'labour-market-regulatory-authority'],
  },

  'queue-management-system': {
    h1: 'Queue Management System in Bahrain',
    subheading: 'Kiosk ticketing, display screens and counter units that cut waiting-room confusion.',
    shortName: 'Queue Management',
    metaTitle: 'Queue Management System Bahrain | Kiosk & Display | D3',
    metaDescription:
      'Queue management system in Bahrain with ticket kiosks, display screens, counter units and reports for hospitals and government. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech Queue Management',
    bullets: [
      // TODO(owner): "banks" was requested as a target sector but is not in current product copy;
      // only government and healthcare are published. Add banks here if you have deployments.
      'Built for ministries, hospitals and enterprises with busy service counters',
      '15" touchscreen kiosk with built-in thermal ticket printer',
      'Display screens and counter LED units showing ticket and counter numbers',
      'Multi-lingual audio announcements',
      'Wired or wireless installation, depending on your site',
      'Reports on waiting time and service time, also available remotely',
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Tell us your counters, service types and floor layout.' },
      { title: 'Plan kiosks and screens', desc: 'We specify the kiosk, display and counter units for your site.' },
      { title: 'Install and train', desc: 'Our Bahrain team installs the system and trains your staff.' },
    ],
    faqs: [
      { q: 'Which organisations use queue management?', a: 'Ministries, hospitals and enterprises with busy service counters.' },
      { q: 'What hardware is included?', a: 'A touchscreen ticket kiosk with printer, display screens and counter units.' },
      { q: 'Can it announce numbers by voice?', a: 'Yes. Multi-lingual audio announcements play through waiting-area speakers.' },
      { q: 'Can we see reports?', a: 'Yes. Reports cover daily service volumes, waiting time and processing time, accessible from the kiosk or remotely.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
    ],
    caseStudySlugs: [],
  },

  'rfid-asset-tracking': {
    h1: 'RFID Asset Tracking System in Bahrain',
    subheading: 'Tag, scan and track assets and inventory across buildings and warehouses.',
    shortName: 'RFID Asset Tracking',
    metaTitle: 'RFID Asset Tracking Bahrain | Tags & Readers | D3',
    metaDescription:
      'RFID asset tracking in Bahrain: tags, readers, handheld scanners and inventory control for multi-site organisations. Call our Bahrain team.',
    blockTitle: 'What you get with TimeTech RFID Tracking',
    bullets: [
      'Active and passive RFID tags for assets and documents',
      'Fixed readers and handheld scanners',
      // TODO(owner): "real-time location" was requested; current copy covers asset movement and
      // real-time stock sync, not live location. Confirm before claiming location tracking.
      'Asset movement and inventory visibility across buildings, departments and warehouses',
      'RFID and barcode warehouse management, from receiving to dispatch',
      'Stock take and cycle count against system stock',
    ],
    steps: [
      { title: 'Call or request a callback', desc: 'Tell us what you track, how many sites and how many items.' },
      { title: 'Choose tags and readers', desc: 'We recommend tag types, readers and scanners for your environment.' },
      { title: 'Install and train', desc: 'Our Bahrain team tags assets, installs readers and trains your staff.' },
    ],
    faqs: [
      { q: 'What can be tracked?', a: 'Fixed assets, documents and warehouse inventory.' },
      { q: 'Active or passive RFID?', a: 'Both. Passive tags suit documents and access, active tags suit longer-range tracking.' },
      { q: 'Does it work across several buildings?', a: 'Yes. It supports multiple buildings, floors, departments and warehouses.' },
      { q: 'Can we run stock takes with it?', a: 'Yes. Handheld scanners support stock take and cycle count against system stock.' },
      { q: 'How much does it cost?', a: COST_ANSWER },
    ],
    caseStudySlugs: [],
  },
};

export const LANDING_SLUGS = Object.keys(LANDING);
export const isLandingSlug = (slug: string) => slug in LANDING;

/** Site path (without locale) → landing page? Used by header/footer switches. */
export function isLandingPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const m = pathname.match(/^\/solutions\/([^/]+)\/?$/);
  return !!m && isLandingSlug(m[1]);
}

/** Dev-only i18n scaffold: add 'ar' here when a real Arabic landing translation exists. */
export const LANDING_LOCALES = ['en'] as const;
