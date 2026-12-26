import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_ARCHITECTURAL, ReadingProgressBar } from './MotionPrimitives';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/works', label: 'Works', end: false },
  { to: '/practice', label: 'Practice', end: false },
];

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#1C1A17]">
      {/* Strict 3-zone top bar: Wordmark — Nav links — 1 primary action */}
      <header
        className={`sticky top-0 z-40 border-b border-[#DCD6CA] transition-colors duration-300 ${
          scrolled ? 'bg-[#F5F2EB]/98 backdrop-blur-[4px]' : 'bg-[#F5F2EB]/92'
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 flex items-center justify-between gap-8 transition-[height] duration-300 ease-out ${
            scrolled ? 'h-[60px]' : 'h-[68px]'
          }`}
        >
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-serif text-[23px] md:text-[25px] font-medium tracking-[-0.015em] text-[#1C1A17] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            Atelier Vane
          </Link>

          {/* Zone 2: Clean single-line text navigation links with shared sliding hairline indicator */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-9 text-[13px] tracking-[0.02em] text-[#5C564D]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1A17]"
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-[#1C1A17]' : ''}>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="primary-nav-indicator"
                        transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9E5A3C]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <NavLink
              to="/inquire"
              className={({ isActive }) =>
                `hidden sm:inline-flex items-center justify-center px-5 py-2 text-[12px] font-medium tracking-[0.04em] border transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#9E5A3C] border-[#9E5A3C] text-[#F5F2EB]'
                    : 'bg-[#1C1A17] border-[#1C1A17] text-[#F5F2EB] hover:bg-[#9E5A3C] hover:border-[#9E5A3C]'
                }`
              }
            >
              Inquire
            </NavLink>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="md:hidden relative inline-flex items-center justify-center w-10 h-10 border border-[#DCD6CA] text-[#1C1A17] hover:border-[#1C1A17] transition-colors"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                className="absolute w-5 h-px bg-current"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                className="absolute w-5 h-px bg-current"
              />
            </button>
          </div>
        </div>

        {/* Ultra-thin terracotta scroll progress datum */}
        <ReadingProgressBar />

        {/* Animated Mobile navigation drawer */}
        <AnimatePresence>
          {menuOpen && (
            <div className="md:hidden fixed inset-0 z-50">
              <motion.button
                type="button"
                aria-label="Close navigation menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
                onClick={() => setMenuOpen(false)}
                className="absolute inset-0 h-full w-full bg-[#1C1A17]/40 backdrop-blur-xs"
              />
              <motion.aside
                id="mobile-navigation-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.52, ease: EASE_ARCHITECTURAL }}
                className="absolute right-0 top-0 flex h-dvh w-[82vw] max-w-sm flex-col border-l border-[#DCD6CA] bg-[#F5F2EB] px-7 pb-8 pt-6 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-5">
                  <span className="text-[11px] tracking-[0.12em] text-[#5C564D]">
                    ATELIER VANE
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#DCD6CA] text-[#1C1A17] hover:border-[#1C1A17] transition-colors"
                  >
                    <span className="relative block h-5 w-5">
                      <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                      <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                    </span>
                  </button>
                </div>

                <nav aria-label="Mobile" className="flex flex-col pt-7">
                  {[...NAV_LINKS, { to: '/inquire', label: 'Inquire', end: false }].map(
                    (item, idx) => (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.12 + idx * 0.07,
                          duration: 0.42,
                          ease: EASE_ARCHITECTURAL,
                        }}
                        className="border-b border-[#DCD6CA]"
                      >
                        <NavLink
                          to={item.to}
                          end={item.end}
                          className={({ isActive }) =>
                            `flex items-baseline gap-4 py-5 font-serif text-[32px] leading-none transition-colors ${
                              isActive ? 'text-[#9E5A3C]' : 'text-[#1C1A17]'
                            }`
                          }
                        >
                          <span className="font-sans text-[11px] tracking-[0.08em] text-[#9E5A3C]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item.label}</span>
                        </NavLink>
                      </motion.div>
                    )
                  )}
                </nav>

                <div className="mt-auto space-y-6">
                  <p className="text-[12px] tracking-[0.04em] text-[#5C564D]">
                    London <span className="mx-1 text-[#9E5A3C]">·</span> Lisbon
                    <span className="mx-1 text-[#9E5A3C]">·</span> Lagos
                  </p>
                  <a
                    href="https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between border border-[#1C1A17] bg-[#1C1A17] px-5 py-4 text-[13px] tracking-[0.02em] text-[#F5F2EB] transition-colors hover:bg-[#9E5A3C] hover:border-[#9E5A3C]"
                  >
                    <span>Start a conversation</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 w-full">{children}</main>

      {/* Minimal single-line footer with studio locations, nav links, and subtle attribution */}
      <footer className="border-t border-[#DCD6CA] bg-[#F5F2EB]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-[12px] text-[#5C564D]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-[#1C1A17] font-medium">Atelier Vane</span>
            <span aria-hidden="true">·</span>
            <span>London</span>
            <span aria-hidden="true">·</span>
            <span>Lisbon</span>
            <span aria-hidden="true">·</span>
            <span>Lagos</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link to="/" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap">
              Overview
            </Link>
            <Link to="/works" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap">
              Works
            </Link>
            <Link to="/practice" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap">
              Practice
            </Link>
            <Link to="/inquire" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap">
              Inquire
            </Link>
          </nav>

          <a
            href="https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5C564D] hover:text-[#1C1A17] transition-colors whitespace-nowrap"
          >
            Designed &amp; built by Igwebuike Tochukwu Benjamin
          </a>
        </div>
      </footer>
    </div>
  );
}
