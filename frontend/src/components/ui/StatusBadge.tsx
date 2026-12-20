import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const tones = {
  success: 'bg-success',
  neutral: 'bg-placeholder',
} as const;

interface StatusBadgeProps {
  tone: keyof typeof tones;
  children: ReactNode;
}

export function StatusBadge({ tone, children }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 text-[14px]">
      <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', tones[tone])} />
      {children}
    </span>
  );
}
