import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { LEADERSHIP } from '../data/portfolio';

export function Leadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="scroll-mt-16 bg-[#F6F5F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div id="leadership-heading">
          <SectionHeading
            surface="light"
            kicker="Leadership & Community"
            title="Building student ecosystems alongside code."
            subtitle="Experience grounded in entrepreneurship initiatives, campus outreach, and structured event execution."
          />
        </div>

        <div className="mt-12 border-y border-[#DCDCD3]">
          {LEADERSHIP.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06}>
              <article className="group grid grid-cols-1 gap-4 border-b border-[#DCDCD3] py-8 transition-colors duration-200 last:border-b-0 hover:bg-[#EFEFE8]/70 sm:px-4 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-mono text-[11.5px] text-[#114B5F]">{item.scope}</p>
                  <h3 className="font-display mt-1.5 text-[23px] font-bold tracking-[-0.028em] text-[#141518] transition-colors group-hover:text-[#114B5F] sm:text-[26px]">
                    {item.organization}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="font-display text-[17px] font-semibold text-[#2E302C]">
                    {item.role}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <p className="text-[14.5px] leading-[1.68] text-[#4E4F4A]">{item.summary}</p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
