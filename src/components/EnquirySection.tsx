import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import {
  buildEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  SCHOOL_CONFIG,
  type ProgramName,
} from '../siteConfig';

const VISIT_TIMES = [
  'Morning (9:30 AM – 11:00 AM)',
  'Late Morning (11:00 AM – 12:30 PM)',
  'Saturday Visit (10:00 AM – 1:00 PM)',
];

const PROGRAM_OPTIONS: ProgramName[] = ['Playgroup', 'Nursery', 'Kindergarten'];

interface EnquirySectionProps {
  selectedProgram: ProgramName;
  onProgramChange: (program: ProgramName) => void;
}

interface FormErrors {
  parentName?: string;
  childInfo?: string;
  phone?: string;
}

export function EnquirySection({ selectedProgram, onProgramChange }: EnquirySectionProps) {
  const [parentName, setParentName] = useState('');
  const [childInfo, setChildInfo] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState(VISIT_TIMES[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'saved' | 'skipped'>('idle');
  const [submittedData, setSubmittedData] = useState<{
    whatsappUrl: string;
    messageText: string;
    parentName: string;
    program: ProgramName;
    preferredTime: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (childInfo.trim().length < 2) {
      nextErrors.childInfo = 'Please share your child’s name and approximate age.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      parentName: parentName.trim(),
      childInfo: childInfo.trim(),
      program: selectedProgram,
      phone: phone.trim(),
      preferredTime,
    };

    // Optional Google Form / Apps Script webhook slot
    let status: 'saved' | 'skipped' = 'skipped';
    if (SCHOOL_CONFIG.googleScriptWebhookUrl) {
      try {
        await fetch(SCHOOL_CONFIG.googleScriptWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            submittedAt: new Date().toISOString(),
            source: 'My Chhota School Website',
          }),
        });
        status = 'saved';
      } catch {
        status = 'skipped';
      }
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl(payload);
    const messageText = buildEnquiryMessage(payload);

    setWebhookStatus(status);
    setSubmittedData({
      whatsappUrl,
      messageText,
      parentName: payload.parentName,
      program: payload.program,
      preferredTime: payload.preferredTime,
    });
    setIsSubmitting(false);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="enquiry" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-tangerine-ink">Admissions &amp; Campus Visits</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-royal-blue">
            Book a School Visit Near Sara Sanskruti
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Fill in your details below to prepare an instant WhatsApp message for our admission
            desk, or call us directly during morning school hours.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Enquiry Form */}
          <div className="flex flex-col rounded-[24px] bg-cream p-6 sm:p-8 lg:col-span-6">
            {submittedData ? (
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sunshine text-ink">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-royal-blue">
                    Your enquiry message is ready, {submittedData.parentName}
                  </h3>

                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    Tap below to send your pre-filled{' '}
                    <span className="font-semibold text-ink">{submittedData.program}</span> visit
                    request for <span className="font-semibold text-ink">{submittedData.preferredTime}</span>{' '}
                    on WhatsApp.
                  </p>

                  {webhookStatus === 'saved' && (
                    <p className="mt-2 text-xs font-medium text-royal-blue">
                      Your details were also logged with our admission desk.
                    </p>
                  )}

                  <pre className="mt-5 whitespace-pre-wrap rounded-[16px] bg-white p-4 font-sans text-xs leading-relaxed text-ink/90 shadow-xs">
                    {submittedData.messageText}
                  </pre>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-royal-blue-deep"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send on WhatsApp Now
                  </a>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-royal-blue/20 bg-white px-4 text-sm font-semibold text-royal-blue transition-colors hover:bg-royal-blue-soft"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {copied ? 'Message Copied' : 'Copy Message'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 text-sm font-semibold text-ink/80 transition-colors hover:bg-white"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col gap-5">
                <div>
                  <label htmlFor="parent-name" className="block text-sm font-semibold text-ink">
                    Parent Name
                  </label>
                  <input
                    id="parent-name"
                    name="parentName"
                    type="text"
                    required
                    value={parentName}
                    onChange={(event) => setParentName(event.target.value)}
                    placeholder="e.g. Sneha Kulkarni"
                    aria-invalid={Boolean(errors.parentName)}
                    className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-royal-blue/15 bg-white px-4 text-[15px] text-ink placeholder:text-muted/65 transition-colors focus:border-royal-blue focus:outline-none"
                  />
                  {errors.parentName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B3261E]">
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="child-info" className="block text-sm font-semibold text-ink">
                    Child Name / Age
                  </label>
                  <input
                    id="child-info"
                    name="childInfo"
                    type="text"
                    required
                    value={childInfo}
                    onChange={(event) => setChildInfo(event.target.value)}
                    placeholder="e.g. Aarav, 2.5 years"
                    aria-invalid={Boolean(errors.childInfo)}
                    className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-royal-blue/15 bg-white px-4 text-[15px] text-ink placeholder:text-muted/65 transition-colors focus:border-royal-blue focus:outline-none"
                  />
                  {errors.childInfo && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B3261E]">
                      {errors.childInfo}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-ink">Program</span>
                  <div
                    role="radiogroup"
                    aria-label="Select Program"
                    className="mt-1.5 grid grid-cols-3 gap-2"
                  >
                    {PROGRAM_OPTIONS.map((option) => {
                      const active = selectedProgram === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onProgramChange(option)}
                          className={`min-h-[44px] rounded-full px-2 text-sm font-semibold transition-all duration-150 ${
                            active
                              ? 'bg-royal-blue text-white shadow-xs'
                              : 'border border-royal-blue/15 bg-white text-ink hover:border-royal-blue/40'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone-number" className="block text-sm font-semibold text-ink">
                    Phone Number
                  </label>
                  <input
                    id="phone-number"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="e.g. 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-royal-blue/15 bg-white px-4 text-[15px] tabular-nums text-ink placeholder:text-muted/65 transition-colors focus:border-royal-blue focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B3261E]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="visit-time" className="block text-sm font-semibold text-ink">
                    Preferred Visit Time
                  </label>
                  <select
                    id="visit-time"
                    name="preferredTime"
                    value={preferredTime}
                    onChange={(event) => setPreferredTime(event.target.value)}
                    className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-royal-blue/15 bg-white px-4 text-[15px] text-ink transition-colors focus:border-royal-blue focus:outline-none"
                  >
                    {VISIT_TIMES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-auto pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-tangerine px-6 py-3 text-[15px] font-bold text-ink shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#e5700c] active:translate-y-0 disabled:opacity-60"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {isSubmitting ? 'Preparing Message...' : 'Send Enquiry on WhatsApp'}
                  </button>
                  <p className="mt-2.5 text-center text-xs text-muted">
                    No spam calls. You review the message before sending it on WhatsApp.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right column: Exact NAP + Google Map embed */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-[24px] border border-royal-blue/10 bg-white p-6 shadow-xs sm:p-7">
              <h3 className="font-display text-xl font-bold text-royal-blue">
                {SCHOOL_CONFIG.name}
              </h3>

              <div className="mt-4 space-y-3.5 text-[15px] text-ink">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-tangerine-ink" aria-hidden="true" />
                  <p className="leading-relaxed">
                    {SCHOOL_CONFIG.addressLine}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-royal-blue" aria-hidden="true" />
                  <a
                    href={SCHOOL_CONFIG.phoneHref}
                    className="font-semibold tabular-nums text-royal-blue underline-offset-4 hover:underline"
                  >
                    {SCHOOL_CONFIG.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                  <p className="text-sm text-muted">{SCHOOL_CONFIG.visitHours}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-royal-blue/10 pt-5">
                <a
                  href={SCHOOL_CONFIG.phoneHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-royal-blue-soft px-5 text-sm font-semibold text-royal-blue transition-colors hover:bg-royal-blue hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Admission Desk
                </a>
                <a
                  href={SCHOOL_CONFIG.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold text-ink/80 underline-offset-4 hover:text-royal-blue hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Responsive Google Map embed iframe for Kharabwadi, Chakan */}
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-[24px] bg-cream shadow-sm">
              <iframe
                src={SCHOOL_CONFIG.mapEmbedUrl}
                title="My Chhota School location map near Sara Sanskruti, Kharabwadi, Chakan"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
