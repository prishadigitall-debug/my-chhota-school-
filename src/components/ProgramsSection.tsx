import { ArrowRight, Check } from 'lucide-react';
import { PROGRAMS, type ProgramName } from '../siteConfig';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramName) => void;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  return (
    <section id="programs" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-tangerine-ink">Early Learning Stages</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-royal-blue">
            Programs Designed Around How Young Children Grow
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Every classroom stage balances warmth, movement, and purposeful play—so children
            build comfort first and school readiness naturally.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-[24px] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Clean color top stripe echoing circular logo palette */}
              <div className={`h-2 w-full ${program.topBarClass}`} aria-hidden="true" />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-sm font-semibold tabular-nums text-muted">
                    {program.indexLabel}. {program.focusLine}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-royal-blue">
                  {program.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-muted">{program.ageRange}</p>

                <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
                  {program.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-royal-blue/10 pt-5">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${program.accentBgClass} ${program.accentTextClass}`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.name)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-royal-blue transition-colors duration-150 hover:bg-royal-blue hover:text-white"
                  >
                    {program.ctaLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
