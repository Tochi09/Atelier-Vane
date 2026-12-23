import { FormEvent, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  InquiryRouteState,
  SERVICE_TIERS,
  STUDIO_OFFICES,
  ServiceTierId,
  Typology,
} from '../data/studioData';
import { EASE_ARCHITECTURAL, MaskedLine, StoneReveal } from '../components/MotionPrimitives';

const TYPOLOGIES: Typology[] = ['Residential', 'Hospitality', 'Cultural & Retail'];

const START_WINDOWS = [
  'Within 3 months',
  '3–6 months',
  '6–12 months',
  'Exploratory / Site acquisition',
];

function getTypology(value: string | null): Typology | undefined {
  return TYPOLOGIES.find((typology) => typology.toLowerCase() === value?.trim().toLowerCase());
}

function getArea(value: string | null): number | undefined {
  if (!value?.trim()) return undefined;
  const area = Number(value);
  return Number.isFinite(area) && area >= 40 && area <= 5000 ? area : undefined;
}

function getServiceTier(value: string | null): ServiceTierId | undefined {
  const normalizedValue = value?.trim().toLowerCase();
  return SERVICE_TIERS.find(
    (tier) =>
      tier.id === normalizedValue || tier.label.toLowerCase() === normalizedValue
  )?.id;
}

const PROTOCOL_STEPS = [
  {
    num: '01',
    title: 'Brief Review',
    timing: 'Within 3 business days',
    detail: 'Our directors review your site context, programme, and indicative floor area.',
  },
  {
    num: '02',
    title: 'Studio Conversation',
    timing: 'Week 1–2',
    detail: 'A 45-minute conversation in person or via video to discuss aspirations and constraints.',
  },
  {
    num: '03',
    title: 'Site & Feasibility Walk',
    timing: 'Week 2–3',
    detail: 'Initial light, access, and planning walkthrough for properties across London, Lisbon, or Lagos.',
  },
  {
    num: '04',
    title: 'Fee & Programme Proposal',
    timing: 'Week 3–4',
    detail: 'A written scope letter detailing stages, deliverables, consultant team, and fixed fee schedule.',
  },
];

interface FormValues {
  name: string;
  email: string;
  organization: string;
  siteLocation: string;
  typology: Typology;
  areaSqm: string;
  tier: ServiceTierId;
  startWindow: string;
  notes: string;
}

