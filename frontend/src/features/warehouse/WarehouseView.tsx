import { lazy, Suspense } from 'react';
import { Skeleton } from '@/components/ui/Skeleton';
import type { FocusRequest } from './focus';
import type { ZoneEntry } from './model';
import { PlanView } from './PlanView';

const WarehouseScene = lazy(() => import('./scene/WarehouseScene'));

export type ViewMode = 'plan' | '3d';

interface WarehouseViewProps {
  mode: ViewMode;
  zone: ZoneEntry;
  selectedCode: string | null;
  focus: FocusRequest | null;
  onSelect: (code: string) => void;
}

export const VIEW_HEIGHT = 'h-[clamp(440px,calc(100dvh-420px),760px)]';

export function WarehouseView({ mode, zone, selectedCode, focus, onSelect }: WarehouseViewProps) {
  return (
    <section
      aria-label={mode === 'plan' ? `План зоны ${zone.zoneNumber}` : `3D-модель зоны ${zone.zoneNumber}`}
      className={`relative overflow-hidden rounded-card bg-surface ${VIEW_HEIGHT}`}
    >
      {mode === 'plan' ? (
        <PlanView zone={zone} selectedCode={selectedCode} focus={focus} onSelect={onSelect} />
      ) : (
        <Suspense fallback={<ViewSkeleton label="Загружаем 3D-модель…" />}>
          <WarehouseScene key={zone.zoneNumber} zone={zone} selectedCode={selectedCode} focus={focus} onSelect={onSelect} />
        </Suspense>
      )}
    </section>
  );
}

export function ViewSkeleton({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-col gap-5 p-6">
      <span role="status" className="text-[13px] text-muted">
        {label}
      </span>
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-4">
          <Skeleton className="h-4 w-[72px]" />
          <Skeleton className="h-[72px] flex-1" />
        </div>
      ))}
    </div>
  );
}
