import type { ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import { errorMessage, isApiError } from '@/api/http';
import { Button } from '@/components/ui/Button';
import { OverlayHeader, OverlaySkeleton, OverlayTitle } from './Overlay';

interface RecordStateProps<T> {
  query: UseQueryResult<T>;
  titleId: string;
  eyebrow: string;
  loadingLabel: string;
  errorTitle: string;
  notFound: { title: string; text: ReactNode; backLabel: string };
  onClose: () => void;
  children: (data: T) => ReactNode;
}

export function RecordState<T>({ query, titleId, eyebrow, loadingLabel, errorTitle, notFound, onClose, children }: RecordStateProps<T>) {
  if (isApiError(query.error, 404)) {
    return (
      <>
        <OverlayHeader eyebrow="Ошибка 404" />
        <OverlayTitle id={titleId}>{notFound.title}</OverlayTitle>
        <p className="m-0 text-[16px] leading-normal text-ink-soft">{notFound.text}</p>
        <div>
          <Button variant="dark" onClick={onClose}>
            {notFound.backLabel}
          </Button>
        </div>
      </>
    );
  }

  if (query.isError) {
    return (
      <>
        <OverlayHeader eyebrow={eyebrow} />
        <OverlayTitle id={titleId}>{errorTitle}</OverlayTitle>
        <p className="m-0 text-[16px] leading-normal text-ink-soft">{errorMessage(query.error)}</p>
        <div>
          <Button variant="dark" onClick={() => query.refetch()} disabled={query.isFetching}>
            {query.isFetching ? 'Загружаем…' : 'Повторить'}
          </Button>
        </div>
      </>
    );
  }

  if (query.data === undefined) {
    return (
      <>
        <OverlayHeader eyebrow={eyebrow} />
        <OverlaySkeleton titleId={titleId} label={loadingLabel} />
      </>
    );
  }

  return children(query.data);
}
