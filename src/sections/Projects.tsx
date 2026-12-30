import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

type FilterValue = 'all' | ProjectItem['category'];

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All Work' },
  { value: 'live', label: 'Live Project' },
  { value: 'development', label: 'In Development' },
  { value: 'concept', label: 'Concept' },
];

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const reducedMotion = useReducedMotionPreference();

  const scamShield = PROJECTS.find((p) => p.id === 'scam-shield-ai')!;
  const signalLost = PROJECTS.find((p) => p.id === 'signal-lost')!;
  const karigarLink = PROJECTS.find((p) => p.id === 'karigarlink-ai')!;

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 overflow-hidden bg-[#141518] py-20 text-[#F6F5F0] sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div id="projects-heading">
            <SectionHeading
              surface="dark"
              kicker="Selected Work"
              title="Projects with distinct worlds and honest scope."
              subtitle="Presented as visual case studies — clearly distinguishing live work, active development, and SIH concept design."
            />
          </div>

          {/* Interactive segmented control with smooth spring background */}
          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#F6F5F0]/12 bg-[#1D1F24] p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.value)}
                  className={`relative cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 ${
                    active ? 'text-[#141518]' : 'text-[#A6AAB3] hover:text-[#F6F5F0]'
                  }`}
                >
                  {active &&
                    (reducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[#F6F5F0]"
                      />
                    ) : (
                      <motion.span
                        layoutId="project-filter-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[#F6F5F0]"
                      />
                    ))}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <div className="mt-12 space-y-6">
            {/* Flagship full-width horizontal split — Scam Shield AI */}
            <MotionReveal>
              <article
                onClick={() => onSelectProject(scamShield)}
                className="ink-card ink-card-hover group relative cursor-pointer overflow-hidden rounded-2xl bg-[#181B22]"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  <div className="relative overflow-hidden bg-[#0E1015] lg:col-span-7">
                    <img
                      src={scamShield.image}
                      alt={scamShield.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:min-h-[400px]"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                        <span className="text-[#FF9595]">{scamShield.status}</span>
                        <span className="text-[#F6F5F0]/25" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#9CB0FF]">AI Awareness</span>
                      </div>

                      <h3 className="font-display mt-3.5 text-[28px] font-bold tracking-[-0.03em] text-[#F6F5F0] sm:text-[34px]">
                        {scamShield.title}
                      </h3>

                      <p className="mt-2 font-display text-[15.5px] font-medium text-[#E0E2E7]">
                        {scamShield.tagline}
                      </p>

                      <p className="mt-4 text-[14.5px] leading-[1.68] text-[#A6AAB3]">
                        {scamShield.summary}
                      </p>

                      <p className="mt-4 text-[13px] leading-[1.58] text-[#9A9FA8]">
                        {scamShield.disclaimer}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#F6F5F0]/10 pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F6F5F0] transition-colors group-hover:text-[#7AD7C9]">
                        <span>Open case study</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="font-mono text-[12px] text-[#9A9FA8]">Web-based tool</span>
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>

            {/* Asymmetric second row — SIGNAL LOST (7 cols) & KarigarLink AI (5 cols) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <MotionReveal delay={0.06} className="lg:col-span-7">
                <article
                  onClick={() => onSelectProject(signalLost)}
                  className="ink-card ink-card-hover group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-[#11191E]"
                >
                  <div className="relative h-[265px] overflow-hidden bg-[#0A1014] sm:h-[300px]">
                    <img
                      src={signalLost.image}
                      alt={signalLost.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11191E] via-[#11191E]/25 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 pt-3 sm:p-8 sm:pt-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                        <span className="text-[#7AD7C9]">{signalLost.status}</span>
                        <span className="text-[#F6F5F0]/25" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#A6AAB3]">Mystery Game</span>
                      </div>

                      <h3 className="font-display mt-2.5 text-[26px] font-bold tracking-[-0.03em] text-[#F6F5F0]">
                        {signalLost.title}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#A6AAB3]">
                        {signalLost.summary}
                      </p>

                      {signalLost.foundation && (
                        <p className="mt-4 font-mono text-[12px] text-[#7AD7C9]/90">
                          {signalLost.foundation.join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#F6F5F0]/10 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                        <span>Inspect build</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="font-mono text-[12px] text-[#A6AAB3]">Reddit Devvit</span>
                    </div>
                  </div>
                </article>
              </MotionReveal>

              <MotionReveal delay={0.12} className="lg:col-span-5">
                <article
                  onClick={() => onSelectProject(karigarLink)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#C27849]/30 bg-[#1F1814] transition-all duration-250 hover:-translate-y-1 hover:border-[#E2B07E]/70"
                >
                  <div className="relative h-[265px] overflow-hidden bg-[#17120E] sm:h-[300px]">
                    <img
                      src={karigarLink.image}
                      alt={karigarLink.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1814] via-[#1F1814]/25 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 pt-3 sm:p-8 sm:pt-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                        <span className="text-[#E2B07E]">{karigarLink.status}</span>
                        <span className="text-[#F6F5F0]/25" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#C8B8A9]">Craft &amp; AI</span>
                      </div>

                      <h3 className="font-display mt-2.5 text-[26px] font-bold tracking-[-0.03em] text-[#F6F5F0]">
                        {karigarLink.title}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#D4C3B4]">
                        {karigarLink.summary}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#E2B07E]/20 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F6F5F0] group-hover:text-[#E2B07E]">
                        <span>Explore concept</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="font-mono text-[12px] text-[#C8B8A9]">Concept work</span>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            </div>
          </div>
        ) : (
          <div className="mt-12">
            {filtered.map((project) => (
              <MotionReveal key={project.id}>
                <article
                  onClick={() => onSelectProject(project)}
                  className="ink-card ink-card-hover group cursor-pointer overflow-hidden rounded-2xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative overflow-hidden lg:col-span-7">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:min-h-[380px]"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                      <div>
                        <p className="font-mono text-[12.5px] text-[#7AD7C9]">{project.status}</p>
                        <h3 className="font-display mt-2 text-[28px] font-bold text-[#F6F5F0]">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] font-medium text-[#D6DDF0]">
                          {project.subtitle}
                        </p>
                        <p className="mt-4 text-[15px] leading-[1.68] text-[#A6AAB3]">
                          {project.summary}
                        </p>
                      </div>
                      <span className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                        <span>View full details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
