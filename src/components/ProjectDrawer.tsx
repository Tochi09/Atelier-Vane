import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { InquiryRouteState, ProjectItem } from '../data/studioData';
import { MediaFrame } from './ArchitecturalPlate';
import { EASE_ARCHITECTURAL, EASE_CURTAIN } from './MotionPrimitives';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleInquireSimilar = (active: ProjectItem) => {
    const state: InquiryRouteState = {
      source: 'case-study',
      typology: active.typology,
      areaSqm: Math.min(1200, Math.max(120, active.areaSqm)),
      tier: 'full',
      tierLabel: 'Full Architectural Scope',
      referenceProject: active.title,
      referenceFig: active.fig,
    };
    onClose();
    navigate('/inquire', { state });
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          key="case-study-dialog"
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Animated subtle ink veil backdrop */}
          <motion.button
            type="button"
            aria-label="Close case study drawer"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_ARCHITECTURAL }}
            className="absolute inset-0 bg-[#1C1A17]/45 backdrop-blur-[1px] cursor-default"
          />

          {/* Weighted architectural slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.56, ease: EASE_CURTAIN }}
            className="relative w-full max-w-[720px] h-full bg-[#F5F2EB] border-l border-[#DCD6CA] flex flex-col overflow-hidden"
          >
            {/* Top bar */}
            <div className="shrink-0 h-[68px] px-6 md:px-10 border-b border-[#DCD6CA] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[12px] text-[#5C564D] tabular-nums">
                <span className="text-[#9E5A3C] font-medium">{project.fig}</span>
                <span aria-hidden="true">·</span>
                <span>{project.typology}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="group inline-flex items-center gap-2 px-3 py-1.5 text-[12px] text-[#1C1A17] border border-[#DCD6CA] hover:border-[#1C1A17] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Close</span>
                <X
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-90"
                  strokeWidth={1.5}
                />
              </button>
            </div>

            {/* Scrollable case study body with staggered editorial arrival */}
            <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 md:py-10 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.55, ease: EASE_ARCHITECTURAL }}
              >
                <h2
                  id="case-study-title"
                  className="font-serif text-[34px] md:text-[44px] leading-[1.06] tracking-[-0.015em] text-[#1C1A17]"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#5C564D] max-w-[60ch]">
                  {project.summary}
                </p>
              </motion.div>

              {/* Curtain-unveiled image or orthographic plate */}
              <motion.figure
                initial={{ clipPath: 'inset(6% 0% 0% 0%)', opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.72, ease: EASE_CURTAIN }}
              >
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  plateType={project.plateType}
                  fallbackTitle={project.title}
                  aspectClass="aspect-[4/3]"
                  priority
                />
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C564D] tabular-nums">
                  <span className="font-serif italic text-[13px] text-[#1C1A17]">
                    {project.fig} — {project.location}
                  </span>
                  <span>{project.dimensionsNote}</span>
                </figcaption>
              </motion.figure>

              {/* Accession metadata grid with hairline dividers */}
              <motion.dl
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.5, ease: EASE_ARCHITECTURAL }}
                className="grid grid-cols-2 sm:grid-cols-3 border-t border-b border-[#DCD6CA] divide-y sm:divide-y-0"
              >
                <div className="py-4 pr-4 border-b border-[#DCD6CA]">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Location</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17]">{project.location}</dd>
                </div>
                <div className="py-4 pr-4 border-b border-[#DCD6CA]">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Floor Area</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17] tabular-nums">{project.areaSqm} m²</dd>
                </div>
                <div className="py-4 border-b border-[#DCD6CA]">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Year</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17] tabular-nums">{project.year}</dd>
                </div>
                <div className="py-4 pr-4">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Typology</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17]">{project.typology}</dd>
                </div>
                <div className="py-4 pr-4">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Client</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17]">{project.client}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[11px] tracking-[0.06em] text-[#5C564D]">Status</dt>
                  <dd className="mt-1 text-[14px] text-[#1C1A17]">{project.status}</dd>
                </div>
              </motion.dl>

              {/* Spatial Brief */}
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.5, ease: EASE_ARCHITECTURAL }}
                className="space-y-3"
              >
                <h3 className="font-serif text-[26px] leading-[1.15] text-[#1C1A17]">Spatial Brief</h3>
                <p className="text-[15px] leading-[1.75] text-[#1C1A17]/85 max-w-[65ch]">
                  {project.spatialBrief}
                </p>
              </motion.section>

              {/* Material Notes */}
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: EASE_ARCHITECTURAL }}
                className="space-y-4"
              >
                <h3 className="font-serif text-[26px] leading-[1.15] text-[#1C1A17]">Material Notes</h3>
                <div className="border-t border-[#DCD6CA] divide-y divide-[#DCD6CA]">
                  {project.materialNotes.map((entry, idx) => (
                    <motion.div
                      key={entry.material}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.44 + idx * 0.06,
                        duration: 0.45,
                        ease: EASE_ARCHITECTURAL,
                      }}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="text-[12px] text-[#9E5A3C] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-[14px] font-medium text-[#1C1A17]">
                          {entry.material}
                        </span>
                      </div>
                      <p className="sm:col-span-7 text-[14px] leading-[1.6] text-[#5C564D]">
                        {entry.note}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            {/* Bottom action bar */}
            <div className="shrink-0 px-6 md:px-10 py-5 border-t border-[#DCD6CA] bg-[#FAF8F4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-[12px] text-[#5C564D]">
                Interested in a similar spatial typology?
              </div>
              <button
                type="button"
                onClick={() => handleInquireSimilar(project)}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#1C1A17] text-[#F5F2EB] text-[13px] font-medium tracking-[0.02em] hover:bg-[#9E5A3C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inquire about a similar commission</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
