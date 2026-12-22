import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Play,
  Sun,
  X,
} from 'lucide-react';
import {
  DAILY_RHYTHM,
  GALLERY_ITEMS,
  SCHOOL_CONFIG,
  type GalleryCategory,
} from '../siteConfig';

const FILTER_OPTIONS: GalleryCategory[] = ['All', 'Classroom', 'Creative', 'Outdoor'];

const TOUR_HIGHLIGHTS = [
  'Walk through the sunlit Playgroup, Nursery, and Kindergarten spaces.',
  'See age-appropriate toys, washroom hygiene setup, and safe flooring firsthand.',
  'Speak directly with teachers about settling-in routines and batch timings.',
];

export function CampusGallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const photoItems = filteredItems.filter((item) => item.imageSrc && !failedImages[item.id]);

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((current) => {
      if (current === null || photoItems.length === 0) return null;
      return (current - 1 + photoItems.length) % photoItems.length;
    });
  };

  const showNext = () => {
    setLightboxIndex((current) => {
      if (current === null || photoItems.length === 0) return null;
      return (current + 1) % photoItems.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleOpenPhoto = (itemId: string) => {
    const idx = photoItems.findIndex((item) => item.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const currentLightboxItem =
    lightboxIndex !== null && photoItems[lightboxIndex] ? photoItems[lightboxIndex] : null;

  return (
    <section id="campus" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading + interactive filter tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-tangerine-ink">Inside the Preschool</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-royal-blue">
              Everyday Learning Moments
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              A glimpse into the hands-on play, storytelling, art, and guided movement that shape
              our mornings. Visit in person to explore the campus with your child.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter learning moments"
            className="inline-flex w-fit items-center gap-1 rounded-full bg-cream p-1"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-royal-blue text-white shadow-xs'
                      : 'text-ink/80 hover:text-royal-blue'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6-slot gallery grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const hasLivePhoto = Boolean(item.imageSrc && !failedImages[item.id]);

            if (!hasLivePhoto) {
              // Intentional editorial Daily Routine showcase card for slot 6
              return (
                <div
                  key={item.id}
                  className="flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[24px] bg-royal-blue p-6 text-white shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-sunshine">
                      {item.momentLabel}
                    </span>
                    <Sun className="h-5 w-5 text-sunshine" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {DAILY_RHYTHM.map((step) => (
                      <div key={step.time} className="border-t border-white/15 pt-1.5">
                        <p className="font-display text-xs font-bold text-sunshine">{step.time}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-white/85">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-white/75">
                    Predictable routines help little learners settle with confidence.
                  </p>
                </div>
              );
            }

            return (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => handleOpenPhoto(item.id)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-cream text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  aria-label={`View larger photo: ${item.caption}`}
                >
                  <img
                    src={item.imageSrc ?? ''}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [item.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-xs font-medium text-sunshine">
                      {item.momentLabel}
                      <span aria-hidden="true" className="mx-1.5 text-white/60">
                        ·
                      </span>
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug">{item.caption}</p>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>

        {/* Representative caption note for honesty */}
        <p className="mt-4 text-xs text-muted">
          Representative early-learning visuals shown. Real classroom photos are shared during your
          in-person school visit and on our Instagram page.
        </p>

        {/* Campus Video / Reel Embed Slot */}
        <div className="mt-14 grid items-center gap-8 rounded-[24px] bg-cream p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-tangerine-ink">Campus Walkthrough &amp; Reels</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-royal-blue sm:text-3xl">
              See Real Celebrations &amp; Classroom Energy
            </h3>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">
              Follow daily themes, festival celebrations, and activity glimpses from Kharabwadi,
              Chakan on our Instagram channel before you visit.
            </p>

            <ul className="mt-6 space-y-3 border-t border-royal-blue/10 pt-5">
              {TOUR_HIGHLIGHTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tangerine"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-blue-deep"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Visit Instagram Reels
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold text-royal-blue underline-offset-4 transition-colors hover:underline"
              >
                Book a Live Tour
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            {SCHOOL_CONFIG.campusReelEmbedUrl ? (
              <div className="mx-auto aspect-[9/16] max-w-[300px] overflow-hidden rounded-[24px] bg-ink shadow-md">
                <iframe
                  src={SCHOOL_CONFIG.campusReelEmbedUrl}
                  title="My Chhota School Campus Video Tour"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <a
                href={SCHOOL_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mx-auto flex aspect-[4/3] max-w-[400px] flex-col items-center justify-center overflow-hidden rounded-[24px] bg-royal-blue p-8 text-center text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 lg:aspect-[4/5]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sunshine/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-tangerine/35"
                />

                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-sunshine text-ink shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-7 w-7 fill-ink" aria-hidden="true" />
                </div>

                <p className="relative mt-5 font-display text-xl font-bold">
                  Campus Reel &amp; Video Slot
                </p>
                <p className="relative mt-2 max-w-[26ch] text-sm leading-relaxed text-white/85">
                  Watch classroom moments and activity highlights on{' '}
                  <span className="font-semibold text-sunshine">@mychhotaschoolchakan</span>.
                </p>
                <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline underline-offset-4">
                  Open on Instagram
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {currentLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxItem.caption}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[24px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-royal-blue/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold text-royal-blue">
                  {currentLightboxItem.momentLabel}
                </p>
                <p className="truncate text-xs text-muted">{currentLightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-royal-blue hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] bg-cream">
              <img
                src={currentLightboxItem.imageSrc ?? ''}
                alt={currentLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />

              {photoItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-royal-blue shadow-md transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-royal-blue shadow-md transition-transform hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-3 text-xs text-muted">
              <span>{currentLightboxItem.category}</span>
              <span className="tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {photoItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
