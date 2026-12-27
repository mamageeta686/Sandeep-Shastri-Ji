import { useEffect, useMemo, useRef, useState } from 'react';

declare global {
  interface Window {
    snaptr?: (...args: unknown[]) => void;
  }
}

const PHONE_RAW = '917229825107';
const PHONE_TEL = `tel:+${PHONE_RAW}`;
const PHONE_DISPLAY_DASH = '+91-7229825107';
const PHONE_DISPLAY_SPACED = '+91-7229825107';
const PHONE_DISPLAY_COMPACT = '+91-7229825107';
const PHONE_DISPLAY_PLAIN = '+91-7229825107';
const GENERAL_WA_TEXT = "Namaste, I'd like to know more about your astrology services.";
const GENERAL_WA_WEB_URL = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(GENERAL_WA_TEXT)}`;
const GENERAL_WA_APP_URL = `whatsapp://send?phone=${PHONE_RAW}&text=${encodeURIComponent(GENERAL_WA_TEXT)}`;

function getServiceWaText(name: string) {
  return `Namaste, I'd like to know more about ${name}.`;
}

function getServiceWaUrl(name: string, useNativeApp: boolean) {
  const encoded = encodeURIComponent(getServiceWaText(name));
  return useNativeApp
    ? `whatsapp://send?phone=${PHONE_RAW}&text=${encoded}`
    : `https://wa.me/${PHONE_RAW}?text=${encoded}`;
}

const BANNER_SLIDES = [
  {
    src: '/images/banner-marriage-slider.webp',
    alt: 'Marriage problem solution banner',
    width: 702,
    height: 336,
  },
  {
    src: '/images/banner-family-slider.webp',
    alt: 'Family problem solutions banner',
    width: 702,
    height: 337,
  },
  {
    src: '/images/banner-relationship-slider.webp',
    alt: 'Love and relationship problem solution banner',
    width: 702,
    height: 337,
  },
];

const SERVICES = [
  {
    image: '/images/service-1.webp',
    width: 480,
    height: 346,
    title: 'Love Problem Solution',
    description:
      'Love is a complex matter, and we can find the answer together. Our guidance deciphers the love maze every couple confronts and offers the means to resolve it.',
    bullets: ['Misunderstandings & fights', 'Planetary dosha check', 'Personal Vedic remedies'],
  },
  {
    image: '/images/service-2.webp',
    width: 480,
    height: 346,
    title: 'Love Marriage Problem',
    description:
      'Is love marriage a challenge for you? With our guidance you will overcome the obstacles and make sure your relationship leads to a happy marriage.',
    bullets: ['Kundli compatibility', 'Removing obstacles', 'Smooth wedding path'],
  },
  {
    image: '/images/service-3.webp',
    width: 480,
    height: 346,
    title: 'Lost Love Back Specialist',
    description:
      "Lost your love? Our specialist offers compassionate Vedic guidance to help you navigate emotional distance and rebuild harmony.",
    bullets: ['Reconnect with your partner', 'Heal emotional distance', 'Traditional Vedic guidance'],
  },
  {
    image: '/images/service-4.webp',
    width: 480,
    height: 346,
    title: 'Family Problem',
    description:
      'Facing family problems? Seek celestial guidance to bring peace, respect and harmony back to your home.',
    bullets: ['Household disputes', 'Property quarrels', 'Peace at home'],
  },
  {
    image: '/images/service-5.webp',
    width: 480,
    height: 346,
    title: 'Relationship Problems',
    description:
      'A relationship is the most delicate thing in the world. Astrology helps you understand and resolve trust issues and communication gaps.',
    bullets: ['Trust issues', 'Communication gaps', 'Emotional bonding'],
  },
  {
    image: '/images/service-6.webp',
    width: 480,
    height: 346,
    title: 'Breakup Problem',
    description:
      'A breakup is painful. If you wish to reunite with your lover and save the relationship, astrology can guide you back together.',
    bullets: ['Stop a breakup', 'Rebuild the bond', 'Fresh beginning'],
  },
  {
    image: '/images/service-7.webp',
    width: 480,
    height: 346,
    title: 'Delay in Marriage',
    description:
      'When marriage is delayed due to unexpected factors, traditional astrology remedies help bring clarity and positive direction.',
    bullets: ['Manglik dosha', 'Right match timing', 'Vivah badha remedies'],
  },
  {
    image: '/images/stop-extra-affairs.webp',
    width: 420,
    height: 420,
    title: 'Stop Extra Affairs',
    description:
      "Is a third person coming between you and your partner? Vedic remedies help remove outside influence and bring your partner's attention back to you.",
    bullets: ['Remove third-person influence', 'Rebuild trust & loyalty', 'Save your relationship'],
  },
  {
    image: '/images/service-9.webp',
    width: 480,
    height: 480,
    title: 'Divorce Problem',
    description:
      'Facing separation or divorce? Get guidance to resolve disputes and bring love and understanding back between husband and wife.',
    bullets: ['Stop separation', 'Resolve disputes', 'Restore love'],
  },
  {
    image: '/images/service-10.webp',
    width: 480,
    height: 480,
    title: 'Parents Approval',
    description:
      'Want your parents to agree to your marriage? Astrology remedies help bring family acceptance for your relationship.',
    bullets: ['Convince family', 'Remove objections', 'Blessed union'],
  },
  {
    image: '/images/end-love-issues.webp',
    width: 420,
    height: 420,
    title: 'End Love Issues',
    description:
      'Constant fights, doubts or coldness in love? Get guidance to end love issues and bring warmth, care and understanding back.',
    bullets: ['Stop daily fights', 'Clear doubts & jealousy', 'Lasting love & peace'],
  },
  {
    image: '/images/service-12.webp',
    width: 480,
    height: 480,
    title: 'Get Your Ex Love Back',
    description:
      "Want your ex back in your life? Get personal guidance to rekindle love in your ex-partner's heart.",
    bullets: ['Rekindle feelings', 'Reopen communication', 'Lasting reunion'],
  },
  {
    image: '/images/service-13.webp',
    width: 480,
    height: 480,
    title: 'One Sided Love Problem',
    description:
      "Loving someone who doesn't love you back? Remedies to turn one-sided feelings into true mutual love.",
    bullets: ['Attract your love', 'Build mutual feelings', 'Confidence & clarity'],
  },
  {
    image: '/images/service-14.webp',
    width: 480,
    height: 480,
    title: 'Inter-caste Love Marriage',
    description:
      'Caste and social barriers in your way? Guidance to overcome objections and enjoy a happy inter-caste marriage.',
    bullets: ['Overcome social barriers', 'Family acceptance', 'Happy married life'],
  },
];

