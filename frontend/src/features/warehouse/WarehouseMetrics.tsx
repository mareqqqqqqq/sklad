import { Skeleton } from '@/components/ui/Skeleton';
import { formatNumber } from '@/lib/format';
import type { WarehouseTotals } from './model';

const items: { key: keyof WarehouseTotals; label: string }[] = [
  { key: 'rows', label: 'Ряды' },
  { key: 'racks', label: 'Стеллажи' },
  { key: 'tiers', label: 'Ярусы · ячейки' },
];

export function WarehouseMetrics({ totals, loading }: { totals: WarehouseTotals | null; loading: boolean }) {
  return (
    <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map(({ key, label }) => (
        <div key={key} className="flex flex-col gap-2 rounded-card bg-surface px-6 py-5">
          <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{label}</dt>
          <dd className="m-0 font-display text-[36px] font-bold leading-none tracking-[-0.03em] tabular-nums">
            {totals ? formatNumber(totals[key]) : loading ? <Skeleton className="h-9 w-20" /> : '—'}
          </dd>
        </div>
      ))}
    </dl>
  );
}
