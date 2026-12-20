import type { ReactNode } from 'react';
import { DataTable, RowLink, RowOpenLink, Td, type Column } from '@/components/table/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDate } from '@/lib/format';
import type { Employee } from '@/types/employee';
import { employeeStatus, statusLabel } from './model';

const columns: readonly Column[] = [
  { key: 'number', label: 'Табельный №', width: '18%' },
  { key: 'name', label: 'ФИО', width: '44%' },
  { key: 'hire', label: 'Дата приёма', width: '16%' },
  { key: 'status', label: 'Статус', width: '16%' },
  { key: 'open', label: 'Открыть', width: '6%', align: 'right', hiddenLabel: true },
];

interface EmployeesTableProps {
  rows: Employee[];
  loading?: boolean;
  highlightNumber?: string | null;
  footer?: ReactNode;
}

export function EmployeesTable({ rows, loading, highlightNumber, footer }: EmployeesTableProps) {
  return (
    <DataTable label="Список сотрудников" columns={columns} loading={loading} footer={footer}>
      {rows.map((employee) => {
        const to = `/employees/${encodeURIComponent(employee.personnelNumber)}`;
        const status = employeeStatus(employee);
        return (
          <tr key={employee.personnelNumber} data-highlight={employee.personnelNumber === highlightNumber}>
            <Td>
              <span className="font-mono font-medium">{employee.personnelNumber}</span>
            </Td>
            <Td>
              <RowLink to={to}>{employee.fullName}</RowLink>
            </Td>
            <Td className="font-mono tabular-nums">{formatDate(employee.hireDate)}</Td>
            <Td>
              <StatusBadge tone={status === 'active' ? 'success' : 'neutral'}>{statusLabel[status]}</StatusBadge>
            </Td>
            <Td align="right">
              <RowOpenLink to={to} label={`Открыть ${employee.fullName}`} />
            </Td>
          </tr>
        );
      })}
    </DataTable>
  );
}
