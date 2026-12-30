import { NAV_ITEMS, PROFILE } from '../../data/portfolio';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#F6F5F0]/10 bg-[#141518] text-[#F6F5F0]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#F6F5F0]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-[13px] text-[#A4A7AE]">
            {PROFILE.shortRole} · {PROFILE.institution}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#A4A7AE]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap transition-colors hover:text-[#F6F5F0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-[13px] font-medium text-[#A4A7AE]">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-[#7AD7C9]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="whitespace-nowrap transition-colors hover:text-[#7AD7C9]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.emailHref}
            className="whitespace-nowrap transition-colors hover:text-[#7AD7C9]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
