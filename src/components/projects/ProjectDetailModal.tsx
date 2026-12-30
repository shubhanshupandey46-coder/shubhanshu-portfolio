import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../../data/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const accentText =
    project.theme === 'artisan'
      ? 'text-[#E2B07E]'
      : project.theme === 'mystery'
        ? 'text-[#7AD7C9]'
        : 'text-[#9CB0FF]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0D10]/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="clean-scroll relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F6F5F0]/12 bg-[#1B1D22] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141518]">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1D22] via-[#1B1D22]/20 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F5F0]/22 bg-[#141518]/85 text-[#F6F5F0] transition-colors hover:border-[#F6F5F0]/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative -mt-8 px-6 pb-7 sm:px-9 sm:pb-9">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
            <span className={accentText}>{project.status}</span>
            <span className="text-[#F6F5F0]/25" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A6AAB3]">{project.subtitle}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display mt-2 text-[28px] font-bold tracking-[-0.03em] text-[#F6F5F0] sm:text-[34px]"
          >
            {project.title}
          </h3>

          <p className="mt-2 font-display text-[16px] font-medium text-[#E0E2E7]">
            {project.tagline}
          </p>

          <div className="mt-6 space-y-5">
            <p className="text-[15px] leading-[1.7] text-[#B4B8C0]">{project.summary}</p>

            <div>
              <h4 className="font-display text-[14px] font-semibold text-[#F6F5F0]">
                Key scope
              </h4>
              <ul className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.6] text-[#B4B8C0]">
                {project.details.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7AD7C9]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.foundation && project.foundation.length > 0 && (
              <div className="border-t border-[#F6F5F0]/10 pt-4">
                <h4 className="font-display text-[14px] font-semibold text-[#F6F5F0]">
                  Noted foundation
                </h4>
                <p className="mt-1.5 font-mono text-[12.5px] leading-[1.6] text-[#7AD7C9]">
                  {project.foundation.join(' · ')}
                </p>
              </div>
            )}

            {project.disclaimer && (
              <div className="rounded-xl border border-[#F6F5F0]/10 bg-[#141518]/75 p-4">
                <p className="text-[13.5px] leading-[1.6] text-[#D0D3D8]">{project.disclaimer}</p>
              </div>
            )}

            <div className="flex flex-col gap-4 border-t border-[#F6F5F0]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] leading-[1.55] text-[#A6AAB3] sm:max-w-[66%]">
                {project.linkNote}
              </p>
              <a
                href={project.verifiedUrl ?? PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F6F5F0] px-4 py-2.5 text-[13px] font-semibold text-[#141518] transition-colors hover:bg-[#7AD7C9]"
              >
                <span>
                  {project.verifiedUrl
                    ? project.verifiedUrlLabel ?? 'Open Project'
                    : 'GitHub Profile'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
