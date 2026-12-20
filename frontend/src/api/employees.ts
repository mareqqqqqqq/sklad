import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateEmployeeRequest, Employee, UpdateEmployeeRequest } from '@/types/employee';
import { getJson, sendJson } from './http';
import { queryKeys } from './queryKeys';

const keys = queryKeys.employees;
const path = (personnelNumber: string) => `/api/employees/${encodeURIComponent(personnelNumber)}`;

export function useEmployees() {
  return useQuery({
    queryKey: keys.list,
    queryFn: ({ signal }) => getJson<Employee[]>('/api/employees', signal),
  });
}

export function useEmployee(personnelNumber: string | undefined) {
  const client = useQueryClient();
  const id = personnelNumber ?? '';
  return useQuery({
    queryKey: keys.detail(id),
    queryFn: ({ signal }) => getJson<Employee>(path(id), signal),
    enabled: id !== '',
    retry: false,
    initialData: () => client.getQueryData<Employee[]>(keys.list)?.find((e) => e.personnelNumber === id),
    initialDataUpdatedAt: () => client.getQueryState(keys.list)?.dataUpdatedAt,
  });
}

export function useCreateEmployee() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateEmployeeRequest) => sendJson<Employee>('/api/employees', 'POST', body),
    onSuccess: (created) => {
      client.setQueryData(keys.detail(created.personnelNumber), created);
      return client.invalidateQueries({ queryKey: keys.list });
    },
  });
}

export function useUpdateEmployee(personnelNumber: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateEmployeeRequest) => sendJson<Employee>(path(personnelNumber), 'PATCH', body),
    onSuccess: (updated) => {
      client.setQueryData(keys.detail(updated.personnelNumber), updated);
      client.setQueryData<Employee[]>(keys.list, (list) =>
        list?.map((e) => (e.personnelNumber === updated.personnelNumber ? updated : e)),
      );
      return client.invalidateQueries({ queryKey: keys.list });
    },
  });
}
