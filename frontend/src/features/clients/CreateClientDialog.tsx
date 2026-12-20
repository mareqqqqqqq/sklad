import { useState, type FormEvent } from 'react';
import { useCreateDepositor } from '@/api/depositors';
import { isApiError, toFormErrors } from '@/api/http';
import { FormBanner } from '@/components/form/FormBanner';
import { TextField } from '@/components/form/TextField';
import { Overlay, OverlayClose, OverlayTitle } from '@/components/overlay/Overlay';
import { showToast } from '@/components/toast';
import { Button, TextButton } from '@/components/ui/Button';
import { plural } from '@/lib/format';
import { hasErrors, type FieldErrors } from '@/lib/validation';
import type { Depositor } from '@/types/depositor';
import { CLIENT_FIELDS, CLIENT_LIMITS, normalizeClient, validateClient, type ClientField, type ClientValues } from './model';

const EMPTY: ClientValues = { inn: '', name: '', address: '', phone: '' };

type Banner =
  | { kind: 'invalid'; count: number }
  | { kind: 'conflict'; inn: string; name?: string }
  | { kind: 'general'; text: string };

interface CreateClientDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clients: Depositor[];
  onCreated: (inn: string) => void;
  onOpenExisting: (inn: string) => void;
}

export function CreateClientDialog({ open, onOpenChange, clients, onCreated, onOpenExisting }: CreateClientDialogProps) {
  const [values, setValues] = useState<ClientValues>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<ClientField>>({});
  const [banner, setBanner] = useState<Banner | null>(null);
  const mutation = useCreateDepositor();
  const pending = mutation.isPending;

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setBanner(null);
    mutation.reset();
  };

  const close = () => {
    reset();
    onOpenChange(false);
  };

  const change = (field: ClientField) => (value: string) => {
    const next = field === 'inn' ? value.replace(/\D/g, '').slice(0, 12) : value;
    setValues((current) => ({ ...current, [field]: next }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const body = normalizeClient(values);
    const found = validateClient(body);
    setErrors(found);
    if (hasErrors(found)) {
      setBanner({ kind: 'invalid', count: Object.keys(found).length });
      return;
    }
    setBanner(null);

    mutation.mutate(body, {
      onSuccess: (created) => {
        showToast('Клиент добавлен', `${created.name} · ИНН ${created.inn}`);
        onCreated(created.inn);
        close();
      },
      onError: (error) => {
        if (isApiError(error, 409)) {
          setErrors({ inn: 'Такой ИНН уже зарегистрирован' });
          setBanner({ kind: 'conflict', inn: body.inn, name: clients.find((c) => c.inn === body.inn)?.name });
          return;
        }
        const mapped = toFormErrors(error, CLIENT_FIELDS);
        setErrors(mapped.fields);
        const count = Object.keys(mapped.fields).length;
        if (count > 0) setBanner({ kind: 'invalid', count });
        else setBanner({ kind: 'general', text: mapped.general ?? 'Не удалось добавить клиента.' });
      },
    });
  };

  return (
    <Overlay open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())} kind="dialog" labelledBy="client-new-title">
      <div className="flex items-center justify-between gap-3">
        <OverlayTitle id="client-new-title" size="md">
          Новый клиент
        </OverlayTitle>
        <OverlayClose />
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        {banner && (
          <FormBanner
            action={
              banner.kind === 'conflict' && (
                <TextButton
                  className="text-danger-ink hover:text-danger-ink"
                  onClick={() => {
                    reset();
                    onOpenExisting(banner.inn);
                  }}
                >
                  Открыть клиента
                </TextButton>
              )
            }
          >
            {banner.kind === 'invalid' &&
              `Проверьте поля формы: ${banner.count} ${plural(banner.count, ['ошибка', 'ошибки', 'ошибок'])}.`}
            {banner.kind === 'conflict' && (
              <>
                Клиент с ИНН <b className="font-mono">{banner.inn}</b> уже есть{banner.name ? ` — ${banner.name}` : ''}.
              </>
            )}
            {banner.kind === 'general' && banner.text}
          </FormBanner>
        )}
        <div className="flex flex-col gap-4">
          <TextField
            id="client-inn"
            label="ИНН"
            hint="10 цифр — организация, 12 — ИП"
            error={errors.inn}
            mono
            value={values.inn}
            onValueChange={change('inn')}
            disabled={pending}
            placeholder="10 или 12 цифр"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
          />
          <TextField
            id="client-name"
            label="Название"
            hint={`До ${CLIENT_LIMITS.name} символов`}
            error={errors.name}
            value={values.name}
            onValueChange={change('name')}
            disabled={pending}
            placeholder="ООО «Название»"
          />
          <TextField
            id="client-address"
            label="Адрес"
            hint={`До ${CLIENT_LIMITS.address} символов`}
            error={errors.address}
            value={values.address}
            onValueChange={change('address')}
            disabled={pending}
            placeholder="г. Томск, ул. …, д. …"
          />
          <TextField
            id="client-phone"
            label="Телефон"
            hint={`До ${CLIENT_LIMITS.phone} символов`}
            error={errors.phone}
            mono
            type="tel"
            value={values.phone}
            onValueChange={change('phone')}
            disabled={pending}
            placeholder="+7 3822 00-00-00"
          />
        </div>
        <div className="flex justify-end gap-2.5">
          <Button variant="secondary" onClick={close} disabled={pending}>
            Отмена
          </Button>
          <Button variant="primary" type="submit" disabled={pending}>
            {pending ? 'Добавляем…' : 'Добавить'}
          </Button>
        </div>
      </form>
    </Overlay>
  );
}
