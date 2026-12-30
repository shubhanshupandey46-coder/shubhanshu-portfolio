import { useState } from 'react';
import { Code2, Layers, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

const GROUP_ICONS: Record<SkillGroup['id'], typeof Code2> = {
  cs: Code2,
  ai: Layers,
  collab: Users,
};

export function Skills() {
  const [activeId, setActiveId] = useState<SkillGroup['id']>('cs');
  const reducedMotion = useReducedMotionPreference();

  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-y border-[#E2E1D9] bg-[#EEEDE6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div id="skills-heading">
            <SectionHeading
              surface="light"
              kicker="Capabilities"
              title="Core foundations & human strengths."
              subtitle="Grouped honestly around what I study, build, and lead — without inflated ratings or unlisted tools."
            />
          </div>

          <div
            role="tablist"
            aria-label="Skill groups"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#D8D7CE] bg-[#E5E4DC] p-1"
          >
            {SKILL_GROUPS.map((group) => {
              const Icon = GROUP_ICONS[group.id];
              const isActive = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(group.id)}
                  className={`relative flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-[#141518]' : 'text-[#52534D] hover:text-[#141518]'
                  }`}
                >
                  {isActive &&
                    (reducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[#FBFBF8] shadow-xs"
                      />
                    ) : (
                      <motion.span
                        layoutId="skill-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[#FBFBF8] shadow-xs"
                      />
                    ))}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{group.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            role="tabpanel"
            initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeGroup.items.map((item) => (
              <div
                key={item.name}
                className="sheet-card sheet-card-hover flex flex-col justify-between rounded-xl p-5 sm:p-6"
              >
                <p className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#141518]">
                  {item.name}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-[1.58] text-[#52534D]">
                  {item.context}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
