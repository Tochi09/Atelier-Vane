import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, PROJECTS, ProjectItem } from '../data/studioData';
import { MediaFrame } from '../components/ArchitecturalPlate';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { ProjectDrawer } from '../components/ProjectDrawer';
import {
  ArchitecturalCurtain,
  HairlineRule,
  MaskedLine,
  ParallaxPlate,
  PlateInspectWrapper,
  StoneReveal,
} from '../components/MotionPrimitives';

export function OverviewPage() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const heroProject = PROJECTS.find((p) => p.id === 'kensington-courtyard') ?? PROJECTS[0];
  const lisbonSpread = PROJECTS.find((p) => p.id === 'casa-da-ribera') ?? PROJECTS[1];
  const lagosSpread = PROJECTS.find((p) => p.id === 'ikoyi-courtyard-house') ?? PROJECTS[2];
  const londonSpread = PROJECTS.find((p) => p.id === 'st-johns-reading-room') ?? PROJECTS[3];

  return (
    <div>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-10 md:pt-14 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch lg:items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 py-2">
            <div className="space-y-6">
              <StoneReveal immediate y={10} delay={0.04}>
                <p className="text-[12px] tracking-[0.06em] text-[#5C564D]">
                  Architecture &amp; Interior Practice
                  <span className="mx-2 text-[#DCD6CA]" aria-hidden="true">
                    /
                  </span>
                  London · Lisbon · Lagos
                </p>
              </StoneReveal>

              <h1 className="font-serif text-[44px] sm:text-[54px] lg:text-[3.5rem] xl:text-[4rem] leading-[1.05] tracking-[-0.02em] text-[#1C1A17] max-w-[16ch]">
                <MaskedLine delay={0.08}>Spaces shaped by</MaskedLine>
                <MaskedLine delay={0.18}>light, stone, and</MaskedLine>
                <MaskedLine delay={0.28}>
                  <span className="whitespace-nowrap">quiet permanence.</span>
                </MaskedLine>
              </h1>
            </div>

            <StoneReveal immediate y={16} delay={0.34} className="space-y-8 pt-6 border-t border-[#DCD6CA]">
              <p className="text-[15px] leading-[1.7] text-[#5C564D] max-w-[46ch]">
                Atelier Vane is a boutique architectural and interior studio crafting private residences, restorative sanctuaries, and cultural rooms rooted in natural daylight and enduring mineral craft.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <Link
                  to="/works"
                  className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium tracking-[0.02em] hover:bg-[#9E5A3C] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Selected Works</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
                <Link
                  to="/inquire"
                  className="group inline-flex items-center gap-1.5 py-2 text-[13px] text-[#1C1A17] border-b border-[#1C1A17] hover:text-[#9E5A3C] hover:border-[#9E5A3C] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Start an inquiry</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </StoneReveal>
          </div>

          {/* Right Commanding Architectural Plate with curtain unveil + parallax + reticle */}
          <div className="lg:col-span-7 flex flex-col">
            <button
              type="button"
              onClick={() => setActiveProject(heroProject)}
              className="group text-left block w-full flex-1 flex flex-col"
            >
              <ArchitecturalCurtain immediate delay={0.14} className="flex-1 w-full bg-[#EDE8DE]">
                <PlateInspectWrapper label="Inspect plate" className="w-full h-full">
                  <ParallaxPlate offsetPx={22} className="w-full h-full">
                    <MediaFrame
                      src={HERO_IMAGE.src}
                      alt={HERO_IMAGE.alt}
                      fallbackTitle={heroProject.title}
                      aspectClass="aspect-[4/3] lg:h-[540px] lg:max-h-[540px] lg:aspect-auto"
                      imgClassName="group-hover:scale-[1.03]"
                      priority
                    />
                  </ParallaxPlate>
                </PlateInspectWrapper>
              </ArchitecturalCurtain>

              <StoneReveal immediate y={8} delay={0.55}>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C564D] tabular-nums">
                  <span className="font-serif italic text-[13px] text-[#1C1A17]">
                    {HERO_IMAGE.fig} — {heroProject.title}
                  </span>
                  <span>
                    {heroProject.city} · {heroProject.areaSqm} m² · {heroProject.year}
                  </span>
                </div>
              </StoneReveal>
            </button>
          </div>
        </div>

        {/* Full-width hairline practice facts strip below hero split */}
        <div className="mt-14">
          <HairlineRule delay={0.2} />
          <dl className="pt-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Founded', value: '2016' },
              { label: 'Completed Commissions', value: '28' },
              { label: 'Floor Area Realised', value: '14,200 m²' },
              { label: 'Studios', value: '3 Cities' },
            ].map((stat, idx) => (
              <StoneReveal key={stat.label} delay={0.08 * idx} y={12}>
                <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">{stat.label}</dt>
                <dd className="mt-1.5 font-serif text-[26px] text-[#1C1A17] tabular-nums">
                  {stat.value}
                </dd>
              </StoneReveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Two-Column Studio Manifesto */}
      <section>
        <HairlineRule />
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <StoneReveal className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-4">
                Studio Manifesto
              </p>
              <h2 className="font-serif text-[34px] md:text-[42px] leading-[1.12] tracking-[-0.015em] text-[#1C1A17]">
                We draw with mass and silence before ornament.
              </h2>
            </StoneReveal>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              <StoneReveal delay={0.1}>
                <p className="text-[15px] leading-[1.75] text-[#1C1A17]/85">
                  Architecture should feel quietly inevitable the moment you cross the threshold. We work across heritage restorations and ground-up pavilions in temperate and tropical climates, adjusting aperture depth, thermal mass, and cross-ventilation to how daylight actually moves across the year.
                </p>
              </StoneReveal>
              <StoneReveal delay={0.18} className="space-y-6">
                <p className="text-[15px] leading-[1.75] text-[#5C564D]">
                  By pairing quarries in Portugal, lime-plaster artisans in London, and timber mills in West Africa, every surface in an Atelier Vane commission carries verifiable provenance and matures gracefully under touch rather than chasing novelty.
                </p>
                <Link
                  to="/practice"
                  className="group inline-flex items-center gap-2 text-[13px] text-[#1C1A17] border-b border-[#DCD6CA] pb-1 hover:border-[#9E5A3C] hover:text-[#9E5A3C] transition-colors"
                >
                  <span>Read our process &amp; craft notes</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </StoneReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Asymmetric Featured Project Spreads */}
      <section>
        <HairlineRule />
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-20 lg:py-28 space-y-24 lg:space-y-32">
          <StoneReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#DCD6CA]">
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-2">
                Selected Monograph
              </p>
              <h2 className="font-serif text-[36px] md:text-[46px] leading-[1.06] tracking-[-0.015em] text-[#1C1A17]">
                Featured commissions
              </h2>
            </div>
            <Link
              to="/works"
              className="group inline-flex items-center gap-2 text-[13px] text-[#1C1A17] border-b border-[#1C1A17] pb-1 hover:text-[#9E5A3C] hover:border-[#9E5A3C] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
            >
              <span>View complete archive ({PROJECTS.length})</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </StoneReveal>

          {/* Spread 1: Vertical 3:4 Portrait + Generous Editorial Column */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setActiveProject(lisbonSpread)}
                className="group block w-full text-left"
              >
                <ArchitecturalCurtain>
                  <PlateInspectWrapper>
                    <ParallaxPlate offsetPx={18}>
                      <MediaFrame
                        src={lisbonSpread.image}
                        alt={lisbonSpread.imageAlt}
                        fallbackTitle={lisbonSpread.title}
                        aspectClass="aspect-[3/4]"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </ParallaxPlate>
                  </PlateInspectWrapper>
                </ArchitecturalCurtain>
                <p className="mt-3 text-[12px] text-[#5C564D] tabular-nums flex items-center justify-between gap-4">
                  <span className="font-serif italic text-[13px] text-[#1C1A17]">
                    {lisbonSpread.fig} — {lisbonSpread.location}
                  </span>
                  <span>
                    {lisbonSpread.areaSqm} m² · {lisbonSpread.year}
                  </span>
                </p>
              </button>
            </div>

            <StoneReveal delay={0.12} className="lg:col-span-5 lg:col-start-7 space-y-5 pb-4">
              <p className="text-[12px] text-[#5C564D]">
                {lisbonSpread.typology}
                <span className="mx-2 text-[#DCD6CA]" aria-hidden="true">
                  ·
                </span>
                {lisbonSpread.city}
              </p>
              <h3 className="font-serif text-[36px] md:text-[42px] leading-[1.08] text-[#1C1A17]">
                {lisbonSpread.title}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#5C564D] max-w-[48ch]">
                {lisbonSpread.summary}
              </p>
              <p className="text-[13px] text-[#1C1A17]/80 pt-2 border-t border-[#DCD6CA]">
                {lisbonSpread.keyMaterials}
              </p>
              <button
                type="button"
                onClick={() => setActiveProject(lisbonSpread)}
                className="group inline-flex items-center gap-2 pt-2 text-[13px] text-[#1C1A17] hover:text-[#9E5A3C] transition-colors"
              >
                <span>Open spatial case study</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </StoneReveal>
          </article>

          {/* Spread 2: Wide 16:9 Landscape Monograph */}
          <article className="space-y-8">
            <button
              type="button"
              onClick={() => setActiveProject(lagosSpread)}
              className="group block w-full text-left"
            >
              <ArchitecturalCurtain>
                <PlateInspectWrapper>
                  <ParallaxPlate offsetPx={28}>
                    <MediaFrame
                      src={lagosSpread.image}
                      alt={lagosSpread.imageAlt}
                      fallbackTitle={lagosSpread.title}
                      aspectClass="aspect-[16/9]"
                      imgClassName="group-hover:scale-[1.02]"
                    />
                  </ParallaxPlate>
                </PlateInspectWrapper>
              </ArchitecturalCurtain>
            </button>

            <HairlineRule />
            <StoneReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <p className="text-[12px] text-[#5C564D] tabular-nums">
                  <span className="font-serif italic text-[13px] text-[#9E5A3C] mr-2">
                    {lagosSpread.fig}
                  </span>
                  {lagosSpread.typology} · {lagosSpread.areaSqm} m² · {lagosSpread.year}
                </p>
                <h3 className="font-serif text-[34px] md:text-[40px] leading-[1.08] text-[#1C1A17]">
                  {lagosSpread.title}
                </h3>
              </div>
              <div className="lg:col-span-5 lg:col-start-6">
                <p className="text-[15px] leading-[1.7] text-[#5C564D]">
                  {lagosSpread.summary}
                </p>
              </div>
              <div className="lg:col-span-2 lg:col-start-11 lg:text-right">
                <button
                  type="button"
                  onClick={() => setActiveProject(lagosSpread)}
                  className="group inline-flex items-center gap-1.5 text-[13px] text-[#1C1A17] border-b border-[#1C1A17] pb-0.5 hover:text-[#9E5A3C] hover:border-[#9E5A3C] transition-colors whitespace-nowrap"
                >
                  <span>Case study</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </StoneReveal>
          </article>

          {/* Spread 3: Inverted Editorial Split with 4:3 Plate */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <StoneReveal delay={0.12} className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <p className="text-[12px] text-[#5C564D]">
                {londonSpread.typology}
                <span className="mx-2 text-[#DCD6CA]" aria-hidden="true">
                  ·
                </span>
                {londonSpread.city}
              </p>
              <h3 className="font-serif text-[36px] md:text-[42px] leading-[1.08] text-[#1C1A17]">
                {londonSpread.title}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#5C564D] max-w-[48ch]">
                {londonSpread.summary}
              </p>
              <p className="text-[13px] text-[#1C1A17]/80 pt-2 border-t border-[#DCD6CA]">
                {londonSpread.keyMaterials}
              </p>
              <button
                type="button"
                onClick={() => setActiveProject(londonSpread)}
                className="group inline-flex items-center gap-2 pt-2 text-[13px] text-[#1C1A17] hover:text-[#9E5A3C] transition-colors"
              >
                <span>Open spatial case study</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </StoneReveal>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <button
                type="button"
                onClick={() => setActiveProject(londonSpread)}
                className="group block w-full text-left"
              >
                <ArchitecturalCurtain>
                  <PlateInspectWrapper>
                    <ParallaxPlate offsetPx={20}>
                      <MediaFrame
                        src={londonSpread.image}
                        alt={londonSpread.imageAlt}
                        fallbackTitle={londonSpread.title}
                        aspectClass="aspect-[4/3]"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </ParallaxPlate>
                  </PlateInspectWrapper>
                </ArchitecturalCurtain>
                <p className="mt-3 text-[12px] text-[#5C564D] tabular-nums flex items-center justify-between gap-4">
                  <span className="font-serif italic text-[13px] text-[#1C1A17]">
                    {londonSpread.fig} — {londonSpread.location}
                  </span>
                  <span>
                    {londonSpread.areaSqm} m² · {londonSpread.year}
                  </span>
                </p>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Interactive Architectural Scope & Timeline Estimator */}
      <ScopeEstimator />

      {/* Case Study Slide-over Drawer */}
      <ProjectDrawer project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
