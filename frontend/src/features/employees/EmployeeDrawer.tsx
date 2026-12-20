import { useState, type FormEvent } from 'react';
import { useEmployee, useUpdateEmployee } from '@/api/employees';
import { isApiError, toFormErrors } from '@/api/http';
import { FormBanner } from '@/components/form/FormBanner';
import { TextField } from '@/components/form/TextField';
import { DetailList, DetailRow, Overlay, OverlayHeader, OverlayTitle } from '@/components/overlay/Overlay';
import { RecordState } from '@/components/overlay/RecordState';
import { showToast } from '@/components/toast';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDate } from '@/lib/format';
import { hasErrors, type FieldErrors } from '@/lib/validation';
import type { Employee, UpdateEmployeeRequest } from '@/types/employee';
import { EMPLOYEE_FIELDS, EMPLOYEE_LIMITS, employeeStatus, statusLabel, trimEmployee, validateEmployee, type EmployeeField } from './model';

const TITLE_ID = 'employee-title';

function changedFields(employee: Employee, fullName: string, hireDate: string): UpdateEmployeeRequest {
  const body: UpdateEmployeeRequest = {};
  if (fullName !== employee.fullName) body.fullName = fullName;
  if (hireDate !== employee.hireDate) body.hireDate = hireDate;
  return body;
}

function EmployeeDetails({ employee }: { employee: Employee }) {
  const mutation = useUpdateEmployee(employee.personnelNumber);
  const [fullName, setFullName] = useState(employee.fullName);
  const [hireDate, setHireDate] = useState(employee.hireDate);
  const [errors, setErrors] = useState<FieldErrors<EmployeeField>>({});
  const [general, setGeneral] = useState<string | null>(null);
  const status = employeeStatus(employee);
  const pending = mutation.isPending;

  const trimmed = trimEmployee({ personnelNumber: employee.personnelNumber, fullName, hireDate });
  const changes = changedFields(employee, trimmed.fullName, trimmed.hireDate);
  const dirty = Object.keys(changes).length > 0;

  const edit = (field: 'fullName' | 'hireDate', setter: (value: string) => void) => (value: string) => {
    setter(value);
    setGeneral(null);
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const revert = () => {
    setFullName(employee.fullName);
    setHireDate(employee.hireDate);
    setErrors({});
    setGeneral(null);
    mutation.reset();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEmployee(trimmed, 'edit');
    setErrors(found);
    setGeneral(null);
    if (hasErrors(found) || !dirty) return;

    mutation.mutate(changes, {
      onSuccess: (updated) => {
        setFullName(updated.fullName);
        setHireDate(updated.hireDate);
        showToast('Изменения сохранены', `${updated.fullName} · таб. № ${updated.personnelNumber}`);
      },
      onError: (error) => {
        if (isApiError(error, 404)) {
          setGeneral('Сотрудник не найден — возможно, запись удалили. Обновите список.');
          return;
        }
        const mapped = toFormErrors(error, EMPLOYEE_FIELDS, {
          field: 'fullName',
          message: 'Данные конфликтуют с другой записью. Проверьте значения и повторите.',
        });
        setErrors(mapped.fields);
        setGeneral(mapped.general);
      },
    });
  };

  return (
    <>
      <OverlayHeader eyebrow={`Сотрудник · таб. № ${employee.personnelNumber}`} />
      <OverlayTitle id={TITLE_ID}>{employee.fullName}</OverlayTitle>
      <DetailList>
        <DetailRow label="Статус">
          <StatusBadge tone={status === 'active' ? 'success' : 'neutral'}>{statusLabel[status]}</StatusBadge>
        </DetailRow>
        {employee.dismissalDate && <DetailRow label="Дата увольнения">{formatDate(employee.dismissalDate)}</DetailRow>}
      </DetailList>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4 border-t border-line pt-5">
        <h3 className="m-0 text-[18px] font-bold">Редактирование</h3>
        {general && <FormBanner>{general}</FormBanner>}
        <TextField
          id="employee-edit-name"
          label="ФИО"
          hint={`До ${EMPLOYEE_LIMITS.fullName} символов`}
          error={errors.fullName}
          value={fullName}
          onValueChange={edit('fullName', setFullName)}
          disabled={pending}
          autoComplete="off"
        />
        <TextField
          id="employee-edit-hire"
          label="Дата приёма"
          error={errors.hireDate}
          type="date"
          value={hireDate}
          onValueChange={edit('hireDate', setHireDate)}
          disabled={pending}
        />
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Button variant="primary" type="submit" disabled={pending || !dirty}>
            {pending ? 'Сохраняем…' : 'Сохранить'}
          </Button>
          <Button variant="secondary" onClick={revert} disabled={pending || !dirty}>
            Отменить изменения
          </Button>
        </div>
      </form>
    </>
  );
}

function EmployeeDrawerBody({ personnelNumber, onClose }: { personnelNumber: string; onClose: () => void }) {
  const query = useEmployee(personnelNumber);
  return (
    <RecordState
      query={query}
      titleId={TITLE_ID}
      eyebrow="Сотрудник"
      loadingLabel="Загружаем сотрудника…"
      errorTitle="Не удалось загрузить сотрудника"
      notFound={{
        title: 'Сотрудник не найден',
        text: (
          <>
            Сотрудника с табельным номером <b className="font-mono">{personnelNumber}</b> нет в базе.
          </>
        ),
        backLabel: 'К списку сотрудников',
      }}
      onClose={onClose}
    >
      {(employee) => <EmployeeDetails employee={employee} />}
    </RecordState>
  );
}

export function EmployeeDrawer({ personnelNumber, onClose }: { personnelNumber: string | undefined; onClose: () => void }) {
  return (
    <Overlay open={Boolean(personnelNumber)} onOpenChange={(next) => !next && onClose()} kind="drawer" labelledBy={TITLE_ID}>
      {personnelNumber && <EmployeeDrawerBody key={personnelNumber} personnelNumber={personnelNumber} onClose={onClose} />}
    </Overlay>
  );
}
