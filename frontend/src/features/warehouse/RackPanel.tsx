import { DetailList, DetailRow, Overlay, OverlayHeader, OverlayTitle } from '@/components/overlay/Overlay';
import { formatKilograms, formatMillimeters, formatNumber, plural } from '@/lib/format';
import type { RackEntry } from './model';

const TITLE_ID = 'rack-title';

interface RackPanelProps {
  rack: RackEntry | null;
  onClose: () => void;
}

export function RackPanel({ rack, onClose }: RackPanelProps) {
  return (
    <Overlay open={rack !== null} onOpenChange={(next) => !next && onClose()} kind="panel" labelledBy={TITLE_ID}>
      {rack && <RackDetails rack={rack} />}
    </Overlay>
  );
}

function RackDetails({ rack }: { rack: RackEntry }) {
  const count = rack.tiers.length;
  return (
    <>
      <OverlayHeader eyebrow={`Стеллаж · зона ${rack.zoneNumber}`} />
      <OverlayTitle id={TITLE_ID}>
        <span className="font-mono">{rack.code}</span>
      </OverlayTitle>
      <DetailList>
        <DetailRow label="Зона">
          {rack.zoneNumber} · {rack.zoneName}
        </DetailRow>
        <DetailRow label="Ряд · стеллаж">
          <span className="font-mono">
            {rack.rowNumber} · {rack.rackNumber}
          </span>
        </DetailRow>
        <DetailRow label="Общая высота ячеек">{formatMillimeters(rack.height)}</DetailRow>
      </DetailList>
      <section aria-labelledby="rack-tiers-title" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h3 id="rack-tiers-title" className="m-0 text-[18px] font-bold">
            Ярусы
          </h3>
          <span className="text-[13px] text-muted">
            {count} {plural(count, ['ярус', 'яруса', 'ярусов'])}
          </span>
        </div>
        {count === 0 ? (
          <p className="m-0 text-[15px] text-subtle">Ярусы для стеллажа не заведены.</p>
        ) : (
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {[...rack.tiers].reverse().map((tier) => (
              <li key={tier.tierNumber} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[15px] font-semibold">
                    Ярус <span className="font-mono">{tier.tierNumber}</span>
                  </span>
                  <span className="text-[14px] font-semibold">до {formatKilograms(tier.cellLoadCapacity)}</span>
                </div>
                <dl className="m-0 grid grid-cols-3 gap-2 text-[13px]">
                  {[
                    { label: 'Длина', value: tier.cellLength },
                    { label: 'Глубина', value: tier.cellDepth },
                    { label: 'Высота', value: tier.cellHeight },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-0.5">
                      <dt className="text-muted">{label}</dt>
                      <dd className="m-0 font-mono font-medium">{formatNumber(value)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        )}
        {count > 0 && <p className="m-0 text-[12px] text-subtle">Габариты ячеек — в миллиметрах.</p>}
      </section>
    </>
  );
}