const TESTIMONIALS = [
  {
    quote:
      '“I came with many problems regarding my relationship. The guidance was clear and the remedies were simple. Today we are together and happy.”',
    name: 'Rahul D.',
    location: '— Canada',
  },
  {
    quote:
      '“My parents were against our marriage. After consultation and following the remedies, they finally agreed. Truly grateful.”',
    name: 'Nirali S.',
    location: '— USA',
  },
  {
    quote:
      '“Very polite, patient and accurate. My family disputes have settled and there is peace at home again.”',
    name: 'Keyur R.',
    location: '— UK',
  },
];

const FAQS = [
  {
    q: '1. Is my consultation and personal information kept confidential?',
    a: 'Yes. Your name, birth details and problems are never shared with anyone. Every call and WhatsApp chat stays completely private.',
    defaultOpen: true,
  },
  {
    q: '2. How soon can I expect results from the remedies?',
    a: 'It depends on your situation and planetary positions. Many clients notice positive changes within a few days to a few weeks of following the remedies.',
  },
  {
    q: "3. Can I consult if I don't have my exact birth time or Kundali?",
    a: 'Yes. Guidance can be given using your name, date of birth and the problem you face. An approximate birth time also works.',
  },
  {
    q: '4. Are the spiritual remedies safe and easy to perform at home?',
    a: 'Yes. All remedies are simple, safe and based on Vedic tradition, and you can do them at home without any harm to anyone.',
  },
  {
    q: '5. How do online or phone consultations work for international clients?',
    a: 'Just call or WhatsApp us from any country. Consultation is done on phone, WhatsApp call or chat at a time that suits you.',
  },
  {
    q: '6. What issues can DivineAstrology help me solve?',
    a: 'Love problems, lost love back, marriage delay, love marriage, divorce, extra affairs, breakups, family disputes and relationship issues.',
  },
  {
    q: '7. How transparent is your consultation process and pricing?',
    a: 'Everything is discussed clearly before the consultation begins. There are no hidden charges.',
  },
];

const TICKER_ITEMS = [
  'Love Problem Guidance',
  'Marriage Issues Support',
  'Breakup To Patchup Guidance',
  'Family Harmony Guidance',
  'Relationship Counseling',
  'Lost Love Guidance',
];

