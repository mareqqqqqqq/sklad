import type { ComponentProps, ReactNode } from 'react';
import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { iconButtonClass } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

export interface Column {
  key: string;
  label: string;
  width: string;
  align?: 'left' | 'right';
  hiddenLabel?: boolean;
}

interface DataTableProps {
  label: string;
  columns: readonly Column[];
  loading?: boolean;
  footer?: ReactNode;
  children?: ReactNode;
}

const SKELETON_WIDTHS = [78, 62, 70, 84, 58, 66];

export function DataTable({ label, columns, loading, footer, children }: DataTableProps) {
  return (
    <section aria-label={label} className="box-border flex min-w-0 flex-col overflow-hidden rounded-card bg-surface">
      <div className="overflow-x-auto">
        <table
          aria-busy={loading || undefined}
          className={cn(
            'w-full min-w-[860px] border-separate border-spacing-0',
            '[&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:hover_td]:bg-row-hover',
            '[&_tbody_tr[data-highlight=true]_td]:bg-accent-soft',
          )}
        >
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={{ width: column.width }}
                  className={cn(
                    'whitespace-nowrap border-b border-line px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted',
                    column.align === 'right' ? 'text-right' : 'text-left',
                  )}
                >
                  {column.hiddenLabel ? <span className="sr-only">{column.label}</span> : column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? SKELETON_WIDTHS.slice(0, 5).map((_, row) => (
                  <tr key={row} aria-hidden="true">
                    {columns.map((column, index) => (
                      <Td key={column.key}>
                        {column.hiddenLabel ? (
                          <br />
                        ) : (
                          <Skeleton className="h-3" style={{ width: `${SKELETON_WIDTHS[(row + index) % SKELETON_WIDTHS.length]}%` }} />
                        )}
                      </Td>
                    ))}
                  </tr>
                ))
              : children}
          </tbody>
        </table>
      </div>
      {footer}
    </section>
  );
}

export function Td({ className, align, ...props }: ComponentProps<'td'> & { align?: 'left' | 'right' }) {
  return (
    <td
      className={cn(
        'border-b border-line-soft px-5 py-3.5 align-middle text-[14px]',
        align === 'right' ? 'text-right' : 'text-left',
        className,
      )}
      {...props}
    />
  );
}

export function RowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-[15px] font-semibold no-underline">
      {children}
    </Link>
  );
}

export function RowOpenLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} aria-label={label} title={label} className={iconButtonClass}>
      <ChevronRightIcon />
    </Link>
  );
}
