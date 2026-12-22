import { useState } from 'react';
import { SCHOOL_CONFIG } from '../siteConfig';

interface BrandMarkProps {
  /** Optional custom logo URL (e.g. "./assets/logo.png"). Falls back cleanly to the circular brand emblem. */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

export function BrandMark({ src, size = 'md' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={SCHOOL_CONFIG.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-full object-cover ring-2 ring-royal-blue/15`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={SCHOOL_CONFIG.name}
      className={`${SIZE_CLASSES[size]} shrink-0`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Circular Royal Blue emblem ring */}
      <circle cx="32" cy="32" r="30" fill="#0B4FA2" />
      <circle cx="32" cy="32" r="24" fill="#FFF9EB" />
      {/* Sunshine Yellow sun motif */}
      <circle cx="32" cy="24" r="9.5" fill="#FFC800" />
      <path
        d="M32 9.5v3M43.5 14l-2.1 2.1M47.5 24h-3M20.5 14l2.1 2.1M16.5 24h3"
        stroke="#F47B12"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Horizon rolling hills representing growth & care */}
      <path
        d="M11.5 39.5c5.5-5.2 12.2-6.8 20.5-3.2 8.2-3.6 15-2 20.5 3.2A23.8 23.8 0 0 1 32 56a23.8 23.8 0 0 1-20.5-16.5Z"
        fill="#0B4FA2"
      />
      {/* Tangerine Orange cheerful arc */}
      <path
        d="M16.5 43.2c4.5-3.2 9.8-3.8 15.5-1.2 5.7-2.6 11-2 15.5 1.2"
        stroke="#F47B12"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Open book / smile detail */}
      <path
        d="M22.5 47.2c3.2 2.4 6.4 3.4 9.5 3.4s6.3-1 9.5-3.4"
        stroke="#FFC800"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