const FOOTER_PROBLEM_ITEMS = [
  'Love Life Samasya',
  'Shadishuda Jeevan Samasya',
  'Lost Love Back',
  'Breakup Problem Solution',
  'Love Marriage Specialist',
  'Parents Approval',
  'Inter-caste Marriage',
  'Delay in Marriage',
  'Stop Extra Affairs',
  'Divorce Problem Solution',
  'One Sided Love Problem',
  'Family Disputes Solution',
  'Relationship Trust Issues',
];

const CERTIFICATES = [
  {
    thumb: '/images/cert-1.webp',
    thumbWidth: 480,
    thumbHeight: 337,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_9.19.15_PM__1__cff5fa70.jpeg',
    alt: 'Certificate from Indian Council of Astrological Sciences (Regd.), Chennai, awarded to Sandeep Shastri Ji',
    title: 'Indian Council of Astrological Sciences (Regd.)',
    subtitle: 'Chennai, India',
    width: 1183,
    height: 831,
  },
  {
    thumb: '/images/cert-2.webp',
    thumbWidth: 480,
    thumbHeight: 346,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_9.19.15_PM_b654440d.jpeg',
    alt: 'Jyotish Maharathi Samman certificate from National Council of Astrological Sciences awarded to Sandeep Shastri Ji',
    title: 'National Council of Astrological Sciences',
    subtitle: 'Jyotish Maharathi Samman',
    width: 1184,
    height: 854,
  },
  {
    thumb: '/images/cert-3.webp',
    thumbWidth: 480,
    thumbHeight: 343,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_9.19.16_PM_acf915cf.jpeg',
    alt: 'Certificate from All India Astrology Council (Regd.), Secunderabad, awarded to Sandeep Shastri Ji',
    title: 'All India Astrology Council (Regd.)',
    subtitle: 'Secunderabad, India',
    width: 1184,
    height: 845,
  },
];

function useAutoSlider(length: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!pausedRef.current) {
        setIndex((prev) => (prev + 1) % length);
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [length, intervalMs]);

  return {
    index,
    setIndex,
    pause: () => {
      pausedRef.current = true;
    },
    resume: () => {
      pausedRef.current = false;
    },
  };
}

