import type { ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import { iconButtonClass } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type OverlayKind = 'dialog' | 'drawer' | 'panel';

interface OverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kind: OverlayKind;
  labelledBy: string;
  children: ReactNode;
}

const contentBase = 'box-border flex max-w-full flex-col overflow-auto rounded-panel bg-paper p-7 text-ink outline-none';

export function Overlay({ open, onOpenChange, kind, labelledBy, children }: OverlayProps) {
  if (kind === 'panel') {
    return (
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} modal={false}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Content
            aria-labelledby={labelledBy}
            aria-describedby={undefined}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            className={cn(
              contentBase,
              'fixed bottom-3 right-3 top-3 z-40 w-[440px] gap-6 shadow-panel animate-[slide-in_160ms_ease-out]',
            )}
          >
            {children}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    );
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            'fixed inset-0 z-50 flex bg-frame/55 font-sans animate-[fade-in_120ms_ease-out]',
            kind === 'dialog' ? 'items-center justify-center overflow-y-auto p-6' : 'items-stretch justify-end p-3',
          )}
        >
          <DialogPrimitive.Content
            aria-labelledby={labelledBy}
            aria-describedby={undefined}
            className={cn(
              contentBase,
              kind === 'dialog' ? 'w-[600px] gap-5' : 'w-[500px] gap-6 animate-[slide-in_160ms_ease-out]',
            )}
          >
            {children}
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function OverlayTitle({ id, size = 'lg', children }: { id: string; size?: 'md' | 'lg'; children: ReactNode }) {
  return (
    <DialogPrimitive.Title
      id={id}
      className={cn(
        'm-0 font-display font-bold',
        size === 'lg' ? 'text-[32px] leading-[1.1] tracking-[-0.035em]' : 'text-[26px] tracking-[-0.03em]',
      )}
    >
      {children}
    </DialogPrimitive.Title>
  );
}

export function OverlayClose() {
  return (
    <DialogPrimitive.Close aria-label="Закрыть" title="Закрыть" className={iconButtonClass}>
      <XIcon />
    </DialogPrimitive.Close>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{children}</span>;
}

export function OverlayHeader({ eyebrow }: { eyebrow: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Eyebrow>{eyebrow}</Eyebrow>
      <OverlayClose />
    </div>
  );
}

export function DetailList({ children }: { children: ReactNode }) {
  return <dl className="m-0 flex flex-col">{children}</dl>;
}

export function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-line py-4">
      <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="m-0 text-[16px] font-medium">{children}</dd>
    </div>
  );
}

export function OverlaySkeleton({ titleId, label }: { titleId: string; label: string }) {
  return (
    <>
      <OverlayTitle id={titleId}>
        <span className="sr-only">{label}</span>
        <span aria-hidden="true" className="block h-8 w-3/4 animate-pulse rounded-md bg-skeleton" />
      </OverlayTitle>
      <div aria-hidden="true" className="flex flex-col">
        {[40, 70, 55, 80].map((width) => (
          <div key={width} className="flex flex-col gap-2.5 border-t border-line py-4">
            <span className="block h-3 w-16 animate-pulse rounded-md bg-skeleton" />
            <span className="block h-4 animate-pulse rounded-md bg-skeleton" style={{ width: `${width}%` }} />
          </div>
        ))}
      </div>
    </>
  );
}
