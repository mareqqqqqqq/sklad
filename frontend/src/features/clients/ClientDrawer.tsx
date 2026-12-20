import { useEffect, useState } from 'react';
import { CheckIcon, CircleAlertIcon, CopyIcon } from 'lucide-react';
import { useDeleteDepositor, useDepositor } from '@/api/depositors';
import { errorMessage, isApiError } from '@/api/http';
import { DetailList, DetailRow, Overlay, OverlayHeader, OverlayTitle } from '@/components/overlay/Overlay';
import { RecordState } from '@/components/overlay/RecordState';
import { showToast } from '@/components/toast';
import { Button, IconButton } from '@/components/ui/Button';
import type { Depositor } from '@/types/depositor';
import { clientKind, kindLong, kindShort } from './model';

const TITLE_ID = 'client-title';

function CopyInn({ inn }: { inn: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <IconButton
      label={copied ? 'ИНН скопирован' : 'Скопировать ИНН'}
      onClick={() => navigator.clipboard?.writeText(inn).then(() => setCopied(true))}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </IconButton>
  );
}

type Mode = { kind: 'view' } | { kind: 'confirm' } | { kind: 'blocked'; title: string; text: string };

function ClientDetails({ client, onDeleted }: { client: Depositor; onDeleted: () => void }) {
  const remove = useDeleteDepositor();
  const [mode, setMode] = useState<Mode>({ kind: 'view' });
  const kind = clientKind(client.inn);

  const confirmDelete = () => {
    remove.mutate(client.inn, {
      onSuccess: () => {
        showToast('Клиент удалён', `${client.name} · ИНН ${client.inn}`);
        onDeleted();
      },
      onError: (error) => {
        setMode(
          isApiError(error, 409)
            ? { kind: 'blocked', title: 'Удалить нельзя', text: 'У клиента есть договоры хранения. Клиента с договорами удалить нельзя.' }
            : { kind: 'blocked', title: 'Не удалось удалить', text: errorMessage(error) },
        );
      },
    });
  };

  return (
    <>
      <OverlayHeader eyebrow={`Клиент · ${kindShort[kind]}`} />
      <OverlayTitle id={TITLE_ID}>{client.name || '—'}</OverlayTitle>
      <DetailList>
        <DetailRow label="ИНН">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[18px] font-bold">{client.inn}</span>
            <CopyInn inn={client.inn} />
          </div>
        </DetailRow>
        <DetailRow label="Тип">{kindLong[kind]}</DetailRow>
        <DetailRow label="Телефон">{client.phone ? <span className="font-mono">{client.phone}</span> : '—'}</DetailRow>
        <DetailRow label="Адрес">{client.address || '—'}</DetailRow>
      </DetailList>
      <div className="flex-1" />
      {mode.kind === 'view' && (
        <div className="flex border-t border-line pt-5">
          <Button variant="dangerOutline" onClick={() => setMode({ kind: 'confirm' })}>
            Удалить клиента
          </Button>
        </div>
      )}
      {mode.kind === 'confirm' && (
        <div
          role="alertdialog"
          aria-labelledby="client-delete-title"
          aria-describedby="client-delete-text"
          className="flex flex-col gap-3.5 rounded-[18px] border-2 border-danger bg-surface p-5"
        >
          <h3 id="client-delete-title" className="m-0 text-[18px] font-bold">
            Удалить клиента?
          </h3>
          <p id="client-delete-text" className="m-0 text-[15px] leading-normal">
            {client.name}, ИНН <b className="font-mono">{client.inn}</b>. Отменить удаление нельзя.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="danger" onClick={confirmDelete} disabled={remove.isPending} autoFocus>
              {remove.isPending ? 'Удаляем…' : 'Удалить клиента'}
            </Button>
            <Button variant="secondary" onClick={() => setMode({ kind: 'view' })} disabled={remove.isPending}>
              Отмена
            </Button>
          </div>
        </div>
      )}
      {mode.kind === 'blocked' && (
        <div role="alert" className="flex flex-col gap-3.5 rounded-[18px] bg-danger-soft p-5 text-danger-ink">
          <div className="flex items-start gap-2.5">
            <CircleAlertIcon aria-hidden="true" className="size-[22px] shrink-0" />
            <div className="flex flex-col gap-1">
              <span className="text-[16px] font-bold">{mode.title}</span>
              <span className="text-[15px] leading-normal">{mode.text}</span>
            </div>
          </div>
          <div>
            <Button variant="dark" size="sm" onClick={() => setMode({ kind: 'view' })} autoFocus>
              Понятно
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function ClientDrawerBody({ inn, onClose }: { inn: string; onClose: () => void }) {
  const query = useDepositor(inn);
  return (
    <RecordState
      query={query}
      titleId={TITLE_ID}
      eyebrow="Клиент"
      loadingLabel="Загружаем клиента…"
      errorTitle="Не удалось загрузить клиента"
      notFound={{
        title: 'Клиент не найден',
        text: (
          <>
            Клиента с ИНН <b className="font-mono">{inn}</b> нет в базе. Возможно, его уже удалили.
          </>
        ),
        backLabel: 'К списку клиентов',
      }}
      onClose={onClose}
    >
      {(client) => <ClientDetails client={client} onDeleted={onClose} />}
    </RecordState>
  );
}

export function ClientDrawer({ inn, onClose }: { inn: string | undefined; onClose: () => void }) {
  return (
    <Overlay open={Boolean(inn)} onOpenChange={(next) => !next && onClose()} kind="drawer" labelledBy={TITLE_ID}>
      {inn && <ClientDrawerBody key={inn} inn={inn} onClose={onClose} />}
    </Overlay>
  );
}
