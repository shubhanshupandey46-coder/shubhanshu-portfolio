import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[], defaultId = 'overview'): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const sorted = [...elements].sort((a, b) => a.offsetTop - b.offsetTop);
      const scrollMarker = window.scrollY + window.innerHeight * 0.28;
      let current = defaultId;

      for (const el of sorted) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = sorted[sorted.length - 1]?.id ?? current;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds, defaultId]);

  return activeId;
}
