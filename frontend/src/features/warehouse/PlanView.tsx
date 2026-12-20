import { useEffect, useRef } from 'react';
import { formatNumber, plural } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { FocusRequest } from './focus';
import type { RackEntry, ZoneEntry } from './model';

interface PlanViewProps {
  zone: ZoneEntry;
  selectedCode: string | null;
  focus: FocusRequest | null;
  onSelect: (code: string) => void;
}

const PX_PER_METER = 36;
const MIN_RACK_WIDTH = 56;

function rackWidth(rack: RackEntry) {
  return Math.max(MIN_RACK_WIDTH, Math.round((rack.length / 1000) * PX_PER_METER));
}

function rackLabel(rack: RackEntry) {
  const count = rack.tiers.length;
  return `Стеллаж ${rack.code}, ${count} ${plural(count, ['ярус', 'яруса', 'ярусов'])}`;
}

export function PlanView({ zone, selectedCode, focus, onSelect }: PlanViewProps) {
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    if (!focus) return;
    const element = buttons.current.get(focus.code);
    element?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    element?.focus({ preventScroll: true });
  }, [focus]);

  if (zone.rows.length === 0) {
    return <p className="m-0 p-6 text-[15px] text-subtle">В зоне {zone.zoneNumber} пока нет рядов.</p>;
  }

  return (
    <div className="h-full overflow-auto p-6">
      <ol aria-label={`Ряды зоны ${zone.zoneNumber}`} className="m-0 flex w-max min-w-full list-none flex-col gap-0 p-0">
        {zone.rows.map((row, index) => (
          <li key={row.rowNumber} className="flex flex-col">
            {index > 0 && (
              <div aria-hidden="true" className="my-3 flex items-center gap-3 pl-[88px]">
                <span className="h-px flex-1 border-t border-dashed border-line-strong" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-placeholder">проход</span>
                <span className="h-px flex-1 border-t border-dashed border-line-strong" />
              </div>
            )}
            <div className="flex items-center gap-4">
              <span className="w-[72px] shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Ряд <span className="font-mono text-[15px] text-ink">{row.rowNumber}</span>
              </span>
              {row.racks.length === 0 ? (
                <span className="text-[14px] text-subtle">Стеллажей нет</span>
              ) : (
                <ul className="m-0 flex list-none gap-1.5 rounded-[14px] bg-paper p-1.5">
                  {row.racks.map((rack) => {
                    const selected = rack.code === selectedCode;
                    return (
                      <li key={rack.code}>
                        <button
                          ref={(element) => {
                            if (element) buttons.current.set(rack.code, element);
                            else buttons.current.delete(rack.code);
                          }}
                          type="button"
                          aria-pressed={selected}
                          aria-label={rackLabel(rack)}
                          title={`${rack.code} · ${formatNumber(rack.length)} × ${formatNumber(rack.depth)} мм`}
                          onClick={() => onSelect(rack.code)}
                          style={{ width: rackWidth(rack) }}
                          className={cn(
                            'flex h-[72px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border font-[inherit] transition-colors',
                            selected
                              ? 'border-accent bg-accent text-ink'
                              : 'border-line-strong bg-surface text-ink hover:border-ink hover:bg-accent-soft',
                          )}
                        >
                          <span className="font-mono text-[17px] font-bold leading-none">{rack.rackNumber}</span>
                          <span className={cn('text-[11px] leading-none', selected ? 'text-ink' : 'text-subtle')}>
                            {rack.tiers.length} яр.
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
