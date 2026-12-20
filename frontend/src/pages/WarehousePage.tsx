import { useCallback, useMemo, useState } from 'react';
import { BoxIcon, MapIcon } from 'lucide-react';
import { useWarehouseLayout } from '@/api/layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyPanel, ErrorPanel } from '@/components/states/states';
import { FilterChips } from '@/components/ui/FilterChips';
import { cn } from '@/lib/utils';
import type { FocusRequest } from '@/features/warehouse/focus';
import { buildWarehouse, type RackEntry } from '@/features/warehouse/model';
import { RackPanel } from '@/features/warehouse/RackPanel';
import { RackSearch } from '@/features/warehouse/RackSearch';
import { WarehouseMetrics } from '@/features/warehouse/WarehouseMetrics';
import { VIEW_HEIGHT, ViewSkeleton, WarehouseView, type ViewMode } from '@/features/warehouse/WarehouseView';

const MODES = [
  {
    value: 'plan',
    label: (
      <>
        <MapIcon aria-hidden="true" />
        План
      </>
    ),
  },
  {
    value: '3d',
    label: (
      <>
        <BoxIcon aria-hidden="true" />
        3D
      </>
    ),
  },
] as const;

export function WarehousePage() {
  const { data, isPending, isError, error, refetch, isFetching } = useWarehouseLayout();
  const model = useMemo(() => (data ? buildWarehouse(data) : null), [data]);
  const [mode, setMode] = useState<ViewMode>('plan');
  const [zoneNumber, setZoneNumber] = useState<string | null>(null);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [focus, setFocus] = useState<FocusRequest | null>(null);

  const zone = model?.zones.find((z) => z.zoneNumber === zoneNumber) ?? model?.zones[0] ?? null;
  const selectedRack = (selectedCode && model?.racks.get(selectedCode)) || null;

  const selectRack = useCallback((code: string) => setSelectedCode(code), []);
  const handleFound = useCallback((rack: RackEntry) => {
    setZoneNumber(rack.zoneNumber);
    setSelectedCode(rack.code);
    setFocus({ code: rack.code, nonce: Date.now() });
  }, []);

  let content;
  if (isPending) {
    content = (
      <div className={`overflow-hidden rounded-card bg-surface ${VIEW_HEIGHT}`}>
        <ViewSkeleton label="Загружаем структуру склада…" />
      </div>
    );
  } else if (isError) {
    content = (
      <div className="overflow-hidden rounded-card bg-surface">
        <ErrorPanel title="Не удалось загрузить структуру склада" error={error} onRetry={() => refetch()} retrying={isFetching} />
      </div>
    );
  } else if (!zone) {
    content = (
      <div className="overflow-hidden rounded-card bg-surface">
        <EmptyPanel title="Структура склада не заведена">Когда появятся зоны, ряды и стеллажи, схема отобразится здесь.</EmptyPanel>
      </div>
    );
  } else {
    content = (
      <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {model && model.zones.length > 1 ? (
            <FilterChips
              label="Зона склада"
              options={model.zones.map((z) => ({ value: z.zoneNumber, label: `Зона ${z.zoneNumber} · ${z.name}` }))}
              value={zone.zoneNumber}
              onChange={setZoneNumber}
            />
          ) : (
            <p className="m-0 text-[15px] font-semibold">
              Зона {zone.zoneNumber} · {zone.name}
            </p>
          )}
          <FilterChips label="Вид схемы" options={MODES} value={mode} onChange={setMode} />
        </div>
        <WarehouseView mode={mode} zone={zone} selectedCode={selectedCode} focus={focus} onSelect={selectRack} />
      </>
    );
  }

  return (
    <>
      <div className={cn('flex flex-col gap-5 transition-[padding] duration-200', selectedRack && 'xl:pr-[428px]')}>
        <PageHeader section="warehouse" actions={<RackSearch model={model} onFound={handleFound} />} />
        <WarehouseMetrics totals={model?.totals ?? null} loading={isPending} />
        {content}
      </div>
      <RackPanel rack={selectedRack} onClose={() => setSelectedCode(null)} />
    </>
  );
}
