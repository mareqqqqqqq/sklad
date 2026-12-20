import { useState, type FormEvent } from 'react';
import { useCreateEmployee } from '@/api/employees';
import { toFormErrors } from '@/api/http';
import { FormBanner } from '@/components/form/FormBanner';
import { TextField } from '@/components/form/TextField';
import { Overlay, OverlayClose, OverlayTitle } from '@/components/overlay/Overlay';
import { showToast } from '@/components/toast';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/format';
import { hasErrors, type FieldErrors } from '@/lib/validation';
import type { CreateEmployeeRequest } from '@/types/employee';
import {
  EMPLOYEE_FIELDS,
  EMPLOYEE_LIMITS,
  trimEmployee,
  validateEmployee,
  type EmployeeField,
  type EmployeeValues,
} from './model';

const EMPTY: EmployeeValues = { personnelNumber: '', fullName: '', hireDate: '' };

interface CreateEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (personnelNumber: string) => void;
}

export function CreateEmployeeDialog({ open, onOpenChange, onCreated }: CreateEmployeeDialogProps) {
  const [values, setValues] = useState<EmployeeValues>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<EmployeeField>>({});
  const [general, setGeneral] = useState<string | null>(null);
  const mutation = useCreateEmployee();
  const pending = mutation.isPending;

  const close = () => {
    setValues(EMPTY);
    setErrors({});
    setGeneral(null);
    mutation.reset();
    onOpenChange(false);
  };

  const change = (field: EmployeeField) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = trimEmployee(values);
    const found = validateEmployee(trimmed, 'create');
    setErrors(found);
    setGeneral(null);
    if (hasErrors(found)) return;

    const body: CreateEmployeeRequest = {
      personnelNumber: trimmed.personnelNumber,
      fullName: trimmed.fullName,
      ...(trimmed.hireDate ? { hireDate: trimmed.hireDate } : {}),
    };
    mutation.mutate(body, {
      onSuccess: (created) => {
        showToast('Сотрудник добавлен', `${created.fullName} · принят ${formatDate(created.hireDate)}`);
        onCreated(created.personnelNumber);
        close();
      },
      onError: (error) => {
        const mapped = toFormErrors(error, EMPLOYEE_FIELDS, {
          field: 'personnelNumber',
          message: `Табельный номер ${body.personnelNumber} уже занят другим сотрудником`,
        });
        setErrors(mapped.fields);
        setGeneral(mapped.general);
      },
    });
  };

  return (
    <Overlay open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())} kind="dialog" labelledBy="employee-new-title">
      <div className="flex items-center justify-between gap-3">
        <OverlayTitle id="employee-new-title" size="md">
          Новый сотрудник
        </OverlayTitle>
        <OverlayClose />
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        {general && <FormBanner>{general}</FormBanner>}
        <div className="flex flex-col gap-4">
          <TextField
            id="employee-number"
            label="Табельный номер"
            hint={`До ${EMPLOYEE_LIMITS.personnelNumber} символов`}
            error={errors.personnelNumber}
            mono
            value={values.personnelNumber}
            onValueChange={change('personnelNumber')}
            disabled={pending}
            placeholder="0001"
            autoComplete="off"
            autoFocus
          />
          <TextField
            id="employee-name"
            label="ФИО"
            hint={`До ${EMPLOYEE_LIMITS.fullName} символов`}
            error={errors.fullName}
            value={values.fullName}
            onValueChange={change('fullName')}
            disabled={pending}
            placeholder="Иванов Иван Иванович"
            autoComplete="off"
          />
          <TextField
            id="employee-hire"
            label="Дата приёма"
            hint="Если не указать, будет поставлена сегодняшняя дата"
            error={errors.hireDate}
            type="date"
            value={values.hireDate}
            onValueChange={change('hireDate')}
            disabled={pending}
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