export default function App() {
  const bannerSlider = useAutoSlider(BANNER_SLIDES.length, 3000);
  const testiSlider = useAutoSlider(TESTIMONIALS.length, 5000);
  const [activeCert, setActiveCert] = useState<(typeof CERTIFICATES)[number] | null>(null);
  const currentYear = new Date().getFullYear();

  const isMobile = useMemo(
    () => typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
    []
  );
  const generalWaUrl = isMobile ? GENERAL_WA_APP_URL : GENERAL_WA_WEB_URL;
  const waLinkProps = isMobile ? {} : { target: '_blank', rel: 'noopener noreferrer' };

  useEffect(() => {
    const pageUrl = window.location.origin + window.location.pathname;
    const shareImg = `${window.location.origin}/images/og-share.jpg`;
    document.getElementById('canonical-link')?.setAttribute('href', pageUrl);
    document.getElementById('og-url')?.setAttribute('content', pageUrl);
    document.getElementById('og-image')?.setAttribute('content', shareImg);
    document.getElementById('twitter-image')?.setAttribute('content', shareImg);

    const timer = window.setTimeout(() => {
      BANNER_SLIDES.slice(1).forEach((slide) => {
        const img = new Image();
        img.src = slide.src;
        img.decode?.().catch(() => {});
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  useEffect(() => {
    const trackSnapLead = () => {
      if (typeof window.snaptr === 'function') {
        try {
          window.snaptr('track', 'SIGN_UP');
        } catch {
          // Ignore errors if pixel script is blocked
        }
      }
    };

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (
        href.startsWith('tel:') ||
        href.startsWith('whatsapp://') ||
        href.includes('wa.me/') ||
        href.includes('api.whatsapp.com/')
      ) {
        trackSnapLead();
      }
    };

    const onDocumentSubmit = () => {
      trackSnapLead();
    };

    document.addEventListener('click', onDocumentClick, { capture: true });
    document.addEventListener('submit', onDocumentSubmit, { capture: true });
    return () => {
      document.removeEventListener('click', onDocumentClick, { capture: true });
      document.removeEventListener('submit', onDocumentSubmit, { capture: true });
    };
  }, []);

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <symbol id="i-phone" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"
            />
          </symbol>
          <symbol id="i-message-circle" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.98-4.39-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"
            />
          </symbol>
          <symbol id="i-shield-check" viewBox="0 0 24 24">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </symbol>
          <symbol id="i-star" viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </symbol>
          <symbol id="i-sparkles" viewBox="0 0 24 24">
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4" />
            <path d="M22 5h-4" />
            <path d="M4 17v2" />
            <path d="M5 18H3" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="i-quote" viewBox="0 0 24 24">
            <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
            <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
          </symbol>
        </defs>
      </svg>

      <div className="page">
        <div className="topbar">
          <div className="container topbar-in">
            <span className="flex-c">
              <svg className="icon gold" aria-hidden="true">
                <use href="#i-shield-check" />
              </svg>{' '}
              Private &amp; Confidential
            </span>
            <span className="flex-c hide-xs">
              <svg className="icon gold" aria-hidden="true">
                <use href="#i-clock" />
              </svg>{' '}
              Available 24/7
            </span>
            <a href={PHONE_TEL} className="flex-c gold bold">
              <svg className="icon" aria-hidden="true">
                <use href="#i-phone" />
              </svg>{' '}
              {PHONE_DISPLAY_SPACED}
            </a>
          </div>
        </div>

        <header className="header">
          <div className="container header-in">
            <a href="#" className="logo">
              <span className="logo-mark">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-sparkles" />
                </svg>
              </span>
              <span className="logo-text">DivineAstrology</span>
            </a>
            <a href={PHONE_TEL} className="btn btn-gold btn-sm">
              <svg className="icon" aria-hidden="true">
                <use href="#i-phone" />
              </svg>{' '}
              Call Now
            </a>
          </div>
        </header>

        <main>

        <section className="astro-hero" aria-label="DivineAstrology Consultation">
          <div className="astro-top-pills">
            <div className="container astro-pills-row">
              <a href={PHONE_TEL} className="astro-contact-pill">
                <span className="pill-ico">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>
                </span>
                <span>{PHONE_DISPLAY_DASH}</span>
              </a>
              <a href={generalWaUrl} {...waLinkProps} className="astro-contact-pill">
                <span className="pill-ico">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-message-circle" />
                  </svg>
                </span>
                <span>{PHONE_DISPLAY_DASH}</span>
              </a>
            </div>
            <div className="container">
              <div className="astro-gold-bar">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-shield-check" />
                </svg>
                <span>Experienced Vedic Astrologer &amp; Consultant</span>
              </div>
            </div>
          </div>

          <div className="astro-main-card">
            <div className="container astro-main-in">
              <div className="astro-profile-row">
                <div className="astro-photo-wrap">
                  <img
                    src="/images/ganesha-hero.webp"
                    alt="Lord Ganesha blessing — Sandeep Shastri Ji DivineAstrology"
                    width={420}
                    height={420}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                  />
                </div>
                <div className="astro-info">
                  <div className="astro-kicker-row">
                    <span className="astro-kicker">Experienced Vedic Astrologer</span>
                  </div>
                  <h1 className="astro-name">Sandeep Shastri Ji</h1>
                  <div className="astro-promise-pill">Trusted Guidance &amp; Confidential Support</div>
                  <p className="astro-spec">Personal, Career &amp; Relationship Guidance</p>
                </div>
              </div>

              <div className="astro-tagline">
                <h2>Astrology Gives You A Way To Reach Your Destination</h2>
                <span className="astro-trust-tag">Trusted Solutions with Full Privacy</span>
              </div>

              <div className="astro-circles" aria-label="Our Specializations">
                <a href="#services" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </span>
                  <span>
                    Love
                    <br />
                    Problem
                  </span>
                </a>
                <a href="#services" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
                    </svg>
                  </span>
                  <span>
                    Lost Love
                    <br />
                    Back
                  </span>
                </a>
                <a href="#services" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                    </svg>
                  </span>
                  <span>
                    Relationship
                    <br />
                    Problems
                  </span>
                </a>
                <a href="#services" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
                    </svg>
                  </span>
                  <span>
                    Family
                    <br />
                    Problem
                  </span>
                </a>
                <a href="#services" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M12 2L14.5 9H22L16 13.5L18.2 21L12 16.5L5.8 21L8 13.5L2 9H9.5L12 2Z" />
                    </svg>
                  </span>
                  <span>
                    Marriage
                    <br />
                    Problem
                  </span>
                </a>
                <a href="#contact" className="astro-circle-item">
                  <span className="circle-badge">
                    <svg viewBox="0 0 24 24" className="c-icon">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                    </svg>
                  </span>
                  <span>
                    Talk To
                    <br />
                    Astrologer
                  </span>
                </a>
              </div>

              <div className="astro-feature-boxes">
                <div className="astro-fbox">
                  Private &amp;
                  <br />
                  Confidential
                </div>
                <div className="astro-fbox">
                  Personal Guidance
                  <br />
                  Available
                </div>
                <div className="astro-fbox">
                  Trusted Astrology
                  <br />
                  Solutions
                </div>
              </div>

              <div className="astro-cta-block">
                <p className="astro-avail">Talk to Expert - Available 24x7</p>
                <a href={generalWaUrl} {...waLinkProps} className="astro-big-wa">
                  <span className="wa-circle">
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-message-circle" />
                    </svg>
                  </span>
                  <span>{PHONE_DISPLAY_DASH}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="Our astrology services">
          <div className="ticker-track">
            {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, i) => (
              <span key={i}>&#9679; {item}</span>
            ))}
          </div>
        </div>

        <section className="mp-banner banner-slider" aria-label="Astrology service banners">
          <div
            className="banner-slides"
            aria-live="polite"
            onMouseEnter={bannerSlider.pause}
            onMouseLeave={bannerSlider.resume}
            onFocus={bannerSlider.pause}
            onBlur={bannerSlider.resume}
          >
            {BANNER_SLIDES.map((slide, i) => (
              <div
                key={slide.src}
                className={`banner-slide${bannerSlider.index === i ? ' is-active' : ''}`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  loading="eager"
                  decoding={i === 0 ? 'sync' : 'async'}
                />
              </div>
            ))}
          </div>
          <div className="banner-dots" role="group" aria-label="Choose banner slide">
            {BANNER_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`banner-dot${bannerSlider.index === i ? ' is-active' : ''}`}
                type="button"
                aria-label={`Show banner ${i + 1}`}
                aria-pressed={bannerSlider.index === i}
                onClick={() => bannerSlider.setIndex(i)}
              />
            ))}
          </div>
        </section>

        <section id="certificates" className="reclaim">
          <div className="container reclaim-in">
            <div className="reclaim-certs" aria-label="Certificates and Recognition">
              <p className="reclaim-certs-label">Certified &amp; Recognized Astrologer</p>
              <div className="reclaim-certs-grid">
                {CERTIFICATES.map((cert) => (
                  <button
                    type="button"
                    key={cert.src}
                    className="rcert-card"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`View full certificate: ${cert.title}`}
                  >
                    <img
                      src={cert.thumb}
                      alt={cert.alt}
                      width={cert.thumbWidth}
                      height={cert.thumbHeight}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
              <p className="reclaim-certs-hint">Tap any certificate to view full size</p>
            </div>
            <span className="reclaim-badge">
              &#11088; PRIVATE &amp; CONFIDENTIAL VEDIC SPIRITUAL GUIDANCE &#11088;
            </span>
            <h2 className="reclaim-title">
              <mark className="ink">Reclaim Your Lost Love</mark> &amp; Restore Harmony in Life
            </h2>
            <p className="reclaim-sub">
              Facing marriage delays, relationship disputes, or family conflicts?
            </p>
            <p className="reclaim-gold">
              Transform your life today with time-tested Vedic astrological remedies &amp; spiritual guidance.
            </p>
          </div>
        </section>

        <section id="enquiry" className="hero bg-maroon">
          <div className="mandala" style={{ opacity: 0.6 }} />
          <div className="container hero-in">
            <div>
              <span className="badge">
                <svg className="icon fill" aria-hidden="true">
                  <use href="#i-star" />
                </svg>{' '}
                Trusted by 50,000+ Clients Worldwide
              </span>
              <h2 className="hero-h">
                End All Your Life Problems with <span className="gold-text">Vedic Astrology</span>
              </h2>
              <p className="lead">
                Ex love back, marital disputes, delay in marriage, family problems — get private, personal guidance through Vedic astrology.
              </p>
              <div className="btn-row">
                <a href={PHONE_TEL} className="btn btn-gold btn-lg">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-phone" />
                  </svg>{' '}
                  Call Now
                </a>
                <a href={generalWaUrl} {...waLinkProps} className="btn btn-wa btn-lg">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-message-circle" />
                  </svg>{' '}
                  WhatsApp
                </a>
              </div>
              <div className="stats">
                <div className="stat">
                  <div className="stat-v">50k+</div>
                  <div className="stat-l">Happy Clients</div>
                </div>
                <div className="stat">
                  <div className="stat-v">25+</div>
                  <div className="stat-l">Years of Experience</div>
                </div>
                <div className="stat">
                  <div className="stat-v">Private</div>
                  <div className="stat-l">Confidential Sessions</div>
                </div>
                <div className="stat">
                  <div className="stat-v">45k+</div>
                  <div className="stat-l">Successful Cases</div>
                </div>
              </div>
            </div>

            <div id="leadForm" className="consult-card">
              <span className="cc-emblem" aria-hidden="true">
                <svg viewBox="0 0 48 48" className="cc-wheel">
                  <circle cx="24" cy="24" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                  <circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" strokeWidth="2.4" />
                  <circle cx="24" cy="24" r="2.2" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M24 9V17.5M24 30.5V39M9 24H17.5M30.5 24H39M13.4 13.4L19.4 19.4M28.6 28.6L34.6 34.6M34.6 13.4L28.6 19.4M19.4 28.6L13.4 34.6" />
                  </g>
                  <g fill="currentColor">
                    <circle cx="24" cy="6.2" r="2" />
                    <circle cx="24" cy="41.8" r="2" />
                    <circle cx="6.2" cy="24" r="2" />
                    <circle cx="41.8" cy="24" r="2" />
                    <circle cx="11.4" cy="11.4" r="2" />
                    <circle cx="36.6" cy="36.6" r="2" />
                    <circle cx="36.6" cy="11.4" r="2" />
                    <circle cx="11.4" cy="36.6" r="2" />
                  </g>
                </svg>
              </span>
              <span className="cc-pill">Direct Astrology Consultation</span>
              <h3 className="cc-name">Astro Pandit Sandeep Shastri Ji</h3>
              <p className="cc-role">Renowned Vedic Astrologer &amp; Love Marriage Specialist</p>
              <div className="cc-help">
                <p className="cc-help-label">Direct Call &amp; WhatsApp Helpline</p>
                <p className="cc-number">
                  <a href={PHONE_TEL}>{PHONE_DISPLAY_COMPACT}</a>
                </p>
                <p className="cc-live">
                  <span className="cc-dot" aria-hidden="true" />
                  Available Now for Private 1-on-1 Session
                </p>
              </div>
              <a href={generalWaUrl} {...waLinkProps} className="cc-btn cc-btn-wa">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>{' '}
                WhatsApp Consultation
              </a>
              <a href={PHONE_TEL} className="cc-btn cc-btn-call">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>{' '}
                Call Now: {PHONE_DISPLAY_COMPACT}
              </a>
              <p className="cc-private">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-shield-check" />
                </svg>{' '}
                Your identity and personal details are kept strictly confidential.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="container about">
          <div className="about-imgs">
            <img src="/images/service-1.webp" alt="Love Problem Solution" loading="eager" fetchPriority="low" decoding="async" width={480} height={346} />
            <img src="/images/service-2.webp" alt="Love Marriage Problem" loading="eager" fetchPriority="low" decoding="async" width={480} height={346} className="offset" />
            <img src="/images/service-3.webp" alt="Lost Love Back Specialist" loading="eager" fetchPriority="low" decoding="async" width={480} height={346} />
            <img src="/images/service-4.webp" alt="Family Problem" loading="eager" fetchPriority="low" decoding="async" width={480} height={346} className="offset" />
          </div>
          <div>
            <p className="kicker">Welcome to DivineAstrology</p>
            <h2 className="h2">Guidance That Brings Love &amp; Peace Back</h2>
            <p className="para">
              DivineAstrology is a trusted name in Vedic astrology with over 25 years of experience. We have guided thousands of people on love, marriage, family and relationship concerns with simple, safe and traditional remedies.
            </p>
            <p className="para" style={{ marginTop: '1rem' }}>
              Every consultation is personal and completely confidential. Just call once — your problem is our responsibility.
            </p>
            <ul className="ticks about-list">
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" />
                </svg>{' '}
                Kundli analysis
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" />
                </svg>{' '}
                Love &amp; marriage solutions
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" />
                </svg>{' '}
                Family harmony
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" />
                </svg>{' '}
                Safe Vedic remedies
              </li>
            </ul>
            <div className="btn-row">
              <a href={PHONE_TEL} className="btn btn-gold">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>{' '}
                Call Now
              </a>
              <a href={generalWaUrl} {...waLinkProps} className="btn btn-wa">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>{' '}
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="love-strip">
          <div className="container love-strip-in">
            <p>
              &#10084;&#65039; Get Your <mark className="ink">Love Back</mark> &amp; a Happy{' '}
              <mark className="ink">Love Life</mark> Again
            </p>
            <a href={PHONE_TEL} className="btn btn-maroon btn-sm">
              <svg className="icon" aria-hidden="true">
                <use href="#i-phone" />
              </svg>{' '}
              Talk Now
            </a>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <div className="sec-title">
              <p className="kicker">Astrology Solutions</p>
              <h2>Our Services</h2>
              <div className="divider">
                <span />
                <svg className="icon" aria-hidden="true">
                  <use href="#i-sparkles" />
                </svg>
                <span />
              </div>
            </div>
            <div className="grid-services">
              {SERVICES.map((service) => (
                <article className="card service" key={service.title}>
                  <div className="service-img">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                      width={service.width}
                      height={service.height}
                    />
                  </div>
                  <div className="service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="ticks small">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>
                          <svg className="icon" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>{' '}
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <div className="service-actions">
                      <a href={PHONE_TEL} className="sa-btn" aria-label={`Call for ${service.title}`}>
                        <svg className="icon" aria-hidden="true">
                          <use href="#i-phone" />
                        </svg>
                        <span>Call</span>
                      </a>
                      <a
                        href={getServiceWaUrl(service.title, isMobile)}
                        {...waLinkProps}
                        className="sa-btn"
                        aria-label={`WhatsApp for ${service.title}`}
                      >
                        <svg className="icon" aria-hidden="true">
                          <use href="#i-message-circle" />
                        </svg>
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ll-banner">
          <img
            src="/images/lost-love-banner.webp"
            alt="Couple reunited at sunset"
            loading="eager"
            fetchPriority="low"
            decoding="async"
            width={1080}
            height={608}
          />
          <div className="container ll-in">
            <p className="kicker">Lost Love Back Specialist</p>
            <h2>
              Bring Your <span className="gold-text">Love Back</span> Into Your Life
            </h2>
            <p>
              Broken relationship, partner gone silent or a third person in between? Get private Vedic guidance and safe remedies.
            </p>
            <div className="btn-row">
              <a href={PHONE_TEL} className="btn btn-gold btn-lg">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>{' '}
                Call Now: {PHONE_DISPLAY_PLAIN}
              </a>
              <a href={generalWaUrl} {...waLinkProps} className="btn btn-wa btn-lg">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>{' '}
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="why" className="why bg-maroon">
          <div className="mandala" style={{ opacity: 0.5 }} />
          <div className="container why-in">
            <div className="sec-title light">
              <p className="kicker">Why Choose Us</p>
              <h2>Your Trust, Our Responsibility</h2>
              <div className="divider">
                <span />
                <svg className="icon" aria-hidden="true">
                  <use href="#i-sparkles" />
                </svg>
                <span />
              </div>
            </div>
            <div className="grid-why">
              <div className="why-card">
                <span className="why-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-shield-check" />
                  </svg>
                </span>
                <h3>Strictly Confidential</h3>
                <p>Your details and problems stay completely private.</p>
              </div>
              <div className="why-card">
                <span className="why-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-sparkles" />
                  </svg>
                </span>
                <h3>Safe Vedic Remedies</h3>
                <p>Simple, harmless remedies based on ancient wisdom.</p>
              </div>
              <div className="why-card">
                <span className="why-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-clock" />
                  </svg>
                </span>
                <h3>24/7 Available</h3>
                <p>Call or WhatsApp any time, from anywhere in the world.</p>
              </div>
              <div className="why-card">
                <span className="why-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-star" />
                  </svg>
                </span>
                <h3>25+ Years Experience</h3>
                <p>Thousands of consultations across India and abroad.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta bg-gold">
          <div className="cta-in">
            <div>
              <h2>Disappointed from everywhere? Call once.</h2>
              <p>Talk directly on {PHONE_DISPLAY_SPACED}</p>
            </div>
            <div className="cta-btns">
              <a href={PHONE_TEL} className="btn btn-maroon">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>{' '}
                Call Now
              </a>
              <a href={generalWaUrl} {...waLinkProps} className="btn btn-wa">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>{' '}
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="reviews" className="container reviews">
          <div className="sec-title">
            <p className="kicker">Client Testimonials</p>
            <h2>Voices of Satisfaction</h2>
            <div className="divider">
              <span />
              <svg className="icon" aria-hidden="true">
                <use href="#i-sparkles" />
              </svg>
              <span />
            </div>
          </div>
          <div className="testi-slider" aria-label="Client reviews">
            <div
              className="testi-track"
              onMouseEnter={testiSlider.pause}
              onMouseLeave={testiSlider.resume}
              onFocus={testiSlider.pause}
              onBlur={testiSlider.resume}
            >
              {TESTIMONIALS.map((item, i) => (
                <div
                  key={item.name}
                  className={`testi-slide${testiSlider.index === i ? ' is-active' : ''}`}
                >
                  <figure className="card testi">
                    <svg className="icon quote-icon" aria-hidden="true">
                      <use href="#i-quote" />
                    </svg>
                    <blockquote>{item.quote}</blockquote>
                    <div className="stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <svg key={starIdx} className="icon fill" aria-hidden="true">
                          <use href="#i-star" />
                        </svg>
                      ))}
                    </div>
                    <figcaption>
                      {item.name} <span>{item.location}</span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
            <div className="testi-dots" role="group" aria-label="Choose review">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot${testiSlider.index === i ? ' is-active' : ''}`}
                  type="button"
                  aria-label={`Show review ${i + 1}`}
                  aria-pressed={testiSlider.index === i}
                  onClick={() => testiSlider.setIndex(i)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="faq">
          <div className="container faq-in">
            <div className="sec-title light">
              <p className="kicker">Have Questions?</p>
              <h2>Frequently Asked Questions</h2>
              <p className="faq-sub">
                Got questions regarding our services, confidentiality, or timelines? Here are the answers.
              </p>
            </div>
            <div className="faq-list">
              {FAQS.map((faq) => (
                <details className="faq-item" key={faq.q} open={faq.defaultOpen}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        </main>

        <footer id="contact" className="footer">
          <div className="container footer-in">
            <div>
              <div className="f-brand">DivineAstrology</div>
              <p className="f-text">
                Get the best online solution to all your problems with trusted Vedic astrology.
              </p>
            </div>
            <div>
              <h3>Popular Services</h3>
              <ul className="f-links">
                <li>
                  <a href="#services">Love Problem Solution</a>
                </li>
                <li>
                  <a href="#services">Love Marriage Problem</a>
                </li>
                <li>
                  <a href="#services">Lost Love Back Specialist</a>
                </li>
                <li>
                  <a href="#services">Family Problem</a>
                </li>
                <li>
                  <a href="#services">Relationship Problems</a>
                </li>
                <li>
                  <a href="#services">Breakup Problem</a>
                </li>
                <li>
                  <a href="#services">Delay in Marriage</a>
                </li>
                <li>
                  <a href="#services">Stop Extra Affairs</a>
                </li>
                <li>
                  <a href="#services">End Love Issues</a>
                </li>
              </ul>
            </div>
            <div className="f-contact-col">
              <div className="footer-ticker" aria-label="Astrology problems we help resolve">
                <div className="footer-ticker-track">
                  {FOOTER_PROBLEM_ITEMS.concat(FOOTER_PROBLEM_ITEMS).map((item, i) => (
                    <span key={i}>&#9679; {item}</span>
                  ))}
                </div>
              </div>
              <h3>Get in Touch</h3>
              <a href={PHONE_TEL} className="f-contact">
                <svg className="icon gold" aria-hidden="true">
                  <use href="#i-phone" />
                </svg>{' '}
                {PHONE_DISPLAY_SPACED}
              </a>
              <a href={generalWaUrl} {...waLinkProps} className="f-contact">
                <svg className="icon gold" aria-hidden="true">
                  <use href="#i-message-circle" />
                </svg>{' '}
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="f-bottom">
            <p className="disc">
              <strong>Disclaimer:</strong> Astrology consultations and Vedic remedies are provided for spiritual guidance and informational purposes only. Individual results may vary from person to person.
            </p>
            <p style={{ marginTop: '.75rem' }}>
              © <span id="year">{currentYear}</span> DivineAstrology. All rights reserved.
            </p>
          </div>
        </footer>

        <div className="sticky-cta">
          <a href={PHONE_TEL} className="bg-maroon">
            <svg className="icon" aria-hidden="true">
              <use href="#i-phone" />
            </svg>{' '}
            Call Now
          </a>
          <a href={generalWaUrl} {...waLinkProps} className="wa">
            <svg className="icon" aria-hidden="true">
              <use href="#i-message-circle" />
            </svg>{' '}
            WhatsApp
          </a>
        </div>

        <div className="float-btns">
          <a href={generalWaUrl} {...waLinkProps} aria-label="WhatsApp" className="wa">
            <svg className="icon" aria-hidden="true">
              <use href="#i-message-circle" />
            </svg>
          </a>
          <a href={PHONE_TEL} aria-label="Call" className="bg-maroon gold">
            <svg className="icon" aria-hidden="true">
              <use href="#i-phone" />
            </svg>
          </a>
        </div>

        {activeCert && (
          <div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            onClick={() => setActiveCert(null)}
          >
            <div className="cert-modal-in" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                &times;
              </button>
              <img
                src={activeCert.src}
                alt={activeCert.alt}
                width={activeCert.width}
                height={activeCert.height}
              />
              <div className="cert-modal-cap">
                <strong>{activeCert.title}</strong>
                <span>{activeCert.subtitle}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
