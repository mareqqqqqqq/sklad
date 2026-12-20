import type { ReactNode } from 'react';
import { CircleAlertIcon } from 'lucide-react';

interface FormBannerProps {
  children: ReactNode;
  action?: ReactNode;
}

export function FormBanner({ children, action }: FormBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-2xl border border-danger-line bg-danger-soft px-5 py-3.5 text-danger-ink"
    >
      <div className="flex flex-[1_1_320px] items-start gap-2.5 text-[14px] leading-[1.45]">
        <CircleAlertIcon aria-hidden="true" className="size-5 shrink-0" />
        <span>{children}</span>
      </div>
      {action}
    </div>
  );
}
