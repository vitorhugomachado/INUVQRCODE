import type { ReactNode } from 'react';

type SectionLabelProps = {
  index: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
};

export function SectionLabel({ index, children, tone = 'dark', className = '' }: SectionLabelProps) {
  return (
    <div className={`section-label section-label--${tone} ${className}`}>
      <span className="section-label__index">{index}</span>
      <span className="section-label__line" aria-hidden="true" />
      <span className="section-label__text">{children}</span>
    </div>
  );
}
