import type { ReactNode } from 'react';
import { CircleAlertIcon } from 'lucide-react';
import { Button, TextButton } from '@/components/ui/Button';
import { errorMessage } from '@/api/http';

interface ErrorPanelProps {
  title: string;
  error: unknown;
  onRetry: () => void;
  retrying: boolean;
}

export function ErrorPanel({ title, error, onRetry, retrying }: ErrorPanelProps) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-4 bg-danger-tint px-5 py-7">
      <div className="flex items-start gap-3">
        <CircleAlertIcon aria-hidden="true" className="size-[22px] shrink-0 text-danger-text" />
        <div className="flex flex-col gap-1">
          <span className="text-[15px] font-semibold text-danger-ink">{title}</span>
          <span className="text-[14px] text-muted">{errorMessage(error)}</span>
        </div>
      </div>
      <Button variant="dark" size="sm" onClick={onRetry} disabled={retrying}>
        {retrying ? 'Загружаем…' : 'Повторить'}
      </Button>
    </div>
  );
}

export function EmptyPanel({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 px-5 py-7">
      <span className="text-[15px] font-semibold">{title}</span>
      {children && <span className="text-[14px] text-subtle">{children}</span>}
    </div>
  );
}

interface NoMatchesProps {
  query: string;
  emptyGroupText: string;
  onResetSearch: () => void;
  onResetFilter: () => void;
}

function NoMatches({ query, emptyGroupText, onResetSearch, onResetFilter }: NoMatchesProps) {
  const searching = query.length > 0;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-7">
      <span className="text-[15px]">
        {searching ? (
          <>
            Ничего не найдено по запросу <b>«{query}»</b>
          </>
        ) : (
          emptyGroupText
        )}
      </span>
      <TextButton onClick={searching ? onResetSearch : onResetFilter}>
        {searching ? 'Сбросить поиск' : 'Показать всех'}
      </TextButton>
    </div>
  );
}

function ListSummary({ children, busy }: { children: ReactNode; busy?: boolean }) {
  return (
    <p className="m-0 text-[13px] text-muted" role={busy ? 'status' : undefined}>
      {children}
    </p>
  );
}

interface ListStateOptions {
  texts: { loading: string; error: string; emptyTitle: string; emptyText: string; emptyGroup: string };
  isPending: boolean;
  isError: boolean;
  error: unknown;
  isFetching: boolean;
  refetch: () => void;
  total: number;
  visible: number;
  query: string;
  onResetSearch: () => void;
  onResetFilter: () => void;
}

export function listState(options: ListStateOptions): { footer: ReactNode; summary: ReactNode } {
  const { texts, total, visible, query } = options;
  if (options.isPending) {
    return { footer: null, summary: <ListSummary busy>{texts.loading}</ListSummary> };
  }
  if (options.isError) {
    return {
      footer: <ErrorPanel title={texts.error} error={options.error} onRetry={options.refetch} retrying={options.isFetching} />,
      summary: null,
    };
  }
  if (total === 0) {
    return { footer: <EmptyPanel title={texts.emptyTitle}>{texts.emptyText}</EmptyPanel>, summary: null };
  }
  return {
    footer:
      visible === 0 ? (
        <NoMatches
          query={query}
          emptyGroupText={texts.emptyGroup}
          onResetSearch={options.onResetSearch}
          onResetFilter={options.onResetFilter}
        />
      ) : null,
    summary: (
      <ListSummary>
        {query ? 'Найдено' : 'Показано'} {visible} из {total}
      </ListSummary>
    ),
  };
}
