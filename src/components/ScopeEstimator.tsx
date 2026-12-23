import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  InquiryRouteState,
  SERVICE_TIERS,
  ServiceTierId,
  Typology,
  estimateScope,
  formatCurrencyGbp,
} from '../data/studioData';
import { EASE_ARCHITECTURAL, HairlineRule, StoneReveal } from './MotionPrimitives';

const TYPOLOGIES: Typology[] = ['Residential', 'Hospitality', 'Cultural & Retail'];
const PHASE_COLORS = ['#1C1A17', '#5C564D', '#9E5A3C', '#C4BCAE'];

export function ScopeEstimator() {
  const navigate = useNavigate();
  const [typology, setTypology] = useState<Typology>('Residential');
  const [areaSqm, setAreaSqm] = useState<number>(380);
  const [tierId, setTierId] = useState<ServiceTierId>('full');

  const estimate = useMemo(
    () => estimateScope(typology, areaSqm, tierId),
    [typology, areaSqm, tierId]
  );

  const totalBarWeeks = Math.max(
    1,
    estimate.phases.reduce((acc, p) => acc + p.weeks, 0)
  );

  const handleCarryToInquiry = () => {
    const state: InquiryRouteState = {
      source: 'estimator',
      typology: estimate.typology,
      area: estimate.areaSqm,
      areaSqm: estimate.areaSqm,
      scope: estimate.tier,
      tier: estimate.tier,
      tierLabel: estimate.tierLabel,
      estimatedWeeks: `${estimate.totalWeeksMin}–${estimate.totalWeeksMax} weeks`,
      estimatedFeeRange: `${formatCurrencyGbp(estimate.feeMinGbp)} – ${formatCurrencyGbp(
        estimate.feeMaxGbp
      )}`,
    };
    navigate('/inquire', { state });
  };

  return (
    <section
      id="estimator"
      className="bg-[#EDE8DE]/45"
      aria-labelledby="estimator-heading"
    >
      <HairlineRule />
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-20 lg:py-28">
        {/* Heading row */}
        <StoneReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DCD6CA]">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-3">
              Commission Planning Tool
            </p>
            <h2
              id="estimator-heading"
              className="font-serif text-[36px] md:text-[46px] leading-[1.06] tracking-[-0.015em] text-[#1C1A17]"
            >
              Scope &amp; timeline estimator
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[15px] leading-[1.68] text-[#5C564D] max-w-[58ch]">
              Configure your typology, approximate gross internal area, and preferred level of studio involvement to preview indicative programme durations and design fee bands before our initial conversation.
            </p>
          </div>
        </StoneReveal>

        {/* Interactive grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 items-start">
          {/* Controls column */}
          <StoneReveal delay={0.08} className="lg:col-span-6 space-y-10">
            {/* Typology with sliding charcoal highlight */}
            <fieldset className="space-y-3">
              <legend className="text-[12px] font-medium tracking-[0.04em] text-[#5C564D]">
                01. Project Typology
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#DCD6CA] divide-y sm:divide-y-0 sm:divide-x divide-[#DCD6CA] bg-[#F5F2EB]">
                {TYPOLOGIES.map((item) => {
                  const active = typology === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTypology(item)}
                      aria-pressed={active}
                      className={`relative px-4 py-3.5 text-[13px] text-center transition-colors duration-200 whitespace-nowrap ${
                        active ? 'text-[#F5F2EB] font-medium' : 'text-[#1C1A17] hover:bg-[#FAF8F4]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="estimator-typology-bg"
                          transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
                          className="absolute inset-0 bg-[#1C1A17]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Floor Area Slider */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="area-slider"
                  className="text-[12px] font-medium tracking-[0.04em] text-[#5C564D]"
                >
                  02. Gross Internal Floor Area
                </label>
                <output
                  htmlFor="area-slider"
                  className="font-serif text-[32px] leading-none text-[#1C1A17] tabular-nums"
                >
                  {areaSqm.toLocaleString('en-GB')} m²
                </output>
              </div>
              <input
                id="area-slider"
                type="range"
                min={120}
                max={1200}
                step={10}
                value={areaSqm}
                onChange={(e) => setAreaSqm(Number(e.target.value))}
                className="arch-slider"
              />
              <div className="flex items-center justify-between text-[12px] text-[#5C564D] tabular-nums">
                <span>120 m²</span>
                <span>650 m²</span>
                <span>1,200 m²</span>
              </div>
            </div>

            {/* Service Tier */}
            <fieldset className="space-y-3">
              <legend className="text-[12px] font-medium tracking-[0.04em] text-[#5C564D]">
                03. Service Tier
              </legend>
              <div className="border-t border-[#DCD6CA] divide-y divide-[#DCD6CA]">
                {SERVICE_TIERS.map((tier) => {
                  const active = tierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      aria-pressed={active}
                      className={`relative w-full text-left py-4 px-4 transition-colors duration-200 flex items-start justify-between gap-6 ${
                        active ? 'bg-[#F5F2EB]' : 'hover:bg-[#F5F2EB]/60'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="estimator-tier-marker"
                          transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                          className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#9E5A3C]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-block w-2.5 h-2.5 border transition-colors duration-200 shrink-0 ${
                              active
                                ? 'bg-[#9E5A3C] border-[#9E5A3C]'
                                : 'bg-transparent border-[#1C1A17]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-[14px] font-medium text-[#1C1A17]">
                            {tier.label}
                          </span>
                        </div>
                        <p className="pl-[22px] text-[13px] leading-[1.55] text-[#5C564D]">
                          {tier.description}
                        </p>
                      </div>
                      <span className="text-[11px] text-[#5C564D] tabular-nums whitespace-nowrap shrink-0 pt-0.5 hidden sm:inline">
                        {tier.feeNote.replace('Indicative ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </StoneReveal>

          {/* Calculation Ledger Column */}
          <StoneReveal delay={0.16} className="lg:col-span-6 lg:border-l lg:border-[#DCD6CA] lg:pl-14 space-y-8">
            {/* Primary Output Pair with subtle cross-settle on tier/typology changes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-[#DCD6CA]">
              <div>
                <p className="text-[12px] tracking-[0.04em] text-[#5C564D]">
                  Estimated Programme
                </p>
                <motion.p
                  key={`${estimate.totalWeeksMin}-${estimate.totalWeeksMax}`}
                  initial={{ y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                  className="mt-2 font-serif text-[38px] md:text-[42px] leading-none text-[#1C1A17] tabular-nums"
                >
                  {estimate.totalWeeksMin}–{estimate.totalWeeksMax}
                  <span className="text-[22px] text-[#1C1A17] ml-1.5">weeks</span>
                </motion.p>
                <p className="mt-2 text-[12px] text-[#5C564D] tabular-nums">
                  Approx. {Math.round(estimate.totalWeeksMin / 4.33)}–
                  {Math.round(estimate.totalWeeksMax / 4.33)} months end to end
                </p>
              </div>
              <div>
                <p className="text-[12px] tracking-[0.04em] text-[#5C564D]">
                  Indicative Design Fee
                </p>
                <motion.p
                  key={`${estimate.feeMinGbp}-${estimate.feeMaxGbp}`}
                  initial={{ y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                  className="mt-2 font-serif text-[30px] md:text-[34px] leading-[1.15] text-[#1C1A17] tabular-nums"
                >
                  {formatCurrencyGbp(estimate.feeMinGbp)} – {formatCurrencyGbp(estimate.feeMaxGbp)}
                </motion.p>
                <p className="mt-2 text-[12px] text-[#5C564D] tabular-nums">
                  Benchmark {estimate.feeBenchmarkPct} of construction value
                </p>
              </div>
            </div>

            {/* Horizontal Proportional Phase Bar (smooth compositor scale / flex transition) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[12px] text-[#5C564D]">
                <span>Phase duration breakdown</span>
                <span className="tabular-nums">{totalBarWeeks} baseline weeks</span>
              </div>

              <div
                className="w-full h-3 flex bg-[#DCD6CA]/40 overflow-hidden"
                role="img"
                aria-label="Proportional breakdown of architectural design and supervision phases"
              >
                {estimate.phases.map((phase, idx) => (
                  <motion.div
                    key={phase.label}
                    initial={false}
                    animate={{ flexGrow: phase.weeks }}
                    transition={{ duration: 0.5, ease: EASE_ARCHITECTURAL }}
                    style={{
                      backgroundColor: PHASE_COLORS[idx],
                      flexBasis: 0,
                    }}
                    className={`h-full ${
                      phase.weeks > 0 ? 'border-r border-[#F5F2EB] last:border-r-0' : ''
                    }`}
                    title={`${phase.label}: ${phase.weeks} weeks`}
                  />
                ))}
              </div>

              {/* Phase Ledger List */}
              <div className="border-t border-[#DCD6CA] divide-y divide-[#DCD6CA]">
                {estimate.phases.map((phase, idx) => (
                  <div
                    key={phase.label}
                    className="py-3 flex items-center justify-between gap-4 text-[13px]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-block w-2.5 h-2.5 shrink-0"
                        style={{ backgroundColor: PHASE_COLORS[idx] }}
                        aria-hidden="true"
                      />
                      <span className="text-[#1C1A17]">{phase.short}</span>
                    </div>
                    <span className="text-[#5C564D] tabular-nums whitespace-nowrap">
                      {phase.weeks > 0 ? `${phase.weeks} weeks` : 'Client local team'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-4">
              <button
                type="button"
                onClick={handleCarryToInquiry}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium tracking-[0.02em] hover:bg-[#9E5A3C] transition-colors duration-200"
              >
                <span>Proceed to inquiry with this scope</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
              <p className="text-[12px] leading-[1.6] text-[#5C564D] max-w-[56ch]">
                Estimates serve as an early planning guide for feasibility discussions and exclude local statutory fees, structural engineering, and construction contracts.
              </p>
            </div>
          </StoneReveal>
        </div>
      </div>
    </section>
  );
}
