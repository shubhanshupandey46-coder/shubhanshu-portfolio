import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { MotionReveal } from '../components/ui/MotionReveal';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onOpenResume: () => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-[#141518] pb-20 pt-20 text-[#F6F5F0] sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium text-[#7AD7C9]">Get In Touch</p>
            <h2
              id="contact-heading"
              className="font-display mt-3 text-[clamp(2.15rem,4.3vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.036em] text-[#F6F5F0]"
            >
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#A6AAB3]">
              Open to internships, AI/ML collaborations, hackathons, and student-community
              initiatives.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[48px] w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F6F5F0] px-6 py-3 text-[14px] font-semibold text-[#141518] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7AD7C9]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <MotionReveal>
            <div className="ink-card ink-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <Mail className="h-5 w-5 text-[#7AD7C9]" aria-hidden="true" />
                <p className="mt-5 font-mono text-[11.5px] text-[#9A9FA8]">Email</p>
                <a
                  href={PROFILE.emailHref}
                  className="font-display mt-1 block break-all text-[15px] font-semibold text-[#F6F5F0] hover:text-[#7AD7C9]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F6F5F0]/10 pt-3.5">
                <a
                  href={PROFILE.emailHref}
                  className="text-[13px] font-medium text-[#F6F5F0] hover:text-[#7AD7C9]"
                >
                  Send email
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-[#A6AAB3] hover:text-[#F6F5F0]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7AD7C9]" />
                      <span className="text-[#7AD7C9]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.05}>
            <div className="ink-card ink-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <Phone className="h-5 w-5 text-[#7AD7C9]" aria-hidden="true" />
                <p className="mt-5 font-mono text-[11.5px] text-[#9A9FA8]">Phone</p>
                <a
                  href={PROFILE.phoneHref}
                  className="font-display mt-1 block text-[16px] font-semibold tabular-nums text-[#F6F5F0] hover:text-[#7AD7C9]"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F6F5F0]/10 pt-3.5">
                <a
                  href={PROFILE.phoneHref}
                  className="text-[13px] font-medium text-[#F6F5F0] hover:text-[#7AD7C9]"
                >
                  Call now
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-[#A6AAB3] hover:text-[#F6F5F0]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7AD7C9]" />
                      <span className="text-[#7AD7C9]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full"
            >
              <div className="ink-card ink-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#7AD7C9] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <p className="mt-5 font-mono text-[11.5px] text-[#9A9FA8]">LinkedIn</p>
                  <p className="font-display mt-1 text-[15.5px] font-semibold text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                    shubhanshupandey-eng
                  </p>
                </div>
                <p className="mt-6 border-t border-[#F6F5F0]/10 pt-3.5 text-[13px] font-medium text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                  Connect on LinkedIn
                </p>
              </div>
            </a>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group block h-full"
            >
              <div className="ink-card ink-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#7AD7C9] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <p className="mt-5 font-mono text-[11.5px] text-[#9A9FA8]">GitHub</p>
                  <p className="font-display mt-1 break-all text-[15px] font-semibold text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                    shubhanshupandey46-coder
                  </p>
                </div>
                <p className="mt-6 border-t border-[#F6F5F0]/10 pt-3.5 text-[13px] font-medium text-[#F6F5F0] group-hover:text-[#7AD7C9]">
                  View GitHub profile
                </p>
              </div>
            </a>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
