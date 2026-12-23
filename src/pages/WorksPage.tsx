import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS, ProjectItem, Typology } from '../data/studioData';
import { MediaFrame } from '../components/ArchitecturalPlate';
import { ProjectDrawer } from '../components/ProjectDrawer';
import {
  EASE_ARCHITECTURAL,
  MaskedLine,
  PlateInspectWrapper,
  StoneReveal,
} from '../components/MotionPrimitives';

type FilterOption = 'All' | Typology;
type ViewMode = 'gallery' | 'table';

const FILTER_OPTIONS: FilterOption[] = ['All', 'Residential', 'Hospitality', 'Cultural & Retail'];

export function WorksPage() {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.typology === filter);
  }, [filter]);

  const totalArea = useMemo(
    () => filteredProjects.reduce((sum, p) => sum + p.areaSqm, 0),
    [filteredProjects]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-12 md:pt-16 pb-24">
      {/* Page Title & Summary */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DCD6CA]">
        <div className="lg:col-span-6">
          <StoneReveal immediate y={10} delay={0.04}>
            <p className="text-[12px] tracking-[0.06em] text-[#9E5A3C] mb-3">
              Archive 2023–2025
            </p>
          </StoneReveal>
          <h1 className="font-serif text-[44px] md:text-[58px] leading-[1.03] tracking-[-0.02em] text-[#1C1A17]">
            <MaskedLine delay={0.08}>Selected works</MaskedLine>
          </h1>
        </div>
        <StoneReveal immediate y={14} delay={0.18} className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end gap-3">
          <p className="text-[15px] leading-[1.7] text-[#5C564D] max-w-[52ch]">
            A curated catalogue of residential, hospitality, and cultural commissions across London, Lisbon, Comporta, and Lagos. Select any project to inspect spatial briefs and material notes.
          </p>
          <p className="text-[12px] text-[#5C564D] tabular-nums">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'commission' : 'commissions'} ·{' '}
            {totalArea.toLocaleString('en-GB')} m² combined area
          </p>
        </StoneReveal>
      </header>

      {/* Filter & View Toggle Toolbar */}
      <div className="py-6 border-b border-[#DCD6CA] flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div
          className="flex flex-wrap items-center gap-x-7 gap-y-3"
          role="tablist"
          aria-label="Filter projects by typology"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            const count =
              option === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.typology === option).length;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option)}
                className={`relative pb-1.5 text-[13px] transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#1C1A17] font-medium' : 'text-[#5C564D] hover:text-[#1C1A17]'
                }`}
              >
                <span>{option}</span>
                <span className="ml-1.5 text-[11px] text-[#5C564D] tabular-nums">
                  ({count})
                </span>
                {active && (
                  <motion.span
                    layoutId="works-filter-underline"
                    transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9E5A3C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Gallery vs Index Table View Switch with sliding indicator */}
        <div
          className="inline-flex items-center border border-[#DCD6CA] divide-x divide-[#DCD6CA] self-start md:self-auto bg-[#F5F2EB]"
          role="group"
          aria-label="Switch works layout"
        >
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            aria-pressed={viewMode === 'gallery'}
            className={`relative inline-flex items-center gap-2 px-4 py-2 text-[12px] transition-colors whitespace-nowrap ${
              viewMode === 'gallery' ? 'text-[#F5F2EB]' : 'text-[#1C1A17] hover:bg-[#FAF8F4]'
            }`}
          >
            {viewMode === 'gallery' && (
              <motion.span
                layoutId="works-view-bg"
                transition={{ duration: 0.32, ease: EASE_ARCHITECTURAL }}
                className="absolute inset-0 bg-[#1C1A17]"
                aria-hidden="true"
              />
            )}
            <LayoutGrid className="relative z-10 w-3.5 h-3.5" strokeWidth={1.5} />
            <span className="relative z-10">Gallery View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
            className={`relative inline-flex items-center gap-2 px-4 py-2 text-[12px] transition-colors whitespace-nowrap ${
              viewMode === 'table' ? 'text-[#F5F2EB]' : 'text-[#1C1A17] hover:bg-[#FAF8F4]'
            }`}
          >
            {viewMode === 'table' && (
              <motion.span
                layoutId="works-view-bg"
                transition={{ duration: 0.32, ease: EASE_ARCHITECTURAL }}
                className="absolute inset-0 bg-[#1C1A17]"
                aria-hidden="true"
              />
            )}
            <List className="relative z-10 w-3.5 h-3.5" strokeWidth={1.5} />
            <span className="relative z-10">Index Table</span>
          </button>
        </div>
      </div>

      {/* Animated View Switch */}
      <AnimatePresence mode="wait">
        {filteredProjects.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-24 text-center border-b border-[#DCD6CA]"
          >
            <p className="font-serif text-[28px] text-[#1C1A17]">
              No commissions match this typology.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-6 px-5 py-2.5 border border-[#1C1A17] text-[13px] hover:bg-[#1C1A17] hover:text-[#F5F2EB] transition-colors"
            >
              Reset filter
            </button>
          </motion.div>
        ) : viewMode === 'gallery' ? (
          <motion.div
            key={`gallery-${filter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
            className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-16"
          >
            {filteredProjects.map((project, index) => {
              const spanClass =
                filter === 'All'
                  ? index === 0 || index === 3
                    ? 'lg:col-span-7'
                    : index === 1 || index === 2
                    ? 'lg:col-span-5'
                    : 'lg:col-span-6'
                  : 'lg:col-span-6';

              const aspectClass =
                filter === 'All' && index === 1
                  ? 'aspect-[3/4]'
                  : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.06, 0.32),
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className={`${spanClass} flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group text-left block w-full"
                  >
                    <PlateInspectWrapper label="Case study">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        plateType={project.plateType}
                        fallbackTitle={project.title}
                        aspectClass={aspectClass}
                        imgClassName="group-hover:scale-[1.03]"
                        priority={index < 2}
                      />
                    </PlateInspectWrapper>

                    <div className="mt-4 pt-3 border-t border-[#DCD6CA] space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-serif text-[26px] md:text-[30px] leading-[1.12] text-[#1C1A17] group-hover:text-[#9E5A3C] transition-colors">
                          {project.title}
                        </h2>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#5C564D] group-hover:text-[#9E5A3C] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          strokeWidth={1.5}
                        />
                      </div>

                      <p className="text-[12px] text-[#5C564D] tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-serif italic text-[13px] text-[#1C1A17]">
                          {project.fig}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.typology}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.areaSqm} m²</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={`table-${filter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
            className="pt-8 overflow-x-auto"
          >
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1C1A17] text-[11px] font-medium tracking-[0.06em] text-[#5C564D]">
                  <th className="py-3.5 pr-6 font-medium">Project</th>
                  <th className="py-3.5 pr-6 font-medium">Location</th>
                  <th className="py-3.5 pr-6 font-medium">Typology</th>
                  <th className="py-3.5 pr-6 font-medium text-right">Area m²</th>
                  <th className="py-3.5 pr-6 font-medium">Key Materials</th>
                  <th className="py-3.5 font-medium text-right">Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CA] text-[14px]">
                {filteredProjects.map((project, idx) => (
                  <motion.tr
                    key={project.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: idx * 0.035,
                      duration: 0.35,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open case study for ${project.title}`}
                    className="group cursor-pointer hover:bg-[#EDE8DE]/65 focus-visible:bg-[#EDE8DE]/65 transition-colors"
                  >
                    <td className="py-5 pr-6">
                      <div className="flex items-baseline gap-3 transition-transform duration-200 group-hover:translate-x-1">
                        <span className="font-serif italic text-[13px] text-[#9E5A3C] tabular-nums shrink-0">
                          {project.fig}
                        </span>
                        <span className="font-serif text-[22px] leading-tight text-[#1C1A17] group-hover:text-[#9E5A3C] transition-colors">
                          {project.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 pr-6 text-[#5C564D] whitespace-nowrap">
                      {project.location}
                    </td>
                    <td className="py-5 pr-6 text-[#5C564D] whitespace-nowrap">
                      {project.typology}
                    </td>
                    <td className="py-5 pr-6 text-right text-[#1C1A17] tabular-nums whitespace-nowrap">
                      {project.areaSqm.toLocaleString('en-GB')}
                    </td>
                    <td className="py-5 pr-6 text-[#5C564D] text-[13px]">
                      {project.keyMaterials}
                    </td>
                    <td className="py-5 text-right text-[#1C1A17] tabular-nums whitespace-nowrap">
                      {project.year}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-[12px] text-[#5C564D]">
              Select any row to open its full spatial brief and material notes.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Study Slide-over Drawer */}
      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
