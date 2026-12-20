import type { ReactNode } from 'react';
import { sectionInfo, type SectionKey } from './navigation';

interface PageHeaderProps {
  section: SectionKey;
  actions?: ReactNode;
}

export function PageHeader({ section, actions }: PageHeaderProps) {
  const { label, number } = sectionInfo(section);
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div className="flex items-start gap-3">
        <PageTitle>{label}</PageTitle>
        <span aria-hidden="true" className="font-display text-[20px] font-semibold text-accent-ink">
          {number}
        </span>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="m-0 font-display text-[64px] font-bold uppercase leading-[0.95] tracking-[-0.045em]">{children}</h1>
  );
}
