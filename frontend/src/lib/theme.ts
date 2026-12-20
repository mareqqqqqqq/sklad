export function readColorToken(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
  return value || 'gray';
}
