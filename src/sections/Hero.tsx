import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTRAITS, PROFILE } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const reducedMotion = useReducedMotionPreference();

  const fadeUp = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const photoAnim = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.98, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 0.66, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden bg-[#F6F5F0] text-[#141518]"
    >
      {/* Subtle architectural grid on warm archival linen */}
      <div
        aria-hidden="true"
        className="bg-archival-grid pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial headline & positioning */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="font-mono text-[12.5px] font-medium tracking-[0.02em] text-[#114B5F]"
            >
              {PROFILE.shortRole} · {PROFILE.location}
            </motion.p>

            <motion.h1
              {...fadeUp(0.06)}
              className="font-display mt-5 text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.038em] text-[#141518]"
            >
              I build ideas into meaningful digital{' '}
              <span className="text-[#114B5F]">experiences.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 max-w-[50ch] text-[16.5px] leading-[1.7] text-[#4E4F4A] sm:text-[18px]"
            >
              {PROFILE.name} — Computer Science, AI &amp; ML student, builder and campus community
              leader exploring Generative AI, problem-solving, and product thinking.
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#141518] px-6 py-3 text-[14.5px] font-semibold text-[#F6F5F0] transition-colors duration-200 hover:bg-[#114B5F]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D8D7CE] bg-[#FBFBF8] px-6 py-3 text-[14.5px] font-medium text-[#141518] transition-colors duration-200 hover:border-[#114B5F]/60 hover:text-[#114B5F]"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap px-2 text-[14px] font-medium text-[#4E4F4A] underline decoration-[#4E4F4A]/35 underline-offset-4 transition-colors hover:text-[#114B5F] hover:decoration-[#114B5F]"
              >
                Resume PDF
              </button>
            </motion.div>
          </div>

          {/* Right obsidian showcase container integrating Photo #1 naturally */}
          <motion.div
            {...photoAnim}
            className="order-1 mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:order-2 lg:col-span-5 lg:max-w-none"
          >
            <div className="group relative overflow-hidden rounded-2xl bg-[#141518] shadow-[0_26px_54px_-24px_rgba(20,21,24,0.42)]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#141518]">
                <img
                  src={PORTRAITS.hero.src}
                  alt={PORTRAITS.hero.alt}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141518]/85 via-[#141518]/35 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-5 pt-4">
                <div>
                  <p className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#F6F5F0]">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[11.5px] text-[#7AD7C9]">AI &amp; ML · 2029</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean 4-column editorial anchor strip */}
        <motion.div
          {...fadeUp(0.24)}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-[#DCDCD3] pt-7 sm:mt-16 sm:grid-cols-4 sm:gap-8"
        >
          <div>
            <p className="text-[12px] font-medium text-[#686862]">Institution</p>
            <p className="font-display mt-1 text-[14.5px] font-semibold text-[#141518]">
              TIT Bhopal (RGPV)
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#686862]">Academic Year</p>
            <p className="font-mono mt-1 text-[14px] font-medium tabular-nums text-[#141518]">
              2nd Year · 2029
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#686862]">NEC, IIT Bombay</p>
            <p className="font-mono mt-1 text-[14px] font-medium tabular-nums text-[#114B5F]">
              Rank 207 / ~1,000
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#686862]">Community</p>
            <p className="font-display mt-1 text-[14.5px] font-semibold text-[#141518]">
              E-Cell &amp; CodeCrate
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
