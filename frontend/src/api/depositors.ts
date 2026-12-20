import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateDepositorRequest, Depositor } from '@/types/depositor';
import { getJson, sendDelete, sendJson } from './http';
import { queryKeys } from './queryKeys';

const keys = queryKeys.depositors;
const path = (inn: string) => `/api/depositors/${encodeURIComponent(inn)}`;

export function useDepositors() {
  return useQuery({
    queryKey: keys.list,
    queryFn: ({ signal }) => getJson<Depositor[]>('/api/depositors', signal),
  });
}

export function useDepositor(inn: string | undefined) {
  const client = useQueryClient();
  const id = inn ?? '';
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: ({ signal }) => getJson<Depositor>(path(id), signal),
    enabled: id !== '',
    retry: false,
    initialData: () => client.getQueryData<Depositor[]>(keys.list)?.find((d) => d.inn === id),
    initialDataUpdatedAt: () => client.getQueryState(keys.list)?.dataUpdatedAt,
  });
}

export function useCreateDepositor() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateDepositorRequest) => sendJson<Depositor>('/api/depositors', 'POST', body),
    onSuccess: (created) => {
      client.setQueryData(keys.detail(created.inn), created);
      return client.invalidateQueries({ queryKey: keys.list });
    },
  });
}

export function useDeleteDepositor() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (inn: string) => sendDelete(path(inn)),
    onSuccess: (_, inn) => {
      client.setQueryData<Depositor[]>(keys.list, (list) => list?.filter((d) => d.inn !== inn));
      client.removeQueries({ queryKey: keys.detail(inn) });
      return client.invalidateQueries({ queryKey: keys.list });
    },
  });
}
