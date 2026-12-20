import { useMemo, useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useEmployees } from '@/api/employees';
import { SearchField } from '@/components/form/SearchField';
import { PageHeader } from '@/components/layout/PageHeader';
import { listState } from '@/components/states/states';
import { Button } from '@/components/ui/Button';
import { FilterChips } from '@/components/ui/FilterChips';
import { CreateEmployeeDialog } from '@/features/employees/CreateEmployeeDialog';
import { EmployeeDrawer } from '@/features/employees/EmployeeDrawer';
import { EmployeesTable } from '@/features/employees/EmployeesTable';
import { compareEmployees, countByStatus, matchesEmployee, type EmployeeFilter } from '@/features/employees/model';
import { useSearch } from '@/hooks/useSearch';

const FILTERS: { value: EmployeeFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Работают' },
  { value: 'dismissed', label: 'Уволены' },
];

const EMPLOYEE_TEXTS = {
  loading: 'Загружаем список сотрудников…',
  error: 'Не удалось загрузить список сотрудников',
  emptyTitle: 'Сотрудников пока нет',
  emptyText: 'Нажмите «Добавить сотрудника» вверху, чтобы завести первого.',
  emptyGroup: 'С таким статусом сотрудников нет',
};

export function EmployeesPage() {
  const { personnelNumber } = useParams();
  const navigate = useNavigate();
  const { data, isPending, isError, error, refetch, isFetching } = useEmployees();
  const { query, setQuery, trimmed, normalized } = useSearch();
  const [filter, setFilter] = useState<EmployeeFilter>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [addedNumber, setAddedNumber] = useState<string | null>(null);

  const counts = useMemo(() => (data ? countByStatus(data) : null), [data]);
  const visible = useMemo(() => {
    if (!data) return [];
    const matched = data.filter((employee) => matchesEmployee(employee, normalized, filter)).sort(compareEmployees);
    const fresh = matched.find((employee) => employee.personnelNumber === addedNumber);
    return fresh ? [fresh, ...matched.filter((employee) => employee !== fresh)] : matched;
  }, [data, normalized, filter, addedNumber]);

  const total = data?.length ?? 0;
  const chipOptions = FILTERS.map((option) => ({
    ...option,
    count: counts ? counts[option.value] : isPending ? '…' : '—',
  }));

  const { footer, summary } = listState({
    texts: EMPLOYEE_TEXTS,
    isPending,
    isError,
    error,
    isFetching,
    refetch: () => void refetch(),
    total,
    visible: visible.length,
    query: trimmed,
    onResetSearch: () => setQuery(''),
    onResetFilter: () => setFilter('all'),
  });

  return (
    <>
      <PageHeader
        section="employees"
        actions={
          <>
            <SearchField value={query} onChange={setQuery} label="Поиск сотрудников" placeholder="ФИО или табельный номер" />
            <Button variant="primary" onClick={() => setDialogOpen(true)}>
              <PlusIcon />
              Добавить сотрудника
            </Button>
          </>
        }
      />
      <FilterChips label="Статус сотрудника" options={chipOptions} value={filter} onChange={setFilter} disabled={!counts || total === 0} />
      <EmployeesTable rows={visible} loading={isPending} highlightNumber={addedNumber} footer={footer} />
      {summary}
      <CreateEmployeeDialog open={dialogOpen} onOpenChange={setDialogOpen} onCreated={setAddedNumber} />
      <EmployeeDrawer personnelNumber={personnelNumber} onClose={() => navigate('/employees')} />
    </>
  );
}
