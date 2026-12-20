const numberFormat = new Intl.NumberFormat('ru-RU');

export function formatNumber(value: number) {
  return numberFormat.format(value);
}

export function formatDate(isoDate: string | null | undefined) {
  if (!isoDate) return '—';
  const [year, month, day] = isoDate.slice(0, 10).split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export function formatMillimeters(value: number) {
  return `${formatNumber(value)} мм`;
}

export function formatKilograms(value: number) {
  return `${formatNumber(value)} кг`;
}

export function padNumber(value: number) {
  return String(value).padStart(2, '0');
}

export function plural(count: number, forms: [string, string, string]) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
