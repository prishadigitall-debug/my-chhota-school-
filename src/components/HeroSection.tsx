import { useState } from 'react';
import { ArrowDownRight, MessageCircle, ShieldCheck, HeartHandshake, Clock } from 'lucide-react';
import { SCHOOL_CONFIG, TRUST_PILLARS } from '../siteConfig';

const PILLAR_ICONS = [Clock, ShieldCheck, HeartHandshake];

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="relative overflow-x-clip bg-white">
      {/* Subtle warm cream decorative sweep in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-0 hidden h-[540px] w-[42%] rounded-bl-[96px] bg-cream lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Asymmetric 2-column balanced split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left copy column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-tangerine-ink">
              {SCHOOL_CONFIG.shortLocation}
              <span aria-hidden="true" className="mx-2 text-royal-blue/35">
                ·
              </span>
              Near Sara Sanskruti
            </p>

            <h1 className="mt-3 text-[clamp(2.15rem,4.4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-royal-blue">
              Caring Early Childhood Education in Kharabwadi, Chakan
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg">
              Safe classrooms, activity-led learning, and personal attention for Playgroup,
              Nursery, and Kindergarten admissions near Sara Sanskruti.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#enquiry"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal-blue px-7 py-3 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-royal-blue-deep hover:shadow-md active:translate-y-0"
              >
                Book a School Visit
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SCHOOL_CONFIG.whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-tangerine/35 bg-cream px-6 py-3 text-[15px] font-semibold text-ink transition-all duration-150 hover:-translate-y-0.5 hover:border-tangerine hover:bg-tangerine-soft active:translate-y-0"
              >
                <MessageCircle className="h-4 w-4 text-tangerine-ink" aria-hidden="true" />
                WhatsApp Admission Desk
              </a>
            </div>

            <p className="mt-6 text-sm text-muted">
              Admissions open for Playgroup, Nursery &amp; Kindergarten
              <span aria-hidden="true" className="mx-2 text-royal-blue/30">
                ·
              </span>
              <a
                href={SCHOOL_CONFIG.phoneHref}
                className="font-semibold text-royal-blue underline-offset-4 hover:underline tabular-nums"
              >
                {SCHOOL_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Right visual column */}
          <div className="relative lg:col-span-6">
            {/* Soft Sunshine Yellow geometric accent behind photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-3 h-28 w-28 rounded-[28px] bg-sunshine/85 sm:-bottom-4 sm:-left-4 sm:h-36 sm:w-36"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 rounded-full bg-tangerine/20"
            />

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-cream shadow-lg lg:aspect-auto lg:h-full lg:min-h-[390px]">
              {!heroImgFailed ? (
                <img
                  src={SCHOOL_CONFIG.assets.heroImage}
                  alt="Warm sunlit preschool classroom with children enjoying wooden block play alongside a caring teacher"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-royal-blue-soft via-cream to-sunshine-soft p-8 text-center">
                  <div className="h-16 w-16 rounded-full bg-sunshine" />
                  <p className="mt-4 font-display text-xl font-bold text-royal-blue">
                    {SCHOOL_CONFIG.name}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Campus photo slot ({SCHOOL_CONFIG.assets.heroSlotPath})
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width parent trust strip below hero split */}
        <div className="mt-12 rounded-[24px] bg-cream p-6 sm:mt-16 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 md:border-r md:border-royal-blue/10 md:pr-6 md:last:border-r-0 md:last:pr-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-royal-blue shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-ink">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
