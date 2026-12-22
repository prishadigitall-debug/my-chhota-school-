import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SCHOOL_CONFIG } from '../siteConfig';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Campus', href: '#campus' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Visit', href: '#enquiry' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-royal-blue/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-royal-blue transition-opacity hover:opacity-90"
        >
          <BrandMark size="sm" />
          <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap sm:text-[1.2rem]">
            {SCHOOL_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[15px] font-medium text-ink transition-colors hover:text-royal-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#enquiry"
            className="hidden whitespace-nowrap shrink-0 rounded-full bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-royal-blue-deep active:translate-y-0 sm:inline-flex"
          >
            Book a Visit
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-royal-blue/15 text-royal-blue transition-colors hover:bg-royal-blue-soft md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-royal-blue/10 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-base font-medium text-ink transition-colors hover:bg-cream hover:text-royal-blue"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={handleLinkClick}
              className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-full bg-royal-blue px-6 text-base font-semibold text-white transition-colors hover:bg-royal-blue-deep"
            >
              Book a School Visit
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
