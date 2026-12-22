import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS, SCHOOL_CONFIG } from '../siteConfig';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-tangerine-ink">Why Families Near Us Choose Us</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-royal-blue">
              Local Personal Care vs. Large Impersonal Chains
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5">
            Choosing a first school is about trust and daily comfort. Here is how our
            neighborhood preschool near Sara Sanskruti approaches early years differently.
          </p>
        </div>

        {/* Desktop comparison table */}
        <div className="mt-10 hidden overflow-hidden rounded-[24px] bg-white shadow-sm md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-royal-blue/10">
                <th scope="col" className="w-[24%] px-7 py-5 text-sm font-semibold text-muted">
                  What Matters Most
                </th>
                <th
                  scope="col"
                  className="w-[40%] bg-royal-blue px-7 py-5 font-display text-lg font-bold text-white"
                >
                  {SCHOOL_CONFIG.name} · Kharabwadi
                </th>
                <th
                  scope="col"
                  className="w-[36%] px-7 py-5 font-display text-base font-semibold text-ink/75"
                >
                  Typical Large Preschool Chains
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, idx) => (
                <tr
                  key={row.topic}
                  className={idx !== COMPARISON_ROWS.length - 1 ? 'border-b border-royal-blue/10' : ''}
                >
                  <th
                    scope="row"
                    className="px-7 py-5 align-top font-display text-[15px] font-semibold text-ink"
                  >
                    {row.topic}
                  </th>
                  <td className="bg-royal-blue-soft/60 px-7 py-5 align-top text-[15px] leading-relaxed text-ink">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sunshine text-ink">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span>{row.ours}</span>
                    </div>
                  </td>
                  <td className="px-7 py-5 align-top text-sm leading-relaxed text-muted">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/5 text-muted">
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{row.typical}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.topic} className="overflow-hidden rounded-[20px] bg-white p-5 shadow-xs">
              <h3 className="font-display text-lg font-bold text-ink">{row.topic}</h3>

              <div className="mt-3 rounded-2xl bg-royal-blue-soft p-3.5">
                <p className="text-xs font-semibold text-royal-blue">{SCHOOL_CONFIG.name}</p>
                <div className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sunshine text-ink">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{row.ours}</span>
                </div>
              </div>

              <div className="mt-2.5 px-1">
                <p className="text-xs font-medium text-muted">Typical Large Chains</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{row.typical}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Gentle conversion prompt */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[24px] bg-royal-blue px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="font-display text-xl font-bold">
              Experience the classroom warmth in person.
            </h3>
            <p className="mt-1 text-sm text-white/85">
              Meet the teachers, explore the play area, and ask every question freely.
            </p>
          </div>
          <a
            href="#enquiry"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-sunshine px-6 py-2.5 text-sm font-bold text-ink transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
          >
            Schedule a Visit
          </a>
        </div>
      </div>
    </section>
  );
}
