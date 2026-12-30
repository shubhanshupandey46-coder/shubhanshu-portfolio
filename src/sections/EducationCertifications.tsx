import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';

export function EducationCertifications() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-16 border-t border-[#E2E1D9] bg-[#EEEDE6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div id="credentials-heading">
          <SectionHeading
            surface="light"
            kicker="Credentials"
            title="Education & Certifications"
            subtitle="Compact snapshot of academic background and completed learning credentials."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-6">
            <div className="sheet-card h-full rounded-2xl p-6 sm:p-7">
              <p className="font-mono text-[11.5px] font-medium text-[#114B5F]">Education</p>
              <div className="mt-4 divide-y divide-[#E2E1D9]">
                {EDUCATION.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-1 py-4 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-[17px] font-bold text-[#141518]">
                        {item.degree}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] text-[#52534D]">
                        {item.institution}
                        {item.boardOrUniversity ? ` · ${item.boardOrUniversity}` : ''}
                      </p>
                    </div>
                    <span
                      className={`font-mono shrink-0 text-[12.5px] font-medium tabular-nums ${
                        idx === 0 ? 'text-[#114B5F]' : 'text-[#52534D]'
                      }`}
                    >
                      {item.periodOrScore}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.07} className="lg:col-span-6">
            <div className="flex h-full flex-col gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="sheet-card sheet-card-hover flex flex-1 flex-col justify-between rounded-2xl px-6 py-5 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-[#141518]">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-[#52534D]">{cert.issuer}</p>
                  </div>
                  {cert.note && (
                    <span className="mt-2 font-mono text-[12px] font-medium text-[#114B5F] sm:mt-0 sm:shrink-0">
                      {cert.note}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
