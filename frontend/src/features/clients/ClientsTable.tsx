import { DataTable, RowLink, RowOpenLink, Td, type Column } from '@/components/table/DataTable';
import { Tag } from '@/components/ui/Tag';
import type { ReactNode } from 'react';
import type { Depositor } from '@/types/depositor';
import { clientKind, kindShort } from './model';

const columns: readonly Column[] = [
  { key: 'name', label: 'Название', width: '31%' },
  { key: 'inn', label: 'ИНН', width: '19%' },
  { key: 'phone', label: 'Телефон', width: '15%' },
  { key: 'address', label: 'Адрес', width: '29%' },
  { key: 'open', label: 'Открыть', width: '6%', align: 'right', hiddenLabel: true },
];

interface ClientsTableProps {
  rows: Depositor[];
  loading?: boolean;
  highlightInn?: string | null;
  footer?: ReactNode;
}

export function ClientsTable({ rows, loading, highlightInn, footer }: ClientsTableProps) {
  return (
    <DataTable label="Список клиентов" columns={columns} loading={loading} footer={footer}>
      {rows.map((client) => {
        const name = client.name || '—';
        const to = `/clients/${client.inn}`;
        return (
          <tr key={client.inn} data-highlight={client.inn === highlightInn}>
            <Td>
              <RowLink to={to}>{name}</RowLink>
            </Td>
            <Td>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium">{client.inn}</span>
                <Tag>{kindShort[clientKind(client.inn)]}</Tag>
              </div>
            </Td>
            <Td>{client.phone ? <span className="whitespace-nowrap font-mono text-[13px]">{client.phone}</span> : <span className="text-subtle">—</span>}</Td>
            <Td className="text-ink-soft">{client.address || '—'}</Td>
            <Td align="right">
              <RowOpenLink to={to} label={`Открыть ${name}`} />
            </Td>
          </tr>
        );
      })}
    </DataTable>
  );
}
