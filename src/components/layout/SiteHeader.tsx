import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface SiteHeaderProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function SiteHeader({ activeSection, onOpenResume }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E2E1D9] bg-[#F6F5F0]/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-[#F6F5F0]/88 backdrop-blur-sm'
      }`}
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#114B5F]/75"
        />
      )}

      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-[16px] font-bold tracking-[-0.03em] text-[#141518] transition-opacity hover:opacity-75"
        >
          {PROFILE.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[14px] font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#141518]' : 'text-[#686862] hover:text-[#141518]'
                }`}
              >
                {item.label}
                {isActive &&
                  (reducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#114B5F]"
                    />
                  ) : (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#114B5F]"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#141518] px-4 py-2 text-[13px] font-medium text-[#F6F5F0] transition-colors duration-150 hover:bg-[#114B5F] md:inline-flex"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E1D9] bg-[#FBFBF8] text-[#141518] transition-colors hover:border-[#114B5F]/60 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E2E1D9] bg-[#FBFBF8] px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEEDE6] text-[#114B5F]'
                      : 'text-[#141518] hover:bg-[#EEEDE6]/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#141518] px-4 text-[14px] font-medium text-[#F6F5F0] transition-colors hover:bg-[#114B5F]"
            >
              Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
