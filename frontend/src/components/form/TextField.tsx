import type { ComponentProps } from 'react';
import { CircleAlertIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id' | 'className' | 'onChange' | 'value'> {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  hint?: string;
  error?: string;
  mono?: boolean;
}

export function TextField({ id, label, hint, error, mono, value, onValueChange, type = 'text', ...props }: TextFieldProps) {
  const messageId = `${id}-message`;
  const hasMessage = Boolean(error || hint);
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold">
        {label}
      </label>
      <div
        className={cn(
          'box-border flex h-12 items-center rounded-field bg-surface',
          error ? 'border-2 border-danger' : 'border border-line-strong focus-within:border-ink',
        )}
      >
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(
            'h-full min-w-0 flex-1 rounded-field border-0 bg-transparent px-3.5 text-[15px] text-ink outline-none placeholder:text-placeholder disabled:opacity-60',
            mono ? 'font-mono' : 'font-[inherit]',
          )}
          {...props}
        />
      </div>
      {error ? (
        <span id={messageId} className="flex items-start gap-1.5 text-[13px] text-danger-text">
          <CircleAlertIcon aria-hidden="true" className="mt-px size-4 shrink-0" />
          <span>{error}</span>
        </span>
      ) : hint ? (
        <span id={messageId} className="text-[13px] text-subtle">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
