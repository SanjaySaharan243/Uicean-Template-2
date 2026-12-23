import { useState } from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';
import { CadenceLogo } from './CadenceLogo';

interface FinalCtaAndFooterProps {
  onOpenAuth: (mode: 'login' | 'signup', plan?: string, prefillEmail?: string) => void;
}

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Live Timeline', href: '#workspace' },
      { label: 'The Problem', href: '#problem' },
      { label: 'Solution', href: '#solution' },
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    heading: 'Use Cases',
    links: [
      { label: 'Design Studios', href: '#reviews' },
      { label: 'Creative Agencies', href: '#reviews' },
      { label: 'Product Launches', href: '#how-it-works' },
      { label: 'Brand Campaigns', href: '#workspace' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Customer Reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Security Overview', href: '#faq' },
    ],
  },
];

export function FinalCtaAndFooter({ onOpenAuth }: FinalCtaAndFooterProps) {
  const [ctaEmail, setCtaEmail] = useState('');
  const [ctaError, setCtaError] = useState('');
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSubscribed, setNewsSubscribed] = useState(false);

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = ctaEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setCtaError('Please enter a valid work email address.');
      return;
    }
    setCtaError('');
    onOpenAuth('signup', 'Starter', trimmed);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return;
    setNewsSubscribed(true);
    setNewsEmail('');
  };

  return (
    <>
      {/* Final CTA Section matching anatomy glow block */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 bg-white">
        <div className="max-w-[1200px] mx-auto rounded-[28px] cta-final-glow px-6 sm:px-12 lg:px-16 py-14 sm:py-20 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#EFFF73] mb-3">
                Ready when your next launch is
              </p>
              <h2 className="text-[32px] sm:text-[46px] font-bold tracking-[-0.035em] leading-[1.06] text-balance">
                Bring your next project into focus today.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-white/75 max-w-[500px]">
                Set up your first living timeline in under a minute. Free forever for up to 3 active projects — no credit card needed.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleCtaSubmit}
                noValidate
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-[22px] p-5 sm:p-6"
              >
                <label
                  htmlFor="final-cta-email"
                  className="block text-[13px] font-medium text-white mb-2.5"
                >
                  Start with your work email
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="final-cta-email"
                    type="email"
                    value={ctaEmail}
                    onChange={(e) => {
                      setCtaEmail(e.target.value);
                      if (ctaError) setCtaError('');
                    }}
                    placeholder="you@studio.com"
                    className="flex-1 rounded-full bg-white text-[#151517] placeholder:text-[#787880] px-4 py-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#EFFF73]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EFFF73] text-[#151517] font-semibold px-5 py-3 text-[14px] hover:bg-[#e5f85b] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    Start Free
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {ctaError && (
                  <p className="mt-2 text-[12px] text-[#EFFF73]" role="alert">
                    {ctaError}
                  </p>
                )}
                <p className="mt-3 text-[12px] text-white/60">
                  Instant setup · Cancel anytime · Unlimited view-only client links
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Summary / Buildup */}
      <footer className="bg-[#FCFCFA] border-t border-black/[0.07] pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/[0.07]">
            {/* Brand + Trust summary */}
            <div className="md:col-span-4">
              <a href="#top" aria-label="Back to top">
                <CadenceLogo size={22} />
              </a>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#57575e] max-w-[290px]">
                Every file, note, conversation, and to-do organized on one calm calendar timeline.
              </p>
              <div className="mt-6 flex items-center gap-2 text-[12.5px] text-[#151517]">
                <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#151517] text-[#151517]" />
                  ))}
                </span>
                <span className="font-semibold tabular-nums">4.9 / 5</span>
                <span className="text-[#787880]">· 280+ verified reviews</span>
              </div>
              <p className="mt-1.5 text-[12px] text-[#787880]">
                Encrypted storage · SOC 2 Type II ready
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="md:col-span-5 grid grid-cols-3 gap-6">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[12.5px] font-semibold text-[#151517] mb-3.5">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[13px] text-[#57575e] hover:text-[#151517] transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="md:col-span-3">
              <h3 className="text-[12.5px] font-semibold text-[#151517] mb-3">
                Release Notes
              </h3>
              <p className="text-[13px] text-[#57575e] leading-relaxed mb-3.5">
                Occasional product dispatches for calm creative operations.
              </p>
              {newsSubscribed ? (
                <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#151517] bg-[#EEFF7A] px-3 py-2 rounded-lg">
                  <Check className="w-4 h-4" />
                  Subscribed to updates
                </p>
              ) : (
                <form onSubmit={handleNewsSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Newsletter email address"
                    className="flex-1 min-w-0 rounded-full border border-black/15 bg-white px-3.5 py-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#151517] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#2a2a2e] shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#787880]">
            <p>© {new Date().getFullYear()} Cadence Workspace Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#top" className="hover:text-[#151517] transition-colors">
                Privacy
              </a>
              <a href="#top" className="hover:text-[#151517] transition-colors">
                Terms
              </a>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="hover:text-[#151517] transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
