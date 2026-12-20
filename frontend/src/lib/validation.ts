export type FieldErrors<F extends string> = Partial<Record<F, string>>;

function tooLong(value: string, limit: number) {
  return `Не длиннее ${limit} символов — сейчас ${value.length}`;
}

export function checkLength(value: string, limit: number, requiredMessage?: string) {
  if (!value) return requiredMessage;
  if (value.length > limit) return tooLong(value, limit);
  return undefined;
}

export function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function hasErrors<F extends string>(errors: FieldErrors<F>) {
  return Object.keys(errors).length > 0;
}
