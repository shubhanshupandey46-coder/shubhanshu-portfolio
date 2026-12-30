import { ArrowUpRight, Download } from 'lucide-react';
import { MotionReveal } from '../components/ui/MotionReveal';
import { PORTRAITS, PROFILE } from '../data/portfolio';

interface AboutBentoProps {
  onOpenResume: () => void;
}

export function AboutBento({ onOpenResume }: AboutBentoProps) {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative scroll-mt-16 bg-[#F6F5F0] py-20 text-[#141518] sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Editorial About split integrating Photo #2 cleanly inside an archival sheet frame */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <MotionReveal className="mx-auto w-full max-w-[320px] sm:max-w-[350px] lg:col-span-4 lg:max-w-none">
            <figure className="group overflow-hidden rounded-2xl border border-[#E2E1D9] bg-[#FBFBF8] p-2.5 shadow-[0_18px_40px_-26px_rgba(20,21,24,0.28)]">
              <div className="aspect-[7/8] w-full overflow-hidden rounded-xl bg-[#EEEDE6]">
                <img
                  src={PORTRAITS.about.src}
                  alt={PORTRAITS.about.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between px-1 text-[12px] text-[#52534D]">
                <span className="font-medium text-[#141518]">{PROFILE.name}</span>
                <span className="font-mono text-[#686862]">{PROFILE.location}</span>
              </figcaption>
            </figure>
          </MotionReveal>

          <MotionReveal delay={0.07} className="lg:col-span-8">
            <p className="font-mono text-[12px] font-medium text-[#114B5F]">About</p>
            <h2
              id="overview-heading"
              className="font-display mt-3 text-[clamp(1.8rem,3.2vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#141518]"
            >
              {PROFILE.statement}
            </h2>

            <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.74] text-[#4E4F4A]">
              {PROFILE.about}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DCDCD3] pt-5 text-[13.5px] text-[#52534D]">
              <span>Artificial Intelligence</span>
              <span className="text-[#114B5F]" aria-hidden="true">
                ·
              </span>
              <span>Generative AI</span>
              <span className="text-[#114B5F]" aria-hidden="true">
                ·
              </span>
              <span>Problem-Solving</span>
              <span className="text-[#114B5F]" aria-hidden="true">
                ·
              </span>
              <span>Entrepreneurship &amp; Community</span>
            </div>
          </MotionReveal>
        </div>

        {/* Turn 3 4-tile Bento snapshot strip */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E1D9] bg-[#EEEDE6] p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11.5px] text-[#114B5F]">Current Focus</p>
                <h3 className="font-display mt-2.5 text-[20px] font-bold tracking-[-0.025em] text-[#141518]">
                  Foundations &amp; applied AI.
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#4E4F4A]">
                  C++, DSA, and OOP fundamentals alongside Generative AI, prompt engineering, and
                  AI-assisted workflows.
                </p>
              </div>
              <a
                href="#skills"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#114B5F] transition-colors hover:text-[#141518]"
              >
                <span>View skills</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#114B5F] p-6 text-[#F6F5F0] sm:p-7">
              <div>
                <p className="font-mono text-[11.5px] text-[#7AD7C9]">NEC · IIT Bombay</p>
                <p className="font-display mt-3 text-[44px] font-extrabold leading-none tracking-[-0.045em] tabular-nums">
                  207
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-[#D7F1EE]">
                  among approximately 1,000 competitors
                </p>
              </div>
              <a
                href="#achievements"
                className="mt-6 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#7AD7C9] hover:text-[#F6F5F0]"
              >
                <span>All milestones</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-2">
            <div className="sheet-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono text-[11.5px] text-[#686862]">Degree</p>
                <h3 className="font-display mt-2.5 text-[17px] font-bold leading-[1.28] text-[#141518]">
                  B.Tech CSE (AI &amp; ML)
                </h3>
                <p className="mt-1.5 text-[13px] text-[#52534D]">TIT Bhopal · RGPV</p>
              </div>
              <p className="mt-6 font-mono text-[12.5px] tabular-nums text-[#114B5F]">Exp. 2029</p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.14} className="lg:col-span-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl bg-[#141518] p-6 text-left text-[#F6F5F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E2128] sm:p-7"
            >
              <div>
                <p className="font-mono text-[11.5px] text-[#A6AAB3]">Resume PDF</p>
                <h3 className="font-display mt-2.5 text-[20px] font-bold tracking-[-0.025em]">
                  One-page overview.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-[#C8CCD4]">
                  Preview cleanly in-browser or download directly.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#7AD7C9] group-hover:text-[#F6F5F0]">
                <Download className="h-4 w-4" />
                <span>Open Resume</span>
              </span>
            </button>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