export function InquirePage() {
  const location = useLocation();
  const routeState = (location.state as InquiryRouteState | null) ?? null;
  const query = new URLSearchParams(location.search);
  const initialTypology =
    routeState?.typology ?? getTypology(query.get('typology')) ?? 'Residential';
  const initialArea =
    routeState?.areaSqm ??
    routeState?.area ??
    getArea(query.get('area') ?? query.get('areaSqm')) ??
    380;
  const initialTier =
    routeState?.tier ?? routeState?.scope ?? getServiceTier(query.get('scope')) ?? 'full';
  const hasPrefill = Boolean(
    routeState ||
      getTypology(query.get('typology')) ||
      getArea(query.get('area') ?? query.get('areaSqm')) !== undefined ||
      getServiceTier(query.get('scope'))
  );
  const initialContext: InquiryRouteState | null = hasPrefill
    ? {
        ...routeState,
        source: routeState?.source ?? 'estimator',
        typology: initialTypology,
        areaSqm: initialArea,
        tier: initialTier,
        tierLabel:
          routeState?.tierLabel ??
          SERVICE_TIERS.find((serviceTier) => serviceTier.id === initialTier)?.label,
      }
    : null;

  const [attachedContext, setAttachedContext] =
    useState<InquiryRouteState | null>(initialContext);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const [form, setForm] = useState<FormValues>({
    name: '',
    email: '',
    organization: '',
    siteLocation: '',
    typology: initialTypology,
    areaSqm: String(initialArea),
    tier: initialTier,
    startWindow: START_WINDOWS[1],
    notes: routeState?.referenceProject
      ? `Following our review of ${routeState.referenceProject} (${routeState.referenceFig}), we would like to discuss a commission with a similar calm material language.`
      : '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.siteLocation.trim()) {
      setErrorMessage('Please provide your name, email address, and project location.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setErrorMessage('');
    const refNumber = `AV-${new Date().getFullYear()}-${String(
      Math.floor(210 + ((form.name.length * 37 + Number(form.areaSqm || 200)) % 760))
    )}`;
    setSubmittedRef(refNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setAttachedContext(null);
    setErrorMessage('');
    setForm({
      name: '',
      email: '',
      organization: '',
      siteLocation: '',
      typology: 'Residential',
      areaSqm: '380',
      tier: 'full',
      startWindow: START_WINDOWS[1],
      notes: '',
    });
  };

  const selectedTierLabel =
    SERVICE_TIERS.find((t) => t.id === form.tier)?.label ?? 'Full Architectural Scope';

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-12 md:pt-16 pb-24">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DCD6CA]">
        <div className="lg:col-span-6">
          <StoneReveal immediate y={10} delay={0.04}>
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-3">
              New Commissions
            </p>
          </StoneReveal>
          <h1 className="font-serif text-[44px] md:text-[58px] leading-[1.03] tracking-[-0.02em] text-[#1C1A17]">
            <MaskedLine delay={0.08}>Begin a conversation</MaskedLine>
          </h1>
        </div>
        <StoneReveal immediate y={14} delay={0.18} className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end">
          <p className="text-[15px] leading-[1.7] text-[#5C564D] max-w-[52ch]">
            We accept six to eight new residential, hospitality, and cultural commissions each year. Share the outlines of your site below and a studio director will respond personally.
          </p>
        </StoneReveal>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left: Animated Intake Form / Confirmation Folio */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {submittedRef ? (
              <motion.div
                key="confirmation-folio"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
                className="border border-[#DCD6CA] bg-[#FAF8F4] p-8 md:p-12 space-y-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CA] pb-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-[12px] text-[#9E5A3C]">
                      <Check className="w-4 h-4" strokeWidth={1.75} />
                      <span>Commission brief received</span>
                    </div>
                    <h2 className="font-serif text-[34px] md:text-[42px] leading-[1.08] text-[#1C1A17]">
                      Thank you, {form.name.split(' ')[0]}.
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[11px] tracking-[0.06em] text-[#5C564D]">Reference</p>
                    <p className="mt-1 text-[14px] font-medium text-[#1C1A17] tabular-nums">
                      {submittedRef}
                    </p>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.72] text-[#5C564D] max-w-[56ch]">
                  Your commission outline has been logged for review by our studio directors. You will receive a personal response at{' '}
                  <span className="text-[#1C1A17]">{form.email}</span> within three business days to arrange an introductory studio conversation.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-[#DCD6CA] py-6 text-[14px]">
                  <div>
                    <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Site / City</dt>
                    <dd className="mt-1 text-[#1C1A17]">{form.siteLocation}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Typology</dt>
                    <dd className="mt-1 text-[#1C1A17]">{form.typology}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">
                      Indicative Area
                    </dt>
                    <dd className="mt-1 text-[#1C1A17] tabular-nums">{form.areaSqm} m²</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Scope Tier</dt>
                    <dd className="mt-1 text-[#1C1A17]">{selectedTierLabel}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    to="/works"
                    className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium hover:bg-[#9E5A3C] transition-colors"
                  >
                    <span>Return to selected works</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-2 text-[13px] text-[#5C564D] border-b border-[#DCD6CA] hover:text-[#1C1A17] hover:border-[#1C1A17] transition-colors"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="inquiry-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8"
              >
                {/* Pre-selected scope context passed from / or /works */}
                <AnimatePresence>
                  {attachedContext && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                      transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
                      className="border border-[#DCD6CA] bg-[#EDE8DE]/60 p-5 flex items-start justify-between gap-4 overflow-hidden"
                    >
                      <div className="space-y-1.5 text-[13px]">
                        <p className="text-[11px] tracking-[0.06em] text-[#9E5A3C]">
                          {attachedContext.source === 'estimator'
                            ? 'Attached Scope Estimate'
                            : 'Attached Reference Commission'}
                        </p>
                        <p className="text-[#1C1A17] leading-[1.55] tabular-nums">
                          {attachedContext.referenceProject ? (
                            <>
                              Similar to{' '}
                              <span className="font-medium">
                                {attachedContext.referenceProject}
                              </span>{' '}
                              ({attachedContext.referenceFig}) · {attachedContext.typology} ·{' '}
                              {attachedContext.areaSqm} m²
                            </>
                          ) : (
                            <>
                              {attachedContext.typology} · {attachedContext.areaSqm} m² ·{' '}
                              {attachedContext.tierLabel}
                              {attachedContext.estimatedWeeks &&
                                ` · ${attachedContext.estimatedWeeks}`}
                              {attachedContext.estimatedFeeRange &&
                                ` · Est. ${attachedContext.estimatedFeeRange}`}
                            </>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachedContext(null)}
                        aria-label="Clear attached scope summary"
                        className="p-1 text-[#5C564D] hover:text-[#1C1A17] transition-colors shrink-0"
                      >
                        <X className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {errorMessage && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="border border-[#9E5A3C] bg-[#9E5A3C]/8 px-4 py-3 text-[13px] text-[#7E452C]"
                    >
                      {errorMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="inquire-name" className="block text-[12px] text-[#5C564D]">
                      Full name <span className="text-[#9E5A3C]">*</span>
                    </label>
                    <input
                      id="inquire-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Clara Mendes"
                      className="w-full bg-transparent border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] placeholder:text-[#5C564D]/50 focus:border-[#1C1A17] transition-colors rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="inquire-email" className="block text-[12px] text-[#5C564D]">
                      Email address <span className="text-[#9E5A3C]">*</span>
                    </label>
                    <input
                      id="inquire-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="clara@example.com"
                      className="w-full bg-transparent border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] placeholder:text-[#5C564D]/50 focus:border-[#1C1A17] transition-colors rounded-none"
                    />
                  </div>
                </div>

                {/* Row 2: Client/Org & Site Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="inquire-org" className="block text-[12px] text-[#5C564D]">
                      Private client or organization
                    </label>
                    <input
                      id="inquire-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Private commission / Studio / Fund"
                      className="w-full bg-transparent border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] placeholder:text-[#5C564D]/50 focus:border-[#1C1A17] transition-colors rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="inquire-location" className="block text-[12px] text-[#5C564D]">
                      Site location / City <span className="text-[#9E5A3C]">*</span>
                    </label>
                    <input
                      id="inquire-location"
                      type="text"
                      required
                      value={form.siteLocation}
                      onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                      placeholder="e.g. Comporta, Portugal"
                      className="w-full bg-transparent border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] placeholder:text-[#5C564D]/50 focus:border-[#1C1A17] transition-colors rounded-none"
                    />
                  </div>
                </div>

                {/* Row 3: Typology & Area */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="inquire-typology" className="block text-[12px] text-[#5C564D]">
                      Project typology
                    </label>
                    <select
                      id="inquire-typology"
                      value={form.typology}
                      onChange={(e) => setForm({ ...form, typology: e.target.value as Typology })}
                      className="w-full bg-[#F5F2EB] border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] focus:border-[#1C1A17] transition-colors rounded-none"
                    >
                      {TYPOLOGIES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="inquire-area" className="block text-[12px] text-[#5C564D]">
                      Approximate floor area (m²)
                    </label>
                    <input
                      id="inquire-area"
                      type="number"
                      min={40}
                      max={5000}
                      step={10}
                      value={form.areaSqm}
                      onChange={(e) => setForm({ ...form, areaSqm: e.target.value })}
                      className="w-full bg-transparent border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] tabular-nums focus:border-[#1C1A17] transition-colors rounded-none"
                    />
                  </div>
                </div>

                {/* Row 4: Service Tier & Start Window */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="inquire-tier" className="block text-[12px] text-[#5C564D]">
                      Intended service scope
                    </label>
                    <select
                      id="inquire-tier"
                      value={form.tier}
                      onChange={(e) => setForm({ ...form, tier: e.target.value as ServiceTierId })}
                      className="w-full bg-[#F5F2EB] border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] focus:border-[#1C1A17] transition-colors rounded-none"
                    >
                      {SERVICE_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="inquire-start" className="block text-[12px] text-[#5C564D]">
                      Target commencement
                    </label>
                    <select
                      id="inquire-start"
                      value={form.startWindow}
                      onChange={(e) => setForm({ ...form, startWindow: e.target.value })}
                      className="w-full bg-[#F5F2EB] border-b border-[#C4BCAE] py-2.5 text-[15px] text-[#1C1A17] focus:border-[#1C1A17] transition-colors rounded-none"
                    >
                      {START_WINDOWS.map((windowLabel) => (
                        <option key={windowLabel} value={windowLabel}>
                          {windowLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-2">
                  <label htmlFor="inquire-notes" className="block text-[12px] text-[#5C564D]">
                    Project brief &amp; spatial aspirations
                  </label>
                  <textarea
                    id="inquire-notes"
                    rows={5}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Describe the existing structure or land, key spatial priorities, heritage context, and any guiding material notes."
                    className="w-full bg-transparent border border-[#C4BCAE] p-4 text-[15px] leading-[1.6] text-[#1C1A17] placeholder:text-[#5C564D]/50 focus:border-[#1C1A17] transition-colors rounded-none resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-5">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium tracking-[0.02em] hover:bg-[#9E5A3C] transition-colors"
                  >
                    <span>Submit commission inquiry</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </button>
                  <span className="text-[12px] text-[#5C564D]">
                    Confidential review within 3 business days.
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Sticky Consultation Protocol Sidebar */}
        <aside className="lg:col-span-4 lg:col-start-9 lg:sticky lg:top-[96px] space-y-10 border-t lg:border-t-0 lg:border-l border-[#DCD6CA] pt-10 lg:pt-0 lg:pl-12">
          <StoneReveal immediate y={12} delay={0.12} className="space-y-3">
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C]">
              Consultation Protocol
            </p>
            <h2 className="font-serif text-[30px] leading-[1.12] text-[#1C1A17]">
              How new inquiries progress
            </h2>
          </StoneReveal>

          <ol className="border-t border-[#DCD6CA] divide-y divide-[#DCD6CA]">
            {PROTOCOL_STEPS.map((step, idx) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.16 + idx * 0.07,
                  duration: 0.45,
                  ease: EASE_ARCHITECTURAL,
                }}
                className="py-5 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[14px] font-medium text-[#1C1A17]">
                    <span className="text-[12px] text-[#9E5A3C] tabular-nums mr-2.5">
                      {step.num}
                    </span>
                    {step.title}
                  </span>
                  <span className="text-[11px] text-[#5C564D] tabular-nums whitespace-nowrap">
                    {step.timing}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.6] text-[#5C564D] pl-6">
                  {step.detail}
                </p>
              </motion.li>
            ))}
          </ol>

          <StoneReveal immediate y={10} delay={0.44} className="pt-2 space-y-3">
            <p className="text-[11px] tracking-[0.06em] text-[#5C564D]">
              Direct Studio Desks
            </p>
            <div className="space-y-2.5 text-[13px]">
              {STUDIO_OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="flex items-baseline justify-between gap-4 border-b border-[#DCD6CA] pb-2"
                >
                  <span className="text-[#1C1A17]">{office.city}</span>
                  <a
                    href={`mailto:${office.email}`}
                    className="text-[#5C564D] hover:text-[#9E5A3C] transition-colors truncate"
                  >
                    {office.email}
                  </a>
                </div>
              ))}
            </div>
          </StoneReveal>
        </aside>
      </div>
    </div>
  );
}
