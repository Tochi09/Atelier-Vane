import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  MATERIAL_SAMPLES,
  PRINCIPAL_PORTRAIT,
  PROCESS_STAGES,
  STUDIO_OFFICES,
} from '../data/studioData';
import { MediaFrame } from '../components/ArchitecturalPlate';
import {
  ArchitecturalCurtain,
  EASE_ARCHITECTURAL,
  HairlineRule,
  MaskedLine,
  ParallaxPlate,
  StoneReveal,
} from '../components/MotionPrimitives';

export function PracticePage() {
  const [activeStageId, setActiveStageId] = useState<string>(PROCESS_STAGES[0].id);
  const activeStage =
    PROCESS_STAGES.find((stage) => stage.id === activeStageId) ?? PROCESS_STAGES[0];

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-12 md:pt-16 pb-24">
      {/* Page Introduction */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#DCD6CA]">
        <div className="lg:col-span-6">
          <StoneReveal immediate y={10} delay={0.04}>
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-3">
              Studio &amp; Method
            </p>
          </StoneReveal>
          <h1 className="font-serif text-[44px] md:text-[58px] leading-[1.03] tracking-[-0.02em] text-[#1C1A17]">
            <MaskedLine delay={0.08}>Quiet rigor from first</MaskedLine>
            <MaskedLine delay={0.18}>survey to final stone</MaskedLine>
          </h1>
        </div>
        <StoneReveal immediate y={14} delay={0.22} className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end">
          <p className="text-[15px] leading-[1.72] text-[#5C564D] max-w-[54ch]">
            Founded in Clerkenwell in 2016, Atelier Vane operates as a collaborative architectural and interior practice across London, Lisbon, and Lagos. We accept a deliberately limited number of commissions each year so every site receives principal-level attention.
          </p>
        </StoneReveal>
      </header>

      {/* 1. Interactive 4-Stage Architectural Process Explorer */}
      <section className="py-20 lg:py-28" aria-labelledby="process-heading">
        <StoneReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-2">
              Delivery Architecture
            </p>
            <h2
              id="process-heading"
              className="font-serif text-[34px] md:text-[44px] leading-[1.08] tracking-[-0.015em] text-[#1C1A17]"
            >
              Four-stage commission process
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[14px] leading-[1.68] text-[#5C564D] max-w-[56ch]">
              Select a stage below to review typical phase duration, concrete deliverables, and decision milestones shared with clients and consultants.
            </p>
          </div>
        </StoneReveal>

        {/* Stage selector rail with sliding dark architectural background */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#DCD6CA] divide-y sm:divide-y-0 sm:divide-x divide-[#DCD6CA]"
          role="tablist"
          aria-label="Architectural process stages"
        >
          {PROCESS_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStageId(stage.id)}
                className={`relative text-left p-6 transition-colors duration-200 flex flex-col justify-between gap-5 ${
                  active ? 'text-[#F5F2EB]' : 'text-[#1C1A17] hover:bg-[#EDE8DE]/55'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="practice-stage-bg"
                    transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
                    className="absolute inset-0 bg-[#1C1A17]"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex items-baseline justify-between gap-4">
                  <span
                    className={`text-[12px] tabular-nums transition-colors ${
                      active ? 'text-[#E3A084]' : 'text-[#9E5A3C]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span
                    className={`text-[12px] tabular-nums transition-colors ${
                      active ? 'text-[#F5F2EB]/70' : 'text-[#5C564D]'
                    }`}
                  >
                    {stage.weeksLabel}
                  </span>
                </div>
                <span className="relative z-10 font-serif text-[26px] leading-[1.12]">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Active Stage Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            role="tabpanel"
            aria-label={activeStage.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
            className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-[12px] text-[#5C564D] tabular-nums">
                  Stage {activeStage.num} · Typical duration {activeStage.weeksLabel}
                </p>
                <h3 className="font-serif text-[34px] md:text-[40px] leading-[1.1] text-[#1C1A17]">
                  {activeStage.title}
                </h3>
              </div>
              <p className="text-[15px] leading-[1.75] text-[#1C1A17]/85 max-w-[54ch]">
                {activeStage.description}
              </p>
              <dl className="pt-6 border-t border-[#DCD6CA] space-y-4">
                <div>
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">
                    Primary Studio Artifact
                  </dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17] font-medium">
                    {activeStage.primaryArtifact}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">
                    Client Decision Milestone
                  </dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17]">{activeStage.milestone}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#5C564D] mb-4">
                Phase Deliverables
              </p>
              <ul className="border-t border-[#DCD6CA] divide-y divide-[#DCD6CA]">
                {activeStage.deliverables.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.05,
                      duration: 0.35,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    className="py-4 flex items-baseline gap-5 text-[15px] leading-[1.55] text-[#1C1A17]"
                  >
                    <span className="text-[12px] text-[#9E5A3C] tabular-nums shrink-0">
                      {activeStage.num}.{idx + 1}
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <HairlineRule />

      {/* 2. Tactile Materiality & Craft */}
      <section className="py-20 lg:py-28" aria-labelledby="materiality-heading">
        <StoneReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-2">
              Material Library
            </p>
            <h2
              id="materiality-heading"
              className="font-serif text-[34px] md:text-[44px] leading-[1.08] tracking-[-0.015em] text-[#1C1A17]"
            >
              Materiality &amp; craft
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[15px] leading-[1.7] text-[#5C564D] max-w-[56ch]">
              We favour raw, repairable, unsealed surfaces that register touch and daylight rather than fighting time. Every commission maintains a living physical sample tray sourced directly from regional workshops.
            </p>
          </div>
        </StoneReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {MATERIAL_SAMPLES.map((mat, idx) => {
            const textColor = idx === 5 ? 'text-[#1C1A17]' : 'text-[#5C564D]';
            return (
              <StoneReveal
                key={mat.id}
                delay={(idx % 3) * 0.08}
                className="group flex flex-col space-y-4"
              >
                <div className="w-full aspect-[4/3] border border-[#DCD6CA] overflow-hidden">
                  <div
                    className={`w-full h-full ${mat.swatchClass} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                    role="img"
                    aria-label={`${mat.name} surface swatch showing ${mat.finish}`}
                  />
                </div>
                <div className="pt-2 border-t border-[#DCD6CA] group-hover:border-[#9E5A3C]/60 transition-colors duration-300 space-y-2 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[25px] leading-[1.15] text-[#1C1A17]">
                      {mat.name}
                    </h3>
                    <span className={`text-[11px] ${textColor} tabular-nums shrink-0`}>
                      {mat.code}
                    </span>
                  </div>
                  <p
                    className={`text-[12px] ${
                      idx === 5 ? textColor : 'text-[#9E5A3C]'
                    }`}
                  >
                    {mat.origin}
                  </p>
                  <p className={`text-[13px] leading-[1.6] ${textColor}`}>{mat.patina}</p>
                  <p className={`text-[12px] leading-[1.5] ${textColor} pt-2 mt-auto`}>
                    {mat.application}
                  </p>
                </div>
              </StoneReveal>
            );
          })}
        </div>
      </section>

      <HairlineRule />

      {/* 3. Principal Architect Profile */}
      <section className="py-20 lg:py-28" aria-labelledby="principal-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <figure>
              <ArchitecturalCurtain>
                <ParallaxPlate offsetPx={18}>
                  <MediaFrame
                    src={PRINCIPAL_PORTRAIT.src}
                    alt={PRINCIPAL_PORTRAIT.alt}
                    fallbackTitle="Elena Vane, RIBA"
                    aspectClass="aspect-[3/4]"
                  />
                </ParallaxPlate>
              </ArchitecturalCurtain>
              <figcaption className="mt-3 text-[12px] text-[#5C564D] flex items-center justify-between gap-4">
                <span className="font-serif italic text-[13px] text-[#1C1A17]">
                  {PRINCIPAL_PORTRAIT.fig} — {PRINCIPAL_PORTRAIT.caption}
                </span>
              </figcaption>
            </figure>
          </div>

          <StoneReveal delay={0.1} className="lg:col-span-6 lg:col-start-7 space-y-8 lg:pt-4">
            <div className="space-y-2">
              <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C]">
                Principal Architect
              </p>
              <h2
                id="principal-heading"
                className="font-serif text-[38px] md:text-[48px] leading-[1.06] text-[#1C1A17]"
              >
                Elena Vane, RIBA
              </h2>
              <p className="text-[13px] text-[#5C564D]">
                Founder &amp; Design Director · MArch, Architectural Association
              </p>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.78] text-[#1C1A17]/85 max-w-[58ch]">
              <p>
                Trained in London and Lisbon, Elena spent a decade leading cultural and residential commissions in Zurich and the United Kingdom before establishing Atelier Vane in 2016. Her practice investigates how thick masonry, calibrated daylight, and local joinery traditions create stillness inside dense urban fabric.
              </p>
              <p className="text-[#5C564D]">
                Alongside studio leadership, she serves as visiting critic on adaptive reuse and natural stone construction across Europe and West Africa, advising private patrons and independent hospitality founders from initial land acquisition through furnishing.
              </p>
            </div>

            {/* Editorial Pull Quote using drawing top/bottom hairlines */}
            <div>
              <HairlineRule />
              <blockquote className="py-7">
                <p className="font-serif italic text-[24px] md:text-[28px] leading-[1.32] text-[#1C1A17]">
                  “Good rooms do not ask to be photographed first. They ask how the afternoon feels in February, and how the stone wears ten winters from now.”
                </p>
              </blockquote>
              <HairlineRule delay={0.1} />
            </div>

            <Link
              to="/inquire"
              className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium tracking-[0.02em] hover:bg-[#9E5A3C] transition-colors"
            >
              <span>Discuss a commission</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </StoneReveal>
        </div>
      </section>

      <HairlineRule />

      {/* Studio Offices Directory */}
      <section className="pt-20" aria-labelledby="offices-heading">
        <StoneReveal className="mb-10">
          <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-2">Studios</p>
          <h2
            id="offices-heading"
            className="font-serif text-[32px] md:text-[40px] leading-[1.1] text-[#1C1A17]"
          >
            London, Lisbon, and Lagos
          </h2>
        </StoneReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#DCD6CA] divide-y md:divide-y-0 md:divide-x divide-[#DCD6CA]">
          {STUDIO_OFFICES.map((office, idx) => (
            <StoneReveal
              key={office.city}
              delay={idx * 0.08}
              className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-[28px] text-[#1C1A17]">{office.city}</h3>
                <span className="text-[11px] text-[#5C564D] tabular-nums">{office.district}</span>
              </div>
              <p className="text-[14px] text-[#1C1A17]">{office.address}</p>
              <p className="text-[13px] leading-[1.6] text-[#5C564D]">{office.focus}</p>
              <div className="pt-2 space-y-1 text-[13px] text-[#5C564D] tabular-nums">
                <p>
                  <a
                    href={`mailto:${office.email}`}
                    className="hover:text-[#9E5A3C] transition-colors"
                  >
                    {office.email}
                  </a>
                </p>
                <p>{office.phone}</p>
                <p className="text-[11px] text-[#5C564D]/80">{office.coordinates}</p>
              </div>
            </StoneReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
