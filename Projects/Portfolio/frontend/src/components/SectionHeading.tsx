import type { ReactNode } from 'react';

export function SectionHeading({ number, label, title, children }: {
  number: string; label: string; title: ReactNode; children?: ReactNode;
}) {
  return <div className="section-heading">
    <p className="eyebrow"><span>{number}</span> {label}</p>
    <h2>{title}</h2>
    {children && <p className="section-description">{children}</p>}
  </div>;
}
