import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ACHIEVEMENTS } from '../data/portfolio';

export function Achievements() {
  const [nec, hackathon, ...others] = ACHIEVEMENTS;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-16 border-t border-[#E2E1D9] bg-[#FBFBF8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div id="achievements-heading">
          <SectionHeading
            surface="light"
            kicker="Recognition"
            title="Milestones that mark the journey."
            subtitle="Verified hackathon placement, national challenge ranking, internal selection, and technical presentation."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <MotionReveal>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#114B5F] p-8 text-[#F6F5F0] sm:p-10">
              <div>
                <p className="font-mono text-[12px] text-[#7AD7C9]">{nec.label}</p>
                <p className="font-display mt-4 text-[clamp(3.2rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.045em] tabular-nums">
                  {nec.featuredStat}
                </p>
                <p className="mt-2 font-mono text-[13px] text-[#D7F1EE]">{nec.featuredUnit}</p>
              </div>
              <div className="mt-8 border-t border-[#F6F5F0]/16 pt-5">
                <h3 className="font-display text-[19px] font-bold">{nec.title}</h3>
                <p className="mt-1 text-[14px] text-[#CFE4E8]">{nec.context}</p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.07}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#141518] p-8 text-[#F6F5F0] sm:p-10">
              <div>
                <p className="font-mono text-[12px] text-[#7AD7C9]">{hackathon.label}</p>
                <p className="font-display mt-4 text-[clamp(2.35rem,4.5vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.038em]">
                  {hackathon.featuredStat}
                </p>
                <p className="mt-2 font-mono text-[13px] text-[#C8CCD4]">
                  {hackathon.featuredUnit}
                </p>
              </div>
              <div className="mt-8 border-t border-[#F6F5F0]/14 pt-5">
                <h3 className="font-display text-[19px] font-bold">{hackathon.title}</h3>
                <p className="mt-1 text-[14px] text-[#A6AAB3]">{hackathon.context}</p>
              </div>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2E1D9] pt-9 md:grid-cols-3">
          {others.map((item, idx) => (
            <MotionReveal key={item.id} delay={0.08 + idx * 0.05}>
              <p className="font-mono text-[11.5px] text-[#114B5F]">{item.label}</p>
              <h3 className="font-display mt-2 text-[19px] font-bold leading-[1.28] text-[#141518]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#52534D]">{item.context}</p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
