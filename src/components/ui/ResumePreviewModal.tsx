import { useEffect } from 'react';
import { Download, X, ExternalLink } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from '../../data/portfolio';

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0D10]/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#F6F5F0]/14 bg-[#141518] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#F6F5F0]/10 px-6 py-4">
          <div className="min-w-0">
            <h3
              id="resume-modal-title"
              className="font-display truncate text-[17px] font-semibold tracking-[-0.02em] text-[#F6F5F0]"
            >
              Shubhanshu Pandey — Resume
            </h3>
            <p className="text-[12.5px] text-[#A6AAB3]">One-page summary · Ready to download</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#114B5F] px-3.5 py-2 text-[13px] font-semibold text-[#F6F5F0] transition-colors hover:bg-[#17617A]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Open PDF in new tab"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#F6F5F0]/16 text-[#A6AAB3] transition-colors hover:border-[#F6F5F0]/40 hover:text-[#F6F5F0] sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#F6F5F0]/16 text-[#A6AAB3] transition-colors hover:border-[#F6F5F0]/40 hover:text-[#F6F5F0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Crisp printable white document sheet framed inside dark editorial chrome */}
        <div className="clean-scroll overflow-y-auto bg-[#0E1014] p-5 sm:p-8">
          <div className="mx-auto max-w-[680px] rounded-xl bg-white p-6 text-[#101827] shadow-xl sm:p-9">
            <div className="border-b border-[#E4EAF2] pb-5">
              <h4 className="font-display text-[24px] font-bold tracking-[-0.03em] text-[#101827]">
                {PROFILE.name}
              </h4>
              <p className="mt-1 text-[13.5px] font-medium text-[#2563EB]">
                {PROFILE.shortRole} · {PROFILE.institution}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#64748B]">
                <a href={PROFILE.phoneHref} className="hover:text-[#101827]">
                  {PROFILE.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.emailHref} className="hover:text-[#101827]">
                  {PROFILE.email}
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#2563EB]">
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.github} target="_blank" rel="noreferrer noopener" className="hover:text-[#2563EB]">
                  GitHub
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-5 text-[13px] leading-[1.55] text-[#475569]">
              <section>
                <h5 className="font-display text-[13px] font-semibold text-[#101827]">Profile</h5>
                <p className="mt-1">{PROFILE.about}</p>
              </section>

              <section>
                <h5 className="font-display text-[13px] font-semibold text-[#101827]">Education</h5>
                <div className="mt-1.5 space-y-2">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                      <div>
                        <span className="font-medium text-[#101827]">{edu.degree}</span>
                        <span className="text-[#64748B]">
                          {' '}
                          — {edu.institution}
                          {edu.boardOrUniversity ? ` (${edu.boardOrUniversity})` : ''}
                        </span>
                      </div>
                      <span className="font-mono shrink-0 text-[12px] text-[#64748B] tabular-nums">
                        {edu.periodOrScore}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h5 className="font-display text-[13px] font-semibold text-[#101827]">Skills</h5>
                <p className="mt-1">
                  <span className="font-medium text-[#101827]">Technical:</span>{' '}
                  {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                </p>
                <p className="mt-1">
                  <span className="font-medium text-[#101827]">Soft Skills:</span>{' '}
                  {SOFT_SKILLS.join(' · ')}
                </p>
              </section>

              <section>
                <h5 className="font-display text-[13px] font-semibold text-[#101827]">Projects</h5>
                <div className="mt-1.5 space-y-2.5">
                  {PROJECTS.map((p) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-[#101827]">
                          {p.title} — {p.subtitle}
                        </span>
                        <span className="text-[12px] text-[#2563EB]">{p.status}</span>
                      </div>
                      <p className="mt-0.5">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <section>
                  <h5 className="font-display text-[13px] font-semibold text-[#101827]">Leadership</h5>
                  <ul className="mt-1.5 space-y-1.5">
                    {LEADERSHIP.map((l) => (
                      <li key={l.id}>
                        <span className="font-medium text-[#101827]">{l.role}</span> — {l.organization}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h5 className="font-display text-[13px] font-semibold text-[#101827]">Certifications</h5>
                  <ul className="mt-1.5 space-y-1.5">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        <span className="font-medium text-[#101827]">{c.title}</span> — {c.issuer}
                        {c.note ? ` (${c.note})` : ''}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section>
                <h5 className="font-display text-[13px] font-semibold text-[#101827]">Achievements</h5>
                <ul className="mt-1.5 space-y-1">
                  {ACHIEVEMENTS.map((a) => (
                    <li key={a.id}>
                      <span className="font-medium text-[#101827]">{a.title}</span> — {a.context}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
