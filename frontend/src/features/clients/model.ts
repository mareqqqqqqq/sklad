import type { CreateDepositorRequest, Depositor } from '@/types/depositor';
import { checkLength, type FieldErrors } from '@/lib/validation';

type ClientKind = 'ul' | 'ip';
export type ClientFilter = 'all' | ClientKind;

export function clientKind(inn: string): ClientKind {
  return inn.length === 12 ? 'ip' : 'ul';
}

export const kindShort: Record<ClientKind, string> = { ul: 'ЮЛ', ip: 'ИП' };

export const kindLong: Record<ClientKind, string> = {
  ul: 'Организация · ИНН из 10 цифр',
  ip: 'Индивидуальный предприниматель · ИНН из 12 цифр',
};

export function countByKind(list: Depositor[]): Record<ClientFilter, number> {
  let ip = 0;
  for (const d of list) if (clientKind(d.inn) === 'ip') ip += 1;
  return { all: list.length, ul: list.length - ip, ip };
}

export function matchesClient(client: Depositor, query: string, filter: ClientFilter) {
  if (filter !== 'all' && clientKind(client.inn) !== filter) return false;
  if (!query) return true;
  return client.name.toLowerCase().includes(query) || client.inn.includes(query);
}

export const CLIENT_FIELDS = ['inn', 'name', 'address', 'phone'] as const;
export type ClientField = (typeof CLIENT_FIELDS)[number];
export type ClientValues = Record<ClientField, string>;

export const CLIENT_LIMITS = { name: 200, address: 300, phone: 20 } as const;

export function normalizeClient(values: ClientValues): CreateDepositorRequest {
  return {
    inn: values.inn.trim(),
    name: values.name.trim(),
    address: values.address.trim(),
    phone: values.phone.trim(),
  };
}

export function validateClient(body: CreateDepositorRequest): FieldErrors<ClientField> {
  const errors: FieldErrors<ClientField> = {};
  if (!body.inn) errors.inn = 'Укажите ИНН';
  else if (!/^(\d{10}|\d{12})$/.test(body.inn)) errors.inn = 'ИНН должен состоять из 10 или 12 цифр';
  const name = checkLength(body.name, CLIENT_LIMITS.name, 'Укажите название');
  if (name) errors.name = name;
  const address = checkLength(body.address, CLIENT_LIMITS.address);
  if (address) errors.address = address;
  const phone = checkLength(body.phone, CLIENT_LIMITS.phone);
  if (phone) errors.phone = phone;
  return errors;
}
