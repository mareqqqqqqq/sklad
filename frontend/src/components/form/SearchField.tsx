import { SearchIcon, XIcon } from 'lucide-react';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  invalid?: boolean;
  describedBy?: string;
}

export function SearchField({ value, onChange, label, placeholder, invalid, describedBy }: SearchFieldProps) {
  return (
    <div className="relative w-[340px] max-w-full">
      <label className="box-border flex h-12 items-center gap-2.5 rounded-full border border-field-line bg-paper pl-[18px] pr-2 focus-within:border-ink has-[[aria-invalid=true]]:border-danger">
        <SearchIcon aria-hidden="true" className="size-[18px] shrink-0 text-muted" />
        <span className="sr-only">{label}</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={describedBy}
          className="min-w-0 flex-1 border-0 bg-transparent font-[inherit] text-[15px] text-ink outline-none placeholder:text-placeholder"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Очистить поиск"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:text-ink"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </label>
    </div>
  );
}
