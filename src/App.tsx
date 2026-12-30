import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import { ResumePreviewModal } from './components/ui/ResumePreviewModal';
import { NAV_ITEMS, type ProjectItem } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { AboutBento } from './sections/AboutBento';
import { Skills } from './sections/Skills';
import { Leadership } from './sections/Leadership';
import { Achievements } from './sections/Achievements';
import { EducationCertifications } from './sections/EducationCertifications';
import { Contact } from './sections/Contact';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS, 'projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F5F0] text-[#141518]">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#114B5F] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F6F5F0]"
        >
          Skip to main content
        </a>

        <SiteHeader
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <Projects onSelectProject={setSelectedProject} />
          <AboutBento onOpenResume={() => setResumeOpen(true)} />
          <Skills />
          <Leadership />
          <Achievements />
          <EducationCertifications />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>

        <SiteFooter />

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumePreviewModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
