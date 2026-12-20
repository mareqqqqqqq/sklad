import { useQuery } from '@tanstack/react-query';
import type { WarehouseLayout } from '@/types/layout';
import { getJson } from './http';
import { queryKeys } from './queryKeys';

export function useWarehouseLayout() {
  return useQuery({
    queryKey: queryKeys.layout,
    queryFn: ({ signal }) => getJson<WarehouseLayout>('/api/layout', signal),
    staleTime: 5 * 60 * 1000,
  });
}
