import type { ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function BentoCard({ children, className = '', interactive = false }: BentoCardProps) {
  return (
    <div
      className={`editorial-card rounded-2xl p-6 sm:p-7 ${
        interactive ? 'editorial-card-interactive' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
