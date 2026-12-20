import type { Employee } from '@/types/employee';
import { checkLength, isIsoDate, type FieldErrors } from '@/lib/validation';

type EmployeeStatus = 'active' | 'dismissed';
export type EmployeeFilter = 'all' | EmployeeStatus;

export function employeeStatus(employee: Employee): EmployeeStatus {
  return employee.dismissalDate ? 'dismissed' : 'active';
}

export const statusLabel: Record<EmployeeStatus, string> = { active: 'Работает', dismissed: 'Уволен' };

export function countByStatus(list: Employee[]): Record<EmployeeFilter, number> {
  let dismissed = 0;
  for (const e of list) if (employeeStatus(e) === 'dismissed') dismissed += 1;
  return { all: list.length, active: list.length - dismissed, dismissed };
}

export function matchesEmployee(employee: Employee, query: string, filter: EmployeeFilter) {
  if (filter !== 'all' && employeeStatus(employee) !== filter) return false;
  if (!query) return true;
  return employee.fullName.toLowerCase().includes(query) || employee.personnelNumber.toLowerCase().includes(query);
}

export function compareEmployees(a: Employee, b: Employee) {
  const byStatus = Number(Boolean(a.dismissalDate)) - Number(Boolean(b.dismissalDate));
  return byStatus || a.fullName.localeCompare(b.fullName, 'ru');
}

export const EMPLOYEE_FIELDS = ['personnelNumber', 'fullName', 'hireDate'] as const;
export type EmployeeField = (typeof EMPLOYEE_FIELDS)[number];
export type EmployeeValues = Record<EmployeeField, string>;

export const EMPLOYEE_LIMITS = { personnelNumber: 10, fullName: 150 } as const;


export function validateEmployee(values: EmployeeValues, mode: 'create' | 'edit'): FieldErrors<EmployeeField> {
  const errors: FieldErrors<EmployeeField> = {};
  if (mode === 'create') {
    const number = checkLength(values.personnelNumber, EMPLOYEE_LIMITS.personnelNumber, 'Укажите табельный номер');
    if (number) errors.personnelNumber = number;
  }
  const name = checkLength(values.fullName, EMPLOYEE_LIMITS.fullName, 'Укажите ФИО сотрудника');
  if (name) errors.fullName = name;
  if (values.hireDate) {
    if (!isIsoDate(values.hireDate)) errors.hireDate = 'Укажите дату в формате ДД.ММ.ГГГГ';
  } else if (mode === 'edit') {
    errors.hireDate = 'Укажите дату приёма';
  }
  return errors;
}

export function trimEmployee(values: EmployeeValues): EmployeeValues {
  return {
    personnelNumber: values.personnelNumber.trim(),
    fullName: values.fullName.trim(),
    hireDate: values.hireDate,
  };
}
