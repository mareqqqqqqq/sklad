export const queryKeys = {
  depositors: {
    list: ['depositors', 'list'] as const,
    detail: (inn: string) => ['depositors', 'detail', inn] as const,
  },
  employees: {
    list: ['employees', 'list'] as const,
    detail: (personnelNumber: string) => ['employees', 'detail', personnelNumber] as const,
  },
  layout: ['layout'] as const,
};
