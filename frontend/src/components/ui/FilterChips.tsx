import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ChipOption<V extends string> {
  value: V;
  label: ReactNode;
  count?: number | string;
}

interface FilterChipsProps<V extends string> {
  label: string;
  options: readonly ChipOption<V>[];
  value: V;
  onChange: (value: V) => void;
  disabled?: boolean;
}

export function FilterChips<V extends string>({ label, options, value, onChange, disabled }: FilterChipsProps<V>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 font-[inherit] text-[14px] transition-colors disabled:cursor-default disabled:opacity-50 [&_svg]:size-4',
              on
                ? 'border border-ink bg-ink font-medium text-white'
                : 'border border-line-strong bg-transparent text-ink hover:bg-paper',
            )}
          >
            {option.label}
            {option.count !== undefined && <span className="tabular-nums"> · {option.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
