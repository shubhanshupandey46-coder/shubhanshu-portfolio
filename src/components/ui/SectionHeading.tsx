interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  surface?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  surface = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = surface === 'dark';

  return (
    <div className={`max-w-2xl ${className}`}>
      {kicker && (
        <p
          className={`font-mono text-[12px] font-medium tracking-[0.02em] ${
            isDark ? 'text-[#7AD7C9]' : 'text-[#114B5F]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-display mt-2.5 text-[clamp(1.85rem,3.3vw,2.55rem)] font-bold leading-[1.1] tracking-[-0.032em] ${
          isDark ? 'text-[#F6F5F0]' : 'text-[#141518]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-[15.5px] leading-[1.68] ${
            isDark ? 'text-[#A6AAB3]' : 'text-[#52534D]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
