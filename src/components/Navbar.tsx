import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { CadenceLogo } from './CadenceLogo';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'signup', plan?: string) => void;
}

const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-black/[0.06]'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#151517] rounded-md"
          aria-label="Cadence Home"
        >
          <CadenceLogo size={22} />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#57575e]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#151517] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#151517] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Auth & primary CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="text-[14px] font-medium text-[#57575e] hover:text-[#151517] transition-colors whitespace-nowrap shrink-0"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-full bg-[#151517] text-white px-5 py-2.5 text-[14px] font-medium hover:bg-[#2a2a2e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            Sign Up
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/10 text-[#151517] hover:bg-black/5 transition-colors"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] bg-white px-5 pb-6 pt-3 animate-modal">
          <nav className="flex flex-col divide-y divide-black/[0.05]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-[15px] font-medium text-[#151517]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
              className="rounded-full border border-black/15 py-2.5 text-[14px] font-medium text-[#151517]"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#151517] py-2.5 text-[14px] font-medium text-white"
            >
              Sign Up
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
