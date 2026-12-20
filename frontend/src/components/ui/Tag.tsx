import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-field-line px-1.5 py-px text-[11px] font-semibold text-muted">
      {children}
    </span>
  );
}
