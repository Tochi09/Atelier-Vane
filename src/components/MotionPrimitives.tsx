import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/** Weighted architectural easing — settles quietly like travertine on bronze pivots. */
export const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;

/** Balanced curtain timing used for photographic plate unveils and drawers. */
export const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: 0.05 } as const;

const MAJOR_TICKS = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100];

/**
 * Architectural drafting scale datum integrated along the bottom edge of the header.
 * Features etched minor and major ruler ticks, a deep charcoal-to-terracotta progress
 * line, and a gliding vertical vernier crosshair needle.
 */
export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 32,
    restDelta: 0.001,
  });

  const scaleX = smoothProgress;
  const cursorLeft = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const needleOpacity = useTransform(smoothProgress, [0, 0.012, 0.99, 1], [0, 1, 1, 0.9]);

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[10px] pointer-events-none select-none overflow-x-clip bg-[#F5F2EB]/60"
    >
      {/* Subtle etched minor drafting ticks across the full width */}
      <div
        className="absolute inset-x-0 bottom-0 h-[4px] opacity-60"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to right, #C4BCAE 0px, #C4BCAE 1px, transparent 1px, transparent 20px)',
        }}
      />

      {/* Major architectural datum ticks */}
      <div className="absolute inset-x-0 bottom-0 h-full">
        {MAJOR_TICKS.map((tick) => {
          const isQuarter = tick % 25 === 0;
          const isEdge = tick === 0 || tick === 100;
          return (
            <span
              key={tick}
              style={{ left: `${tick}%` }}
              className={`absolute bottom-0 w-[1px] bg-[#9E9587]/75 ${
                isEdge ? 'opacity-0' : '-translate-x-1/2'
              } ${isQuarter ? 'h-[8px]' : 'h-[5.5px] opacity-65'}`}
            />
          );
        })}
      </div>

      {/* Smooth dual-tone datum fill rule (deep charcoal warming into terracotta) */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#1C1A17] via-[#6B4230] to-[#9E5A3C]"
      />

      {/* Gliding vertical vernier crosshair needle riding the leading edge */}
      <motion.div
        style={{ left: cursorLeft, opacity: needleOpacity }}
        className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="block w-[4px] h-[4px] rotate-45 border border-[#9E5A3C] bg-[#F5F2EB] mb-[-1px]" />
        <span className="block w-[1.5px] h-[7px] bg-[#9E5A3C]" />
      </motion.div>
    </div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
}

/**
 * 1px horizontal drafting line that draws left-to-right on scroll entry.
 */
export function HairlineRule({ className = '', delay = 0 }: HairlineRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EASE_ARCHITECTURAL }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-[1px] w-full bg-[#DCD6CA] ${className}`}
    />
  );
}

interface StoneRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

/**
 * Calm vertical settle for prose, captions, and structured grids.
 */
export function StoneReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  immediate = false,
}: StoneRevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ y }}
        animate={{ y: 0 }}
        transition={{ duration: 0.78, delay, ease: EASE_ARCHITECTURAL }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1, y }}
      whileInView={{ y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.75, delay, ease: EASE_ARCHITECTURAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Clips a single display headline line cleanly from beneath its baseline.
 */
export function MaskedLine({ children, delay = 0, className = '' }: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay, ease: EASE_ARCHITECTURAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ArchitecturalCurtainProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Unveils photographic plates like linen curtains sliding off a framed print,
 * pairing clip-path reveal with a subtle scale settle.
 */
export function ArchitecturalCurtain({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: ArchitecturalCurtainProps) {
  const animProps = immediate
    ? {
        initial: { clipPath: 'inset(0% 0% 100% 0%)' },
        animate: { clipPath: 'inset(0% 0% 0% 0%)' },
      }
    : {
        initial: { clipPath: 'inset(10% 0% 0% 0%)' },
        whileInView: { clipPath: 'inset(0% 0% 0% 0%)' },
        viewport: VIEWPORT_ONCE,
      };

  const innerProps = immediate
    ? {
        initial: { scale: 1.07 },
        animate: { scale: 1 },
      }
    : {
        initial: { scale: 1.06 },
        whileInView: { scale: 1 },
        viewport: VIEWPORT_ONCE,
      };

  return (
    <motion.div
      {...animProps}
      transition={{ duration: 0.95, delay, ease: EASE_CURTAIN }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        {...innerProps}
        transition={{ duration: 1.15, delay, ease: EASE_ARCHITECTURAL }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface ParallaxPlateProps {
  children: React.ReactNode;
  className?: string;
  offsetPx?: number;
}

/**
 * Subtle scroll-linked parallax shift for large architectural imagery.
 * Only animates transform inside an overflow-hidden frame.
 */
export function ParallaxPlate({
  children,
  className = '',
  offsetPx = 28,
}: ParallaxPlateProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale: 1.09 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface PlateInspectWrapperProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
}

/**
 * Refined desktop hover inspection reticle scoped strictly inside a project plate.
 */
export function PlateInspectWrapper({
  children,
  label = 'View case study',
  className = '',
}: PlateInspectWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left + 14);
    mouseY.set(e.clientY - rect.top + 14);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.94 }}
        transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
        className="hidden lg:inline-flex items-center gap-1.5 pointer-events-none absolute top-0 left-0 z-20 px-3 py-1.5 bg-[#1C1A17]/92 text-[#F5F2EB] text-[11px] tracking-[0.04em] whitespace-nowrap"
      >
        <span>{label}</span>
        <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
      </motion.div>
    </div>
  );
}

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Subtle editorial cross-fade and settle between routes.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
    >
      {children}
    </motion.div>
  );
}
