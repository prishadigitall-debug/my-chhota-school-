import { Facebook, Instagram, Youtube } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SCHOOL_CONFIG } from '../siteConfig';

const QUICK_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Campus Gallery', href: '#campus' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Book a Visit', href: '#enquiry' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-royal-blue-deep text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand + exact NAP */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 text-white">
              <BrandMark size="md" />
              <span className="font-display text-xl font-bold tracking-tight">
                {SCHOOL_CONFIG.name}
              </span>
            </a>

            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-white/85">
              {SCHOOL_CONFIG.name} | {SCHOOL_CONFIG.addressLine} |{' '}
              <a
                href={SCHOOL_CONFIG.phoneHref}
                className="font-semibold tabular-nums text-sunshine underline-offset-4 hover:underline"
              >
                {SCHOOL_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-sunshine">Quick Links</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-white/85">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social channels */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-sunshine">Connect With Us</h2>
            <p className="mt-3 text-sm text-white/80">
              Follow campus updates and celebration highlights.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="My Chhota School on Instagram"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-sunshine hover:text-ink"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Instagram
              </a>

              {SCHOOL_CONFIG.socials.facebook ? (
                <a
                  href={SCHOOL_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="My Chhota School on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-sunshine hover:text-ink"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="Facebook link slot — configure in siteConfig.ts"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/45"
                  aria-label="Facebook channel coming soon"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {SCHOOL_CONFIG.socials.youtube ? (
                <a
                  href={SCHOOL_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="My Chhota School on YouTube"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-sunshine hover:text-ink"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="YouTube link slot — configure in siteConfig.ts"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/45"
                  aria-label="YouTube channel coming soon"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
          <p>
            © {year} {SCHOOL_CONFIG.name}, Kharabwadi, Chakan. All rights reserved.
          </p>
          <p className="font-medium text-white/90">{SCHOOL_CONFIG.credit}</p>
        </div>
      </div>
    </footer>
  );
}
