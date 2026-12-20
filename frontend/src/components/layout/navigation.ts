import { padNumber } from '@/lib/format';

export const sections = [
  { key: 'clients', to: '/clients', label: 'Клиенты' },
  { key: 'employees', to: '/employees', label: 'Сотрудники' },
  { key: 'warehouse', to: '/warehouse', label: 'Склад' },
] as const;

export type SectionKey = (typeof sections)[number]['key'];

export function sectionInfo(key: SectionKey) {
  const index = sections.findIndex((section) => section.key === key);
  const section = sections[index];
  return { ...section, number: padNumber(index + 1) };
}
