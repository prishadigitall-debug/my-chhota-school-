import { ArrowDownRight, Check } from 'lucide-react';
import { SCHOOL_CONFIG } from '../siteConfig';

export function PrincipalSection() {
  const { photoUrl, name, designation, welcomeMessage, values } = SCHOOL_CONFIG.principal;
  const hasApprovedIdentity = Boolean(name.trim() || designation.trim());

  return (
    <section id="about" className="bg-white pt-16 sm:pt-20 lg:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] bg-cream p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Genuine school office photograph */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] bg-white shadow-sm">
              <img
                src={photoUrl}
                alt={
                  name.trim()
                    ? `${name}, ${designation || 'Principal'} of ${SCHOOL_CONFIG.name}`
                    : `School leadership at the ${SCHOOL_CONFIG.name} office in ${SCHOOL_CONFIG.shortLocation}`
                }
                referrerPolicy="no-referrer"
                className="aspect-[4/4.2] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Leadership & school motto */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-tangerine-ink">
              About Our School · {SCHOOL_CONFIG.shortLocation}
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-royal-blue">
              Guided by Personal Care Every Day
            </h2>

            {welcomeMessage.trim() ? (
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink/90">
                {welcomeMessage}
              </p>
            ) : (
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted">
                We welcome parents to visit the school office near Sara Sanskruti in person,
                walk through our classrooms, and discuss your child’s comfort, daily routine,
                and readiness directly with our team.
              </p>
            )}

            {hasApprovedIdentity && (
              <div className="mt-5 border-t border-royal-blue/10 pt-4">
                {name.trim() && (
                  <p className="font-display text-lg font-bold text-ink">{name}</p>
                )}
                {designation.trim() && (
                  <p className="text-sm font-medium text-muted">
                    {designation} · {SCHOOL_CONFIG.name}
                  </p>
                )}
              </div>
            )}

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-ink shadow-xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sunshine text-ink">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#enquiry"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-blue-deep"
              >
                Plan an Office Visit
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-xs font-medium text-muted">{SCHOOL_CONFIG.visitHours}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
