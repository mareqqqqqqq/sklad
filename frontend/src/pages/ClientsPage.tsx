import { useMemo, useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useDepositors } from '@/api/depositors';
import { SearchField } from '@/components/form/SearchField';
import { PageHeader } from '@/components/layout/PageHeader';
import { listState } from '@/components/states/states';
import { Button } from '@/components/ui/Button';
import { FilterChips } from '@/components/ui/FilterChips';
import { ClientDrawer } from '@/features/clients/ClientDrawer';
import { ClientsTable } from '@/features/clients/ClientsTable';
import { CreateClientDialog } from '@/features/clients/CreateClientDialog';
import { countByKind, matchesClient, type ClientFilter } from '@/features/clients/model';
import { useSearch } from '@/hooks/useSearch';

const FILTERS: { value: ClientFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'ul', label: 'ЮЛ' },
  { value: 'ip', label: 'ИП' },
];

const CLIENT_TEXTS = {
  loading: 'Загружаем список клиентов…',
  error: 'Не удалось загрузить список клиентов',
  emptyTitle: 'Клиентов пока нет',
  emptyText: 'Нажмите «Добавить клиента» вверху, чтобы завести первого.',
  emptyGroup: 'В этой группе клиентов нет',
};

export function ClientsPage() {
  const { inn } = useParams();
  const navigate = useNavigate();
  const { data, isPending, isError, error, refetch, isFetching } = useDepositors();
  const { query, setQuery, trimmed, normalized } = useSearch();
  const [filter, setFilter] = useState<ClientFilter>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [addedInn, setAddedInn] = useState<string | null>(null);

  const counts = useMemo(() => (data ? countByKind(data) : null), [data]);
  const visible = useMemo(() => {
    if (!data) return [];
    const matched = data.filter((client) => matchesClient(client, normalized, filter));
    const fresh = matched.find((client) => client.inn === addedInn);
    return fresh ? [fresh, ...matched.filter((client) => client !== fresh)] : matched;
  }, [data, normalized, filter, addedInn]);

  const total = data?.length ?? 0;
  const chipOptions = FILTERS.map((option) => ({
    ...option,
    count: counts ? counts[option.value] : isPending ? '…' : '—',
  }));

  const { footer, summary } = listState({
    texts: CLIENT_TEXTS,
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
        section="clients"
        actions={
          <>
            <SearchField value={query} onChange={setQuery} label="Поиск клиентов" placeholder="Название или ИНН" />
            <Button variant="primary" onClick={() => setDialogOpen(true)}>
              <PlusIcon />
              Добавить клиента
            </Button>
          </>
        }
      />
      <FilterChips label="Тип клиента" options={chipOptions} value={filter} onChange={setFilter} disabled={!counts || total === 0} />
      <ClientsTable rows={visible} loading={isPending} highlightInn={addedInn} footer={footer} />
      {summary}
      <CreateClientDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        clients={data ?? []}
        onCreated={setAddedInn}
        onOpenExisting={(existing) => {
          setDialogOpen(false);
          navigate(`/clients/${existing}`);
        }}
      />
      <ClientDrawer inn={inn} onClose={() => navigate('/clients')} />
    </>
  );
}
