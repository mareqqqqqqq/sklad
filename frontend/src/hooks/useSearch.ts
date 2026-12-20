import { useDeferredValue, useState } from 'react';

export function useSearch() {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const trimmed = deferred.trim();
  return { query, setQuery, trimmed, normalized: trimmed.toLowerCase() };
}
